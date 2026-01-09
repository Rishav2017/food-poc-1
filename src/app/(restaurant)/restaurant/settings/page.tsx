"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Store,
  Clock,
  MapPin,
  Phone,
  Mail,
  Globe,
  Camera,
  Save,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// Mock restaurant data
const MOCK_RESTAURANT = {
  name: "Burger Palace",
  description: "The best burgers in town! Fresh ingredients, hand-crafted patties, and secret sauces that will blow your mind.",
  cuisine: "American",
  phone: "+1 (555) 123-4567",
  email: "contact@burgerpalace.com",
  website: "https://burgerpalace.com",
  address: "123 Food Street, Restaurant Row",
  city: "San Francisco",
  state: "CA",
  zipCode: "94102",
  logo: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
  coverImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200",
  deliveryRadius: 5,
  minimumOrder: 15,
  deliveryFee: 2.99,
  estimatedPrepTime: 20,
  isOpen: true,
  hours: {
    monday: { open: "11:00", close: "22:00", isClosed: false },
    tuesday: { open: "11:00", close: "22:00", isClosed: false },
    wednesday: { open: "11:00", close: "22:00", isClosed: false },
    thursday: { open: "11:00", close: "22:00", isClosed: false },
    friday: { open: "11:00", close: "23:00", isClosed: false },
    saturday: { open: "10:00", close: "23:00", isClosed: false },
    sunday: { open: "10:00", close: "21:00", isClosed: false },
  },
};

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

const CUISINES = [
  "American",
  "Italian",
  "Japanese",
  "Mexican",
  "Thai",
  "Chinese",
  "Indian",
  "Mediterranean",
  "Fast Food",
  "Pizza",
  "Burgers",
  "Healthy",
];

type TabType = "general" | "hours" | "delivery" | "notifications";

export default function RestaurantSettingsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("general");
  const [restaurant, setRestaurant] = useState(MOCK_RESTAURANT);
  const [hasChanges, setHasChanges] = useState(false);

  const updateField = (field: string, value: string | number | boolean) => {
    setRestaurant((prev) => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const updateHours = (day: string, field: "open" | "close" | "isClosed", value: string | boolean) => {
    setRestaurant((prev) => ({
      ...prev,
      hours: {
        ...prev.hours,
        [day]: {
          ...prev.hours[day as keyof typeof prev.hours],
          [field]: value,
        },
      },
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    // In real app, save to API
    setHasChanges(false);
  };

  const tabs: { value: TabType; label: string; icon: typeof Store }[] = [
    { value: "general", label: "General", icon: Store },
    { value: "hours", label: "Hours", icon: Clock },
    { value: "delivery", label: "Delivery", icon: MapPin },
    { value: "notifications", label: "Notifications", icon: AlertCircle },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground">
            Manage your restaurant profile and preferences
          </p>
        </div>
        {hasChanges && (
          <Button onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors",
              activeTab === tab.value
                ? "bg-primary text-primary-foreground"
                : "bg-card hover:bg-secondary"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* General Settings */}
      {activeTab === "general" && (
        <div className="space-y-6">
          {/* Cover Image */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="relative h-48 bg-muted">
              {restaurant.coverImage && (
                <Image
                  src={restaurant.coverImage}
                  alt="Cover"
                  fill
                  className="object-cover"
                />
              )}
              <button className="absolute bottom-4 right-4 px-4 py-2 bg-background/90 backdrop-blur-sm rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-background transition-colors">
                <Camera className="w-4 h-4" />
                Change Cover
              </button>
            </div>

            {/* Logo */}
            <div className="px-6 pb-6">
              <div className="relative -mt-12 mb-4">
                <div className="w-24 h-24 rounded-xl border-4 border-background bg-muted overflow-hidden">
                  {restaurant.logo && (
                    <Image
                      src={restaurant.logo}
                      alt="Logo"
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>

              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Restaurant Name</label>
                  <Input
                    value={restaurant.name}
                    onChange={(e) => updateField("name", e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Cuisine Type</label>
                  <select
                    value={restaurant.cuisine}
                    onChange={(e) => updateField("cuisine", e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-border bg-background"
                  >
                    {CUISINES.map((cuisine) => (
                      <option key={cuisine} value={cuisine}>
                        {cuisine}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="text-sm font-medium mb-1.5 block">Description</label>
                  <textarea
                    value={restaurant.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    className="w-full p-3 rounded-lg border border-border bg-background resize-none h-24"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="font-semibold mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Phone
                </label>
                <Input
                  value={restaurant.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </label>
                <Input
                  type="email"
                  value={restaurant.email}
                  onChange={(e) => updateField("email", e.target.value)}
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium mb-1.5 block flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Website
                </label>
                <Input
                  value={restaurant.website}
                  onChange={(e) => updateField("website", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Address */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="font-semibold mb-4">Address</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="text-sm font-medium mb-1.5 block">Street Address</label>
                <Input
                  value={restaurant.address}
                  onChange={(e) => updateField("address", e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">City</label>
                <Input
                  value={restaurant.city}
                  onChange={(e) => updateField("city", e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">State</label>
                  <Input
                    value={restaurant.state}
                    onChange={(e) => updateField("state", e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">ZIP Code</label>
                  <Input
                    value={restaurant.zipCode}
                    onChange={(e) => updateField("zipCode", e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hours Settings */}
      {activeTab === "hours" && (
        <div className="bg-card rounded-xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold">Operating Hours</h2>
              <p className="text-sm text-muted-foreground">Set your weekly schedule</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">Restaurant Status:</span>
              <button
                onClick={() => updateField("isOpen", !restaurant.isOpen)}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-colors",
                  restaurant.isOpen
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                )}
              >
                {restaurant.isOpen ? "Open" : "Closed"}
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {DAYS.map((day) => {
              const dayHours = restaurant.hours[day as keyof typeof restaurant.hours];
              return (
                <div
                  key={day}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-lg border transition-colors",
                    dayHours.isClosed ? "bg-secondary/50 border-border" : "border-border"
                  )}
                >
                  <div className="w-28">
                    <span className="font-medium capitalize">{day}</span>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!dayHours.isClosed}
                      onChange={(e) => updateHours(day, "isClosed", !e.target.checked)}
                      className="rounded"
                    />
                    <span className="text-sm">Open</span>
                  </label>

                  {!dayHours.isClosed && (
                    <>
                      <div className="flex items-center gap-2">
                        <Input
                          type="time"
                          value={dayHours.open}
                          onChange={(e) => updateHours(day, "open", e.target.value)}
                          className="w-32"
                        />
                        <span className="text-muted-foreground">to</span>
                        <Input
                          type="time"
                          value={dayHours.close}
                          onChange={(e) => updateHours(day, "close", e.target.value)}
                          className="w-32"
                        />
                      </div>
                    </>
                  )}

                  {dayHours.isClosed && (
                    <span className="text-muted-foreground">Closed</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Delivery Settings */}
      {activeTab === "delivery" && (
        <div className="space-y-6">
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="font-semibold mb-4">Delivery Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Delivery Radius (km)
                </label>
                <Input
                  type="number"
                  value={restaurant.deliveryRadius}
                  onChange={(e) => updateField("deliveryRadius", Number(e.target.value))}
                  min={1}
                  max={20}
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Maximum distance for deliveries
                </p>
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Minimum Order ($)
                </label>
                <Input
                  type="number"
                  value={restaurant.minimumOrder}
                  onChange={(e) => updateField("minimumOrder", Number(e.target.value))}
                  min={0}
                  step={0.01}
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Minimum order amount for delivery
                </p>
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Delivery Fee ($)
                </label>
                <Input
                  type="number"
                  value={restaurant.deliveryFee}
                  onChange={(e) => updateField("deliveryFee", Number(e.target.value))}
                  min={0}
                  step={0.01}
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Standard delivery fee
                </p>
              </div>

              <div>
                <label className="text-sm font-medium mb-1.5 block">
                  Estimated Prep Time (min)
                </label>
                <Input
                  type="number"
                  value={restaurant.estimatedPrepTime}
                  onChange={(e) => updateField("estimatedPrepTime", Number(e.target.value))}
                  min={5}
                  max={120}
                />
                <p className="text-sm text-muted-foreground mt-1">
                  Average time to prepare orders
                </p>
              </div>
            </div>
          </div>

          {/* Delivery Zone Preview */}
          <div className="bg-card rounded-xl border border-border p-6">
            <h2 className="font-semibold mb-4">Delivery Zone Preview</h2>
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="w-8 h-8 mx-auto mb-2" />
                <p>Map preview would show here</p>
                <p className="text-sm">Showing {restaurant.deliveryRadius}km radius</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notification Settings */}
      {activeTab === "notifications" && (
        <div className="bg-card rounded-xl border border-border p-6">
          <h2 className="font-semibold mb-4">Notification Preferences</h2>
          <div className="space-y-4">
            {[
              { id: "new_orders", label: "New Orders", description: "Get notified when you receive a new order" },
              { id: "order_cancelled", label: "Order Cancellations", description: "Get notified when a customer cancels" },
              { id: "reviews", label: "New Reviews", description: "Get notified when you receive a new review" },
              { id: "low_stock", label: "Low Stock Alerts", description: "Get notified when items are running low" },
              { id: "daily_summary", label: "Daily Summary", description: "Receive a daily summary of your orders" },
            ].map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 rounded-lg border border-border"
              >
                <div>
                  <p className="font-medium">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-secondary rounded-full peer peer-checked:bg-primary peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
