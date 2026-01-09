"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Plus,
  Search,
  MoreVertical,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  GripVertical,
  ChevronDown,
  ChevronUp,
  ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn, formatPrice } from "@/lib/utils";

// Mock menu data
const MOCK_CATEGORIES = [
  {
    id: "cat-1",
    name: "Burgers",
    sortOrder: 1,
    items: [
      {
        id: "item-1",
        name: "Classic Smash Burger",
        description: "Juicy beef patty with lettuce, tomato, onion, and our secret sauce",
        price: 12.99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
        isAvailable: true,
        isPopular: true,
      },
      {
        id: "item-2",
        name: "Double Bacon Burger",
        description: "Two beef patties with crispy bacon, cheese, and BBQ sauce",
        price: 16.99,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400",
        isAvailable: true,
        isPopular: true,
      },
      {
        id: "item-3",
        name: "Veggie Burger",
        description: "Plant-based patty with avocado, sprouts, and chipotle mayo",
        price: 14.99,
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400",
        isAvailable: true,
        isPopular: false,
      },
      {
        id: "item-4",
        name: "BBQ Burger",
        description: "Beef patty with onion rings, cheddar, and smoky BBQ sauce",
        price: 15.99,
        image: null,
        isAvailable: false,
        isPopular: false,
      },
    ],
  },
  {
    id: "cat-2",
    name: "Sides",
    sortOrder: 2,
    items: [
      {
        id: "item-5",
        name: "Loaded Fries",
        description: "Crispy fries topped with cheese, bacon, and sour cream",
        price: 6.99,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400",
        isAvailable: true,
        isPopular: true,
      },
      {
        id: "item-6",
        name: "Onion Rings",
        description: "Beer-battered onion rings with ranch dipping sauce",
        price: 5.99,
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400",
        isAvailable: true,
        isPopular: false,
      },
      {
        id: "item-7",
        name: "Sweet Potato Fries",
        description: "Crispy sweet potato fries with chipotle aioli",
        price: 5.99,
        image: null,
        isAvailable: true,
        isPopular: false,
      },
    ],
  },
  {
    id: "cat-3",
    name: "Drinks",
    sortOrder: 3,
    items: [
      {
        id: "item-8",
        name: "Classic Milkshake",
        description: "Creamy milkshake in chocolate, vanilla, or strawberry",
        price: 5.99,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400",
        isAvailable: true,
        isPopular: false,
      },
      {
        id: "item-9",
        name: "Soft Drinks",
        description: "Coke, Sprite, Fanta, or Diet Coke",
        price: 2.99,
        image: null,
        isAvailable: true,
        isPopular: false,
      },
    ],
  },
];

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string | null;
  isAvailable: boolean;
  isPopular: boolean;
}

interface Category {
  id: string;
  name: string;
  sortOrder: number;
  items: MenuItem[];
}

export default function MenuManagementPage() {
  const [categories, setCategories] = useState<Category[]>(MOCK_CATEGORIES);
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedCategories, setExpandedCategories] = useState<string[]>(
    MOCK_CATEGORIES.map((c) => c.id)
  );
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [showAddItemModal, setShowAddItemModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleItemAvailability = (categoryId: string, itemId: string) => {
    setCategories((prev) =>
      prev.map((cat) => {
        if (cat.id === categoryId) {
          return {
            ...cat,
            items: cat.items.map((item) =>
              item.id === itemId
                ? { ...item, isAvailable: !item.isAvailable }
                : item
            ),
          };
        }
        return cat;
      })
    );
  };

  const filteredCategories = categories.map((category) => ({
    ...category,
    items: category.items.filter(
      (item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter((category) => category.items.length > 0 || !searchQuery);

  const totalItems = categories.reduce((sum, cat) => sum + cat.items.length, 0);
  const availableItems = categories.reduce(
    (sum, cat) => sum + cat.items.filter((item) => item.isAvailable).length,
    0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Menu Management</h1>
          <p className="text-muted-foreground">
            {availableItems} of {totalItems} items available
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => {}}>
            Add Category
          </Button>
          <Button onClick={() => setShowAddItemModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Item
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search menu items..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-12 h-12"
        />
      </div>

      {/* Categories & Items */}
      <div className="space-y-4">
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className="bg-card rounded-xl border border-border overflow-hidden"
          >
            {/* Category Header */}
            <button
              onClick={() => toggleCategory(category.id)}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab" />
                <div className="text-left">
                  <h2 className="font-semibold">{category.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {category.items.length} item{category.items.length !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCategory(category.id);
                    setShowAddItemModal(true);
                  }}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Add Item
                </Button>
                {expandedCategories.includes(category.id) ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                )}
              </div>
            </button>

            {/* Items */}
            {expandedCategories.includes(category.id) && (
              <div className="border-t border-border divide-y divide-border">
                {category.items.length === 0 ? (
                  <div className="px-5 py-8 text-center text-muted-foreground">
                    No items in this category yet.
                  </div>
                ) : (
                  category.items.map((item) => (
                    <div
                      key={item.id}
                      className={cn(
                        "px-5 py-4 flex items-center gap-4 transition-colors",
                        !item.isAvailable && "bg-secondary/30"
                      )}
                    >
                      {/* Drag Handle */}
                      <GripVertical className="w-5 h-5 text-muted-foreground cursor-grab shrink-0" />

                      {/* Image */}
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <ImageIcon className="w-6 h-6 text-muted-foreground" />
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3
                            className={cn(
                              "font-medium",
                              !item.isAvailable && "text-muted-foreground"
                            )}
                          >
                            {item.name}
                          </h3>
                          {item.isPopular && (
                            <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                              Popular
                            </span>
                          )}
                          {!item.isAvailable && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                              Hidden
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {item.description}
                        </p>
                      </div>

                      {/* Price */}
                      <div className="text-right shrink-0">
                        <p className="font-semibold">{formatPrice(item.price)}</p>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1 shrink-0">
                        {/* Availability Toggle */}
                        <button
                          onClick={() => toggleItemAvailability(category.id, item.id)}
                          className={cn(
                            "p-2 rounded-lg transition-colors",
                            item.isAvailable
                              ? "text-green-600 hover:bg-green-100"
                              : "text-muted-foreground hover:bg-secondary"
                          )}
                          title={item.isAvailable ? "Hide item" : "Show item"}
                        >
                          {item.isAvailable ? (
                            <Eye className="w-5 h-5" />
                          ) : (
                            <EyeOff className="w-5 h-5" />
                          )}
                        </button>

                        {/* More Options */}
                        <div className="relative">
                          <button
                            onClick={() =>
                              setActiveDropdown(
                                activeDropdown === item.id ? null : item.id
                              )
                            }
                            className="p-2 rounded-lg hover:bg-secondary transition-colors"
                          >
                            <MoreVertical className="w-5 h-5" />
                          </button>

                          {activeDropdown === item.id && (
                            <>
                              <div
                                className="fixed inset-0 z-40"
                                onClick={() => setActiveDropdown(null)}
                              />
                              <div className="absolute right-0 top-full mt-1 w-40 bg-card rounded-lg border border-border shadow-lg z-50">
                                <button
                                  className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary text-left"
                                  onClick={() => setActiveDropdown(null)}
                                >
                                  <Edit2 className="w-4 h-4" />
                                  Edit Item
                                </button>
                                <button
                                  className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-secondary text-left text-red-600"
                                  onClick={() => setActiveDropdown(null)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                  Delete Item
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCategories.length === 0 && searchQuery && (
        <div className="text-center py-12">
          <Search className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">No items found</h3>
          <p className="text-muted-foreground">
            Try a different search term
          </p>
        </div>
      )}

      {/* Add Item Modal Placeholder */}
      {showAddItemModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => {
              setShowAddItemModal(false);
              setSelectedCategory(null);
            }}
          />
          <div className="relative bg-card rounded-2xl border border-border p-6 w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Add Menu Item</h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Item Name</label>
                <Input placeholder="e.g., Classic Burger" />
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">Description</label>
                <textarea
                  placeholder="Describe your item..."
                  className="w-full p-3 rounded-lg border border-border bg-background resize-none h-24"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Price</label>
                  <Input type="number" placeholder="0.00" step="0.01" min="0" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Category</label>
                  <select className="w-full h-10 px-3 rounded-lg border border-border bg-background">
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id} selected={cat.id === selectedCategory}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">Image</label>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <ImageIcon className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Click to upload or drag and drop
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="available" defaultChecked className="rounded" />
                <label htmlFor="available" className="text-sm">Item is available</label>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setShowAddItemModal(false);
                  setSelectedCategory(null);
                }}
              >
                Cancel
              </Button>
              <Button
                className="flex-1"
                onClick={() => {
                  setShowAddItemModal(false);
                  setSelectedCategory(null);
                }}
              >
                Add Item
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
