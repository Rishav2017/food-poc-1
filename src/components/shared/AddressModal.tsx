"use client";

import { useState, useEffect } from "react";
import { X, MapPin, Home, Briefcase, Plus, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { AddressAutocomplete, AddressResult } from "./AddressAutocomplete";
import { GoogleMapsProvider } from "./GoogleMapsProvider";

interface SavedAddress {
  id: string;
  label: "home" | "work" | "other";
  street: string;
  city: string;
  state: string;
  zipCode: string;
  coordinates: { lat: number; lng: number };
  isDefault: boolean;
}

interface AddressModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedAddresses: SavedAddress[];
  selectedAddressId?: string;
  onSelectAddress: (address: SavedAddress) => void;
  onAddAddress?: (address: Omit<SavedAddress, "id">) => Promise<void>;
}

export function AddressModal({
  isOpen,
  onClose,
  savedAddresses,
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
}: AddressModalProps) {
  const [mode, setMode] = useState<"list" | "add">("list");
  const [newAddress, setNewAddress] = useState<AddressResult | null>(null);
  const [addressLabel, setAddressLabel] = useState<"home" | "work" | "other">("home");
  const [isSaving, setIsSaving] = useState(false);

  // Reset mode when modal opens
  useEffect(() => {
    if (isOpen) {
      setMode(savedAddresses.length === 0 ? "add" : "list");
      setNewAddress(null);
    }
  }, [isOpen, savedAddresses.length]);

  const handleAddressSelect = (address: AddressResult) => {
    setNewAddress(address);
  };

  const handleSaveAddress = async () => {
    if (!newAddress || !onAddAddress) return;

    setIsSaving(true);
    try {
      await onAddAddress({
        label: addressLabel,
        street: newAddress.street || newAddress.formattedAddress.split(",")[0],
        city: newAddress.city,
        state: newAddress.state,
        zipCode: newAddress.zipCode,
        coordinates: newAddress.coordinates,
        isDefault: savedAddresses.length === 0,
      });
      setMode("list");
      setNewAddress(null);
    } catch (error) {
      console.error("Failed to save address:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleQuickSelect = () => {
    if (!newAddress) return;

    // Create a temporary address object for quick selection
    const tempAddress: SavedAddress = {
      id: "temp-" + Date.now(),
      label: "other",
      street: newAddress.street || newAddress.formattedAddress.split(",")[0],
      city: newAddress.city,
      state: newAddress.state,
      zipCode: newAddress.zipCode,
      coordinates: newAddress.coordinates,
      isDefault: false,
    };

    onSelectAddress(tempAddress);
    onClose();
  };

  const getLabelIcon = (label: "home" | "work" | "other") => {
    switch (label) {
      case "home":
        return <Home className="w-5 h-5" />;
      case "work":
        return <Briefcase className="w-5 h-5" />;
      default:
        return <MapPin className="w-5 h-5" />;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="absolute inset-x-4 top-[10%] max-w-lg mx-auto bg-background rounded-2xl shadow-xl max-h-[80vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold">
            {mode === "list" ? "Select Delivery Address" : "Add New Address"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4">
          {mode === "list" ? (
            <div className="space-y-3">
              {/* Saved Addresses */}
              {savedAddresses.map((address) => (
                <button
                  key={address.id}
                  onClick={() => {
                    onSelectAddress(address);
                    onClose();
                  }}
                  className={cn(
                    "w-full p-4 rounded-xl border text-left transition-all",
                    selectedAddressId === address.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center shrink-0",
                        selectedAddressId === address.id
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground"
                      )}
                    >
                      {getLabelIcon(address.label)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-medium capitalize">{address.label}</p>
                        {address.isDefault && (
                          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground truncate">
                        {address.street}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {address.city}, {address.state} {address.zipCode}
                      </p>
                    </div>
                    {selectedAddressId === address.id && (
                      <Check className="w-5 h-5 text-primary shrink-0" />
                    )}
                  </div>
                </button>
              ))}

              {/* Add New Address Button */}
              <button
                onClick={() => setMode("add")}
                className="w-full p-4 rounded-xl border border-dashed border-border hover:border-primary transition-colors flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Plus className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium">Add New Address</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Address Autocomplete */}
              <GoogleMapsProvider>
                <AddressAutocomplete
                  onAddressSelect={handleAddressSelect}
                  placeholder="Search for your address"
                />
              </GoogleMapsProvider>

              {/* Address Preview */}
              {newAddress && (
                <div className="p-4 rounded-xl border border-primary bg-primary/5">
                  <p className="font-medium">{newAddress.formattedAddress}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Coordinates: {newAddress.coordinates.lat.toFixed(4)}, {newAddress.coordinates.lng.toFixed(4)}
                  </p>
                </div>
              )}

              {/* Label Selection */}
              {newAddress && onAddAddress && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">Save as</p>
                  <div className="flex gap-2">
                    {(["home", "work", "other"] as const).map((label) => (
                      <button
                        key={label}
                        onClick={() => setAddressLabel(label)}
                        className={cn(
                          "flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2",
                          addressLabel === label
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary hover:bg-secondary/80"
                        )}
                      >
                        {getLabelIcon(label)}
                        <span className="capitalize">{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-border space-y-2">
          {mode === "add" && newAddress && (
            <>
              {onAddAddress && (
                <Button
                  className="w-full"
                  onClick={handleSaveAddress}
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Save Address"
                  )}
                </Button>
              )}
              <Button
                variant="outline"
                className="w-full"
                onClick={handleQuickSelect}
              >
                Use This Address Once
              </Button>
            </>
          )}
          {mode === "add" && savedAddresses.length > 0 && !newAddress && (
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setMode("list")}
            >
              Back to Saved Addresses
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
