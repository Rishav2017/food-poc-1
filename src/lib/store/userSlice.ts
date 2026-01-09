import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { UserRole, AddressLabel } from "../constants";
import type { Coordinates } from "../database.types";

interface UserProfile {
  id: string;
  phone: string;
  name: string | null;
  email: string | null;
  role: UserRole;
}

export interface Address {
  id: string;
  label: AddressLabel;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  coordinates: Coordinates;
  isDefault: boolean;
}

// Alias for internal use
type UserAddress = Address;

interface UserState {
  profile: UserProfile | null;
  addresses: UserAddress[];
  selectedAddressId: string | null;
  currentAddress: UserAddress | null; // For temporary/quick selection
  isAuthenticated: boolean;
  isLoading: boolean;
}

const initialState: UserState = {
  profile: null,
  addresses: [],
  selectedAddressId: null,
  currentAddress: null,
  isAuthenticated: false,
  isLoading: true,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<UserProfile | null>) => {
      state.profile = action.payload;
      state.isAuthenticated = !!action.payload;
      state.isLoading = false;
    },

    updateProfile: (state, action: PayloadAction<Partial<UserProfile>>) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },

    clearProfile: (state) => {
      state.profile = null;
      state.isAuthenticated = false;
      state.addresses = [];
      state.selectedAddressId = null;
    },

    setAddresses: (state, action: PayloadAction<UserAddress[]>) => {
      state.addresses = action.payload;
      // Auto-select default address if none selected
      if (!state.selectedAddressId) {
        const defaultAddr = action.payload.find((a) => a.isDefault);
        if (defaultAddr) {
          state.selectedAddressId = defaultAddr.id;
        } else if (action.payload.length > 0) {
          state.selectedAddressId = action.payload[0].id;
        }
      }
    },

    addAddress: (state, action: PayloadAction<UserAddress>) => {
      // If new address is default, unset other defaults
      if (action.payload.isDefault) {
        state.addresses.forEach((addr) => {
          addr.isDefault = false;
        });
      }
      state.addresses.push(action.payload);
      // Auto-select if first address or if default
      if (state.addresses.length === 1 || action.payload.isDefault) {
        state.selectedAddressId = action.payload.id;
      }
    },

    updateAddress: (
      state,
      action: PayloadAction<{ id: string; updates: Partial<UserAddress> }>
    ) => {
      const { id, updates } = action.payload;
      const address = state.addresses.find((a) => a.id === id);
      if (address) {
        // If setting as default, unset other defaults
        if (updates.isDefault) {
          state.addresses.forEach((addr) => {
            addr.isDefault = addr.id === id;
          });
        }
        Object.assign(address, updates);
      }
    },

    removeAddress: (state, action: PayloadAction<string>) => {
      const removedWasSelected = state.selectedAddressId === action.payload;
      state.addresses = state.addresses.filter((a) => a.id !== action.payload);

      // If removed address was selected, select another
      if (removedWasSelected) {
        const defaultAddr = state.addresses.find((a) => a.isDefault);
        state.selectedAddressId = defaultAddr?.id || state.addresses[0]?.id || null;
      }
    },

    selectAddress: (state, action: PayloadAction<string>) => {
      if (state.addresses.some((a) => a.id === action.payload)) {
        state.selectedAddressId = action.payload;
        // Also set as current address
        state.currentAddress = state.addresses.find((a) => a.id === action.payload) || null;
      }
    },

    setCurrentAddress: (state, action: PayloadAction<UserAddress | null>) => {
      state.currentAddress = action.payload;
      // If this address is in saved addresses, select it
      if (action.payload) {
        const savedAddress = state.addresses.find((a) => a.id === action.payload!.id);
        if (savedAddress) {
          state.selectedAddressId = savedAddress.id;
        }
      }
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  setProfile,
  updateProfile,
  clearProfile,
  setAddresses,
  addAddress,
  updateAddress,
  removeAddress,
  selectAddress,
  setCurrentAddress,
  setLoading,
} = userSlice.actions;

// Selectors
export const selectUserProfile = (state: { user: UserState }) => state.user.profile;
export const selectIsAuthenticated = (state: { user: UserState }) => state.user.isAuthenticated;
export const selectIsLoading = (state: { user: UserState }) => state.user.isLoading;
export const selectUserAddresses = (state: { user: UserState }) => state.user.addresses;
export const selectSelectedAddressId = (state: { user: UserState }) => state.user.selectedAddressId;
export const selectCurrentAddress = (state: { user: UserState }) =>
  state.user.currentAddress ||
  state.user.addresses.find((a) => a.id === state.user.selectedAddressId) ||
  null;
export const selectUserRole = (state: { user: UserState }) => state.user.profile?.role || null;

export default userSlice.reducer;
