"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  Camera,
  Loader2,
  Check,
  Edit3,
  X,
  MapPin,
  ShoppingBag,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface UserProfile {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  avatar_url: string | null;
  role: string;
  created_at?: string;
}

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  // Edit mode state
  const [isEditing, setIsEditing] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Original values for cancel
  const [originalName, setOriginalName] = useState("");
  const [originalEmail, setOriginalEmail] = useState("");

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch("/api/auth/user");
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
          setName(data.user.name || "");
          setEmail(data.user.email || "");
          setPhone(data.user.phone || "");
          setOriginalName(data.user.name || "");
          setOriginalEmail(data.user.email || "");
        } else {
          router.push("/login");
        }
      } catch (error) {
        console.error("Failed to fetch user:", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, [router]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    // Reset to original values
    setName(originalName);
    setEmail(originalEmail);
    setIsEditing(false);
  };

  const handleSave = async () => {
    if (!user) return;

    setSaving(true);
    setSaveStatus("saving");

    try {
      const response = await fetch(`/api/profiles/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.profile);
        setOriginalName(name);
        setOriginalEmail(email);
        setSaveStatus("saved");
        setIsEditing(false);

        // Reset status after 3 seconds
        setTimeout(() => setSaveStatus("idle"), 3000);
      } else {
        const data = await response.json();
        setSaveStatus("error");
        alert(data.error || "Failed to update profile");
      }
    } catch (error) {
      console.error("Failed to update profile:", error);
      setSaveStatus("error");
      alert("Failed to update profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const hasChanges = name !== originalName || email !== originalEmail;

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const displayName = name || phone || email || "User";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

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
            <h1 className="font-semibold">My Profile</h1>
            {!isEditing ? (
              <button
                onClick={handleEdit}
                className="flex items-center gap-1 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                Edit
              </button>
            ) : (
              <button
                onClick={handleCancel}
                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        {/* Avatar Section */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground flex items-center justify-center text-4xl font-bold shadow-lg">
              {initials}
            </div>
            {isEditing && (
              <button className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-secondary border-4 border-background flex items-center justify-center hover:bg-secondary/80 transition-colors shadow-md">
                <Camera className="w-5 h-5" />
              </button>
            )}
          </div>
          {!isEditing && (
            <div className="text-center">
              <h2 className="text-xl font-bold">{displayName}</h2>
              <p className="text-sm text-muted-foreground capitalize">{user.role} Account</p>
            </div>
          )}
        </div>

        {/* Success Message */}
        {saveStatus === "saved" && (
          <div className="mb-6 p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-3">
            <Check className="w-5 h-5 text-green-500" />
            <span className="text-green-600 dark:text-green-400 font-medium">
              Profile updated successfully!
            </span>
          </div>
        )}

        {/* Profile Form */}
        <div className="space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              Full Name
            </label>
            {isEditing ? (
              <Input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 text-base"
                autoFocus
              />
            ) : (
              <div className="h-12 px-4 flex items-center rounded-xl border border-border bg-secondary/30">
                <span className={name ? "text-foreground" : "text-muted-foreground"}>
                  {name || "Not set"}
                </span>
              </div>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Mail className="w-4 h-4 text-muted-foreground" />
              Email Address
            </label>
            {isEditing ? (
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 text-base"
              />
            ) : (
              <div className="h-12 px-4 flex items-center rounded-xl border border-border bg-secondary/30">
                <span className={email ? "text-foreground" : "text-muted-foreground"}>
                  {email || "Not set"}
                </span>
              </div>
            )}
          </div>

          {/* Phone (Always Read-only) */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Phone className="w-4 h-4 text-muted-foreground" />
              Phone Number
              <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                Primary
              </span>
            </label>
            <div className="h-12 px-4 flex items-center rounded-xl border border-border bg-secondary/50">
              <span className="text-foreground">{phone}</span>
            </div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              Phone number is your primary login method and cannot be changed
            </p>
          </div>

          {/* Save Button (only in edit mode) */}
          {isEditing && (
            <Button
              className="w-full h-12 text-base"
              onClick={handleSave}
              disabled={saving || !hasChanges}
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving Changes...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          )}
        </div>

        {/* Account Info Card */}
        <div className="mt-8 p-4 rounded-xl bg-secondary/30 border border-border">
          <h3 className="text-sm font-semibold mb-3">Account Information</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Account Type</span>
              <span className="font-medium capitalize">{user.role}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Account ID</span>
              <span className="font-mono text-xs">{user.id.slice(0, 8)}...</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Member Since</span>
              <span>
                {user.created_at
                  ? new Date(user.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric'
                    })
                  : "Recently joined"}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-muted-foreground mb-4">
            Quick Links
          </h3>
          <div className="space-y-3">
            <Link
              href="/profile/addresses"
              className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary hover:bg-primary/5 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <span className="font-medium">Saved Addresses</span>
                <p className="text-sm text-muted-foreground">Manage your delivery addresses</p>
              </div>
              <ArrowLeft className="w-4 h-4 rotate-180 text-muted-foreground group-hover:text-primary transition-colors" />
            </Link>

            <Link
              href="/orders"
              className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary hover:bg-primary/5 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <span className="font-medium">Order History</span>
                <p className="text-sm text-muted-foreground">View your past orders</p>
              </div>
              <ArrowLeft className="w-4 h-4 rotate-180 text-muted-foreground group-hover:text-primary transition-colors" />
            </Link>

            <Link
              href="/profile/settings"
              className="flex items-center gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary hover:bg-primary/5 transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Settings className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <span className="font-medium">Account Settings</span>
                <p className="text-sm text-muted-foreground">Notifications, privacy & more</p>
              </div>
              <ArrowLeft className="w-4 h-4 rotate-180 text-muted-foreground group-hover:text-primary transition-colors" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
