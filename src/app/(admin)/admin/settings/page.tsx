"use client";

import { useState } from "react";
import {
  Settings,
  DollarSign,
  Percent,
  Truck,
  MapPin,
  Mail,
  Phone,
  Globe,
  Bell,
  Shield,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Mock settings data
const MOCK_SETTINGS = {
  general: {
    platformName: "SwiftBite",
    supportEmail: "support@swiftbite.com",
    supportPhone: "+1 (555) 123-4567",
    websiteUrl: "https://swiftbite.com",
    timezone: "America/Los_Angeles",
  },
  fees: {
    defaultCommissionRate: 15,
    baseDeliveryFee: 2.99,
    deliveryFeePerKm: 0.50,
    serviceFee: 1.99,
    taxRate: 8.25,
    minOrderAmount: 10,
  },
  delivery: {
    maxDeliveryRadius: 15,
    driverPayoutPercentage: 80,
    estimatedPrepTime: 15,
    maxActiveOrders: 3,
  },
  notifications: {
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    orderAlerts: true,
    disputeAlerts: true,
    payoutAlerts: true,
  },
};

type SettingsTab = "general" | "fees" | "delivery" | "notifications";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("general");
  const [settings, setSettings] = useState(MOCK_SETTINGS);
  const [hasChanges, setHasChanges] = useState(false);

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "fees", label: "Fees & Commission", icon: DollarSign },
    { id: "delivery", label: "Delivery", icon: Truck },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  const updateSetting = (section: keyof typeof settings, key: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
    setHasChanges(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Platform Settings</h1>
          <p className="text-muted-foreground">
            Configure platform-wide settings and preferences
          </p>
        </div>
        {hasChanges && (
          <Button>
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tabs */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as SettingsTab)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors",
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary"
                )}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-card rounded-xl border border-border">
            {/* General Settings */}
            {activeTab === "general" && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">General Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Platform Name
                      </label>
                      <input
                        type="text"
                        value={settings.general.platformName}
                        onChange={(e) =>
                          updateSetting("general", "platformName", e.target.value)
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        <Mail className="w-4 h-4 inline mr-2" />
                        Support Email
                      </label>
                      <input
                        type="email"
                        value={settings.general.supportEmail}
                        onChange={(e) =>
                          updateSetting("general", "supportEmail", e.target.value)
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        <Phone className="w-4 h-4 inline mr-2" />
                        Support Phone
                      </label>
                      <input
                        type="tel"
                        value={settings.general.supportPhone}
                        onChange={(e) =>
                          updateSetting("general", "supportPhone", e.target.value)
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        <Globe className="w-4 h-4 inline mr-2" />
                        Website URL
                      </label>
                      <input
                        type="url"
                        value={settings.general.websiteUrl}
                        onChange={(e) =>
                          updateSetting("general", "websiteUrl", e.target.value)
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Timezone
                      </label>
                      <select
                        value={settings.general.timezone}
                        onChange={(e) =>
                          updateSetting("general", "timezone", e.target.value)
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="America/Los_Angeles">Pacific Time (PT)</option>
                        <option value="America/Denver">Mountain Time (MT)</option>
                        <option value="America/Chicago">Central Time (CT)</option>
                        <option value="America/New_York">Eastern Time (ET)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Fees Settings */}
            {activeTab === "fees" && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Fees & Commission</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        <Percent className="w-4 h-4 inline mr-2" />
                        Default Commission Rate (%)
                      </label>
                      <input
                        type="number"
                        value={settings.fees.defaultCommissionRate}
                        onChange={(e) =>
                          updateSetting("fees", "defaultCommissionRate", Number(e.target.value))
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Commission taken from restaurants
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Base Delivery Fee ($)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={settings.fees.baseDeliveryFee}
                        onChange={(e) =>
                          updateSetting("fees", "baseDeliveryFee", Number(e.target.value))
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Delivery Fee per km ($)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={settings.fees.deliveryFeePerKm}
                        onChange={(e) =>
                          updateSetting("fees", "deliveryFeePerKm", Number(e.target.value))
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Service Fee ($)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={settings.fees.serviceFee}
                        onChange={(e) =>
                          updateSetting("fees", "serviceFee", Number(e.target.value))
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Tax Rate (%)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={settings.fees.taxRate}
                        onChange={(e) =>
                          updateSetting("fees", "taxRate", Number(e.target.value))
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Minimum Order Amount ($)
                      </label>
                      <input
                        type="number"
                        step="0.01"
                        value={settings.fees.minOrderAmount}
                        onChange={(e) =>
                          updateSetting("fees", "minOrderAmount", Number(e.target.value))
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Delivery Settings */}
            {activeTab === "delivery" && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Delivery Settings</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        <MapPin className="w-4 h-4 inline mr-2" />
                        Max Delivery Radius (km)
                      </label>
                      <input
                        type="number"
                        value={settings.delivery.maxDeliveryRadius}
                        onChange={(e) =>
                          updateSetting("delivery", "maxDeliveryRadius", Number(e.target.value))
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Driver Payout (%)
                      </label>
                      <input
                        type="number"
                        value={settings.delivery.driverPayoutPercentage}
                        onChange={(e) =>
                          updateSetting("delivery", "driverPayoutPercentage", Number(e.target.value))
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Percentage of delivery fee paid to drivers
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Estimated Prep Time (min)
                      </label>
                      <input
                        type="number"
                        value={settings.delivery.estimatedPrepTime}
                        onChange={(e) =>
                          updateSetting("delivery", "estimatedPrepTime", Number(e.target.value))
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Default prep time for new restaurants
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Max Active Orders per Driver
                      </label>
                      <input
                        type="number"
                        value={settings.delivery.maxActiveOrders}
                        onChange={(e) =>
                          updateSetting("delivery", "maxActiveOrders", Number(e.target.value))
                        }
                        className="w-full px-3 py-2 bg-secondary rounded-lg outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === "notifications" && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Notification Settings</h3>
                  <div className="space-y-4">
                    {[
                      { key: "emailNotifications", label: "Email Notifications", desc: "Send notifications via email" },
                      { key: "smsNotifications", label: "SMS Notifications", desc: "Send notifications via SMS" },
                      { key: "pushNotifications", label: "Push Notifications", desc: "Send push notifications to apps" },
                      { key: "orderAlerts", label: "Order Alerts", desc: "Alert admins for order issues" },
                      { key: "disputeAlerts", label: "Dispute Alerts", desc: "Alert admins for new disputes" },
                      { key: "payoutAlerts", label: "Payout Alerts", desc: "Alert for payout processing" },
                    ].map((item) => (
                      <div
                        key={item.key}
                        className="flex items-center justify-between p-4 bg-secondary rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                        <button
                          onClick={() =>
                            updateSetting(
                              "notifications",
                              item.key,
                              !settings.notifications[item.key as keyof typeof settings.notifications]
                            )
                          }
                          className={cn(
                            "w-12 h-6 rounded-full transition-colors relative",
                            settings.notifications[item.key as keyof typeof settings.notifications]
                              ? "bg-primary"
                              : "bg-muted"
                          )}
                        >
                          <div
                            className={cn(
                              "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                              settings.notifications[item.key as keyof typeof settings.notifications]
                                ? "translate-x-7"
                                : "translate-x-1"
                            )}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
