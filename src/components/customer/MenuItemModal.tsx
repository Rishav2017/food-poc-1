"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, Plus, Minus, Check, AlertCircle, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";
import type { MenuItem, ModifierGroup, ModifierOption } from "@/lib/database.types";

interface MenuItemModalProps {
  item: MenuItem;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, selectedModifiers: SelectedModifiers, specialInstructions: string) => void;
}

interface SelectedModifiers {
  [groupId: string]: ModifierOption[];
}

export function MenuItemModal({ item, isOpen, onClose, onAddToCart }: MenuItemModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedModifiers, setSelectedModifiers] = useState<SelectedModifiers>({});
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [errors, setErrors] = useState<string[]>([]);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setSelectedModifiers({});
      setSpecialInstructions("");
      setErrors([]);
    }
  }, [isOpen]);

  // Calculate total price
  const calculateTotal = () => {
    let total = item.price;

    // Add modifier prices
    Object.values(selectedModifiers).forEach((options) => {
      options.forEach((option) => {
        total += option.price_adjustment;
      });
    });

    return total * quantity;
  };

  // Check if modifier selection is valid
  const validateModifiers = (): boolean => {
    const newErrors: string[] = [];

    item.modifiers?.forEach((group) => {
      const selected = selectedModifiers[group.id] || [];

      if (group.is_required && selected.length < group.min_selections) {
        newErrors.push(`Please select at least ${group.min_selections} option(s) for "${group.name}"`);
      }
    });

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  // Handle modifier selection
  const handleModifierSelect = (group: ModifierGroup, option: ModifierOption) => {
    const currentSelection = selectedModifiers[group.id] || [];
    const isSelected = currentSelection.some((o) => o.id === option.id);

    let newSelection: ModifierOption[];

    if (group.max_selections === 1) {
      // Radio behavior - single selection
      newSelection = isSelected ? [] : [option];
    } else {
      // Checkbox behavior - multiple selection
      if (isSelected) {
        newSelection = currentSelection.filter((o) => o.id !== option.id);
      } else {
        if (currentSelection.length < group.max_selections) {
          newSelection = [...currentSelection, option];
        } else {
          // Max reached, replace oldest selection
          newSelection = [...currentSelection.slice(1), option];
        }
      }
    }

    setSelectedModifiers({
      ...selectedModifiers,
      [group.id]: newSelection,
    });

    // Clear errors when user makes a selection
    if (errors.length > 0) {
      setErrors([]);
    }
  };

  // Check if option is selected
  const isOptionSelected = (groupId: string, optionId: string): boolean => {
    return (selectedModifiers[groupId] || []).some((o) => o.id === optionId);
  };

  // Handle add to cart
  const handleAddToCart = () => {
    if (validateModifiers()) {
      onAddToCart(item, quantity, selectedModifiers, specialInstructions);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-background w-full sm:max-w-lg sm:rounded-2xl max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom duration-300 sm:animate-in sm:zoom-in-95 sm:slide-in-from-bottom-0">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="max-h-[90vh] overflow-y-auto">
          {/* Item Image */}
          {item.image_url ? (
            <div className="relative w-full h-48 sm:h-56 bg-muted">
              <Image
                src={item.image_url}
                alt={item.name}
                fill
                className="object-cover"
              />
            </div>
          ) : (
            <div className="w-full h-32 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
              <span className="text-6xl">🍽️</span>
            </div>
          )}

          {/* Item Details */}
          <div className="p-6 space-y-6">
            {/* Header */}
            <div>
              <div className="flex items-start gap-2 mb-2">
                <h2 className="text-2xl font-bold flex-1">{item.name}</h2>
                {/* Dietary badges */}
                <div className="flex gap-1 shrink-0">
                  {item.is_vegetarian && (
                    <span className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center" title="Vegetarian">
                      <Leaf className="w-4 h-4 text-green-600" />
                    </span>
                  )}
                  {item.is_vegan && (
                    <span className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center text-xs font-bold text-green-600" title="Vegan">
                      V
                    </span>
                  )}
                  {item.is_gluten_free && (
                    <span className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-xs font-bold text-amber-600" title="Gluten Free">
                      GF
                    </span>
                  )}
                </div>
              </div>

              {item.description && (
                <p className="text-muted-foreground mb-3">{item.description}</p>
              )}

              {/* Allergens */}
              {item.allergens && item.allergens.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-amber-600 bg-amber-50 px-3 py-2 rounded-lg">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Contains: {item.allergens.join(", ")}</span>
                </div>
              )}

              <p className="text-xl font-semibold mt-3">{formatPrice(item.price)}</p>
            </div>

            {/* Modifier Groups */}
            {item.modifiers && item.modifiers.length > 0 && (
              <div className="space-y-6">
                {item.modifiers.map((group) => (
                  <div key={group.id} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{group.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {group.is_required ? (
                            <span className="text-primary">Required</span>
                          ) : (
                            "Optional"
                          )}
                          {group.max_selections > 1 && ` • Select up to ${group.max_selections}`}
                        </p>
                      </div>
                      {group.is_required && (
                        <span className="text-xs font-medium bg-primary/10 text-primary px-2 py-1 rounded-full">
                          Required
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      {group.options.map((option) => {
                        const selected = isOptionSelected(group.id, option.id);
                        return (
                          <button
                            key={option.id}
                            onClick={() => handleModifierSelect(group, option)}
                            disabled={!option.is_available}
                            className={cn(
                              "w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all",
                              selected
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-primary/50",
                              !option.is_available && "opacity-50 cursor-not-allowed"
                            )}
                          >
                            {/* Selection indicator */}
                            <div
                              className={cn(
                                "w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0",
                                selected
                                  ? "border-primary bg-primary"
                                  : "border-muted-foreground/30"
                              )}
                            >
                              {selected && <Check className="w-3 h-3 text-white" />}
                            </div>

                            {/* Option details */}
                            <div className="flex-1 text-left">
                              <p className={cn("font-medium", !option.is_available && "line-through")}>
                                {option.name}
                              </p>
                            </div>

                            {/* Price adjustment */}
                            {option.price_adjustment !== 0 && (
                              <span className="text-sm text-muted-foreground">
                                +{formatPrice(option.price_adjustment)}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Special Instructions */}
            <div className="space-y-2">
              <h3 className="font-semibold">Special Instructions</h3>
              <textarea
                placeholder="Any special requests? (allergies, preferences, etc.)"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="w-full p-3 rounded-xl border border-border bg-background resize-none h-24 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                maxLength={500}
              />
              <p className="text-xs text-muted-foreground text-right">
                {specialInstructions.length}/500
              </p>
            </div>

            {/* Errors */}
            {errors.length > 0 && (
              <div className="space-y-1">
                {errors.map((error, index) => (
                  <p key={index} className="text-sm text-destructive flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-background border-t border-border p-4 space-y-3">
          {/* Quantity Selector */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
              disabled={quantity <= 1}
            >
              <Minus className="w-5 h-5" />
            </button>
            <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(Math.min(99, quantity + 1))}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Add to Cart Button */}
          <Button
            className="w-full h-14 text-base"
            size="lg"
            onClick={handleAddToCart}
          >
            Add to Cart • {formatPrice(calculateTotal())}
          </Button>
        </div>
      </div>
    </div>
  );
}
