"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Plus,
  Home,
  Briefcase,
  MapPinned,
  Trash2,
  Star,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  selectUserAddresses,
  addAddress,
  removeAddress,
  setCurrentAddress,
  Address,
} from "@/lib/store/userSlice";

const LABEL_ICONS = {
  home: Home,
  work: Briefcase,
  other: MapPinned,
};

const LABEL_OPTIONS = [
  { value: "home", label: "Home" },
  { value: "work", label: "Work" },
  { value: "other", label: "Other" },
] as const;

export default function AddressesPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const addresses = useAppSelector(selectUserAddresses);

  const [showAddForm, setShowAddForm] = useState(false);
  const [saving, setSaving] = useState(false);

  // Form state
  const [label, setLabel] = useState<"home" | "work" | "other">("home");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [isDefault, setIsDefault] = useState(false);

  const resetForm = () => {
    setLabel("home");
    setStreet("");
    setCity("");
    setState("");
    setZipCode("");
    setIsDefault(false);
    setShowAddForm(false);
  };

  const handleAddAddress = async () => {
    if (!street || !city) {
      alert("Please fill in at least street and city");
      return;
    }

    setSaving(true);

    try {
      const newAddress: Address = {
        id: `addr-${Date.now()}`,
        label,
        street,
        city,
        state,
        zipCode,
        coordinates: { lat: 0, lng: 0 }, // Would normally geocode this
        isDefault: isDefault || addresses.length === 0,
      };

      dispatch(addAddress(newAddress));
      if (newAddress.isDefault) {
        dispatch(setCurrentAddress(newAddress));
      }
      resetForm();
    } catch (error) {
      console.error("Failed to add address:", error);
      alert("Failed to add address");
    } finally {
      setSaving(false);
    }
  };

  const handleRemoveAddress = (id: string) => {
    if (confirm("Are you sure you want to remove this address?")) {
      dispatch(removeAddress(id));
    }
  };

  const handleSetDefault = (address: Address) => {
    dispatch(setCurrentAddress(address));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>
            <h1 className="font-semibold">Saved Addresses</h1>
            <div className="w-16" />
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
        {/* Address List */}
        <div className="space-y-4 mb-6">
          {addresses.length === 0 ? (
            <div className="text-center py-12">
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No addresses saved</h3>
              <p className="text-muted-foreground mb-4">
                Add your first delivery address
              </p>
            </div>
          ) : (
            addresses.map((address) => {
              const Icon = LABEL_ICONS[address.label];
              return (
                <div
                  key={address.id}
                  className="p-4 rounded-xl border border-border bg-card"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium capitalize">
                          {address.label}
                        </span>
                        {address.isDefault && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {address.street}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {address.city}
                        {address.state && `, ${address.state}`}
                        {address.zipCode && ` ${address.zipCode}`}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {!address.isDefault && (
                        <button
                          onClick={() => handleSetDefault(address)}
                          className="p-2 text-muted-foreground hover:text-primary transition-colors"
                          title="Set as default"
                        >
                          <Star className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleRemoveAddress(address.id)}
                        className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                        title="Remove address"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Add Address Form */}
        {showAddForm ? (
          <div className="p-4 rounded-xl border border-primary bg-card space-y-4">
            <h3 className="font-semibold">Add New Address</h3>

            {/* Label Selection */}
            <div className="flex gap-2">
              {LABEL_OPTIONS.map((option) => {
                const Icon = LABEL_ICONS[option.value];
                return (
                  <button
                    key={option.value}
                    onClick={() => setLabel(option.value)}
                    className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg border transition-colors ${
                      label === option.value
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{option.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Address Fields */}
            <Input
              placeholder="Street address"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              className="h-12"
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-12"
              />
              <Input
                placeholder="State"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="h-12"
              />
            </div>
            <Input
              placeholder="ZIP Code"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="h-12"
            />

            {/* Default Checkbox */}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isDefault}
                onChange={(e) => setIsDefault(e.target.checked)}
                className="w-4 h-4 rounded border-border"
              />
              <span className="text-sm">Set as default address</span>
            </label>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={resetForm}
              >
                Cancel
              </Button>
              <Button
                className="flex-1"
                onClick={handleAddAddress}
                disabled={saving}
              >
                {saving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  "Save Address"
                )}
              </Button>
            </div>
          </div>
        ) : (
          <Button
            variant="outline"
            className="w-full h-12 border-dashed"
            onClick={() => setShowAddForm(true)}
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Address
          </Button>
        )}
      </main>
    </div>
  );
}
