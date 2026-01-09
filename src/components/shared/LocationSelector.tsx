"use client";

import { useState } from "react";
import { MapPin, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { AddressAutocomplete, AddressResult } from "./AddressAutocomplete";
import { GoogleMapsProvider } from "./GoogleMapsProvider";
import { useAppDispatch, useAppSelector } from "@/lib/store/hooks";
import {
  selectCurrentAddress,
  setCurrentAddress,
  Address,
} from "@/lib/store/userSlice";

interface LocationSelectorProps {
  className?: string;
  compact?: boolean;
}

export function LocationSelector({ className, compact = false }: LocationSelectorProps) {
  const dispatch = useAppDispatch();
  const currentAddress = useAppSelector(selectCurrentAddress);
  const [isOpen, setIsOpen] = useState(false);

  // Display location text
  const displayText = currentAddress
    ? `${currentAddress.city}, ${currentAddress.state}`
    : "Set delivery location";

  const fullAddressText = currentAddress
    ? `${currentAddress.street}, ${currentAddress.city}, ${currentAddress.state} ${currentAddress.zipCode}`
    : "";

  const handleAddressSelect = (address: AddressResult) => {
    const newAddress: Address = {
      id: "current-" + Date.now(),
      label: "other",
      street: address.street || address.formattedAddress.split(",")[0],
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      coordinates: address.coordinates,
      isDefault: false,
    };

    dispatch(setCurrentAddress(newAddress));
    setIsOpen(false);
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-full border border-border hover:border-primary transition-colors bg-background",
          className
        )}
      >
        <MapPin className="w-4 h-4 text-primary shrink-0" />
        <span className={cn("text-sm font-medium truncate", compact ? "max-w-[100px]" : "max-w-[200px]")}>
          {displayText}
        </span>
        <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Content */}
          <div className="absolute inset-x-4 top-[10%] max-w-md mx-auto bg-background rounded-2xl shadow-xl">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-semibold">Delivery Location</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-4 pb-6 min-h-[350px]">
              {/* Address Search */}
              <GoogleMapsProvider>
                <AddressAutocomplete
                  onAddressSelect={handleAddressSelect}
                  placeholder="Search or select an address"
                  showCurrentLocation={false}
                />
              </GoogleMapsProvider>

              {/* Current Selection */}
              {currentAddress && (
                <div className="mt-4 p-4 rounded-xl border border-primary/30 bg-primary/5">
                  <p className="text-xs text-muted-foreground mb-1">Current delivery location</p>
                  <p className="font-medium text-sm">{fullAddressText}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
