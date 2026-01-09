"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Bell,
  Moon,
  Globe,
  Shield,
  Trash2,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SettingToggleProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

function SettingToggle({
  icon,
  title,
  description,
  enabled,
  onChange,
}: SettingToggleProps) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-card">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
          {icon}
        </div>
        <div>
          <h3 className="font-medium">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className={`relative w-12 h-7 rounded-full transition-colors ${
          enabled ? "bg-primary" : "bg-secondary"
        }`}
      >
        <span
          className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-transform ${
            enabled ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

interface SettingLinkProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  destructive?: boolean;
}

function SettingLink({
  icon,
  title,
  description,
  onClick,
  destructive,
}: SettingLinkProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center justify-between p-4 rounded-xl border border-border bg-card hover:border-primary transition-colors text-left ${
        destructive ? "hover:border-destructive" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
            destructive ? "bg-destructive/10" : "bg-secondary"
          }`}
        >
          {icon}
        </div>
        <div>
          <h3 className={`font-medium ${destructive ? "text-destructive" : ""}`}>
            {title}
          </h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <ChevronRight
        className={`w-5 h-5 ${
          destructive ? "text-destructive" : "text-muted-foreground"
        }`}
      />
    </button>
  );
}

export default function SettingsPage() {
  const router = useRouter();

  // Settings state (would normally persist to backend)
  const [notifications, setNotifications] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);
  const [promotions, setPromotions] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleDeleteAccount = () => {
    if (
      confirm(
        "Are you sure you want to delete your account? This action cannot be undone."
      )
    ) {
      // Would call API to delete account
      alert("Account deletion requested. You will receive a confirmation email.");
    }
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
            <h1 className="font-semibold">Settings</h1>
            <div className="w-16" />
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-8">
        {/* Notifications */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
            Notifications
          </h2>
          <div className="space-y-3">
            <SettingToggle
              icon={<Bell className="w-5 h-5 text-muted-foreground" />}
              title="Push Notifications"
              description="Receive notifications on your device"
              enabled={notifications}
              onChange={setNotifications}
            />
            <SettingToggle
              icon={<Bell className="w-5 h-5 text-muted-foreground" />}
              title="Order Updates"
              description="Get notified about order status changes"
              enabled={orderUpdates}
              onChange={setOrderUpdates}
            />
            <SettingToggle
              icon={<Bell className="w-5 h-5 text-muted-foreground" />}
              title="Promotions & Offers"
              description="Receive deals and promotional messages"
              enabled={promotions}
              onChange={setPromotions}
            />
          </div>
        </section>

        {/* Preferences */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
            Preferences
          </h2>
          <div className="space-y-3">
            <SettingToggle
              icon={<Moon className="w-5 h-5 text-muted-foreground" />}
              title="Dark Mode"
              description="Use dark theme for the app"
              enabled={darkMode}
              onChange={setDarkMode}
            />
            <SettingLink
              icon={<Globe className="w-5 h-5 text-muted-foreground" />}
              title="Language"
              description="English (US)"
              onClick={() => alert("Language selection coming soon")}
            />
          </div>
        </section>

        {/* Privacy & Security */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
            Privacy & Security
          </h2>
          <div className="space-y-3">
            <SettingLink
              icon={<Shield className="w-5 h-5 text-muted-foreground" />}
              title="Privacy Policy"
              description="Learn how we handle your data"
              onClick={() => router.push("/privacy")}
            />
            <SettingLink
              icon={<Shield className="w-5 h-5 text-muted-foreground" />}
              title="Terms of Service"
              description="Read our terms and conditions"
              onClick={() => router.push("/terms")}
            />
          </div>
        </section>

        {/* Danger Zone */}
        <section>
          <h2 className="text-sm font-semibold text-destructive uppercase tracking-wide mb-4">
            Danger Zone
          </h2>
          <SettingLink
            icon={<Trash2 className="w-5 h-5 text-destructive" />}
            title="Delete Account"
            description="Permanently delete your account and data"
            onClick={handleDeleteAccount}
            destructive
          />
        </section>

        {/* App Version */}
        <div className="text-center pt-8 pb-4">
          <p className="text-sm text-muted-foreground">SwiftBite v1.0.0</p>
          <p className="text-xs text-muted-foreground mt-1">
            Made with love for food lovers
          </p>
        </div>
      </main>
    </div>
  );
}
