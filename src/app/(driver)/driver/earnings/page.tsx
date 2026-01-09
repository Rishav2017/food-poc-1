"use client";

import { useState } from "react";
import {
  DollarSign,
  TrendingUp,
  Calendar,
  Clock,
  ChevronRight,
  Wallet,
  CreditCard,
  ArrowUpRight,
  Package,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

// Mock earnings data
const MOCK_EARNINGS = {
  today: {
    total: 142.50,
    deliveries: 12,
    tips: 48.00,
    hours: 6.5,
  },
  thisWeek: {
    total: 847.25,
    deliveries: 68,
    tips: 285.50,
    hours: 38,
  },
  thisMonth: {
    total: 3245.80,
    deliveries: 256,
    tips: 1120.00,
    hours: 152,
  },
  pendingPayout: 425.50,
  nextPayoutDate: "Friday, Jan 10",
  paymentMethod: {
    type: "bank",
    last4: "4521",
    name: "Chase Checking",
  },
};

const MOCK_HISTORY = [
  {
    id: "1",
    date: "Today",
    deliveries: 12,
    earnings: 142.50,
    tips: 48.00,
    hours: 6.5,
  },
  {
    id: "2",
    date: "Yesterday",
    deliveries: 10,
    earnings: 118.75,
    tips: 42.00,
    hours: 5.5,
  },
  {
    id: "3",
    date: "Monday, Jan 6",
    deliveries: 14,
    earnings: 165.00,
    tips: 55.50,
    hours: 7,
  },
  {
    id: "4",
    date: "Sunday, Jan 5",
    deliveries: 8,
    earnings: 95.50,
    tips: 32.00,
    hours: 4.5,
  },
  {
    id: "5",
    date: "Saturday, Jan 4",
    deliveries: 16,
    earnings: 198.00,
    tips: 72.00,
    hours: 8,
  },
];

type TimeRange = "today" | "week" | "month";

export default function EarningsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("today");

  const getEarningsData = () => {
    switch (timeRange) {
      case "today":
        return MOCK_EARNINGS.today;
      case "week":
        return MOCK_EARNINGS.thisWeek;
      case "month":
        return MOCK_EARNINGS.thisMonth;
    }
  };

  const data = getEarningsData();

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold">Earnings</h1>
        <p className="text-sm text-muted-foreground">
          Track your delivery income
        </p>
      </div>

      {/* Time Range Selector */}
      <div className="flex gap-2 p-1 bg-secondary rounded-xl">
        {(["today", "week", "month"] as const).map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={cn(
              "flex-1 py-2 text-sm font-medium rounded-lg transition-colors",
              timeRange === range
                ? "bg-background shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {range === "today" && "Today"}
            {range === "week" && "This Week"}
            {range === "month" && "This Month"}
          </button>
        ))}
      </div>

      {/* Main Earnings Card */}
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
        <p className="text-green-100 text-sm mb-1">Total Earnings</p>
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-4xl font-bold">{formatPrice(data.total)}</span>
          <span className="text-green-100 text-sm flex items-center gap-1">
            <TrendingUp className="w-4 h-4" />
            +12% vs last {timeRange === "today" ? "day" : timeRange === "week" ? "week" : "month"}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-green-400/30">
          <div>
            <p className="text-green-100 text-xs">Deliveries</p>
            <p className="text-xl font-semibold">{data.deliveries}</p>
          </div>
          <div>
            <p className="text-green-100 text-xs">Tips</p>
            <p className="text-xl font-semibold">{formatPrice(data.tips)}</p>
          </div>
          <div>
            <p className="text-green-100 text-xs">Hours</p>
            <p className="text-xl font-semibold">{data.hours}h</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-primary" />
            </div>
            <span className="text-sm text-muted-foreground">Avg per delivery</span>
          </div>
          <p className="text-2xl font-bold">
            {formatPrice(data.total / data.deliveries)}
          </p>
        </div>
        <div className="bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
              <Clock className="w-4 h-4 text-green-600" />
            </div>
            <span className="text-sm text-muted-foreground">Hourly rate</span>
          </div>
          <p className="text-2xl font-bold">
            {formatPrice(data.total / data.hours)}/hr
          </p>
        </div>
      </div>

      {/* Pending Payout Card */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
              <Wallet className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="font-medium">Pending Payout</p>
              <p className="text-sm text-muted-foreground">
                {MOCK_EARNINGS.nextPayoutDate}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-green-600">
              {formatPrice(MOCK_EARNINGS.pendingPayout)}
            </p>
          </div>
        </div>

        <div className="px-4 pb-4">
          <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg">
            <CreditCard className="w-5 h-5 text-muted-foreground" />
            <div className="flex-1">
              <p className="text-sm font-medium">{MOCK_EARNINGS.paymentMethod.name}</p>
              <p className="text-xs text-muted-foreground">
                •••• {MOCK_EARNINGS.paymentMethod.last4}
              </p>
            </div>
            <button className="text-sm text-primary font-medium">Change</button>
          </div>
        </div>
      </div>

      {/* Earnings History */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Earnings History</h2>
          <button className="text-sm text-primary font-medium flex items-center gap-1">
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          {MOCK_HISTORY.map((day) => (
            <div
              key={day.id}
              className="bg-card rounded-xl border border-border p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium">{day.date}</span>
                </div>
                <span className="text-lg font-bold text-green-600">
                  {formatPrice(day.earnings)}
                </span>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Package className="w-3.5 h-3.5" />
                  {day.deliveries} deliveries
                </span>
                <span className="flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5 text-green-500" />
                  {formatPrice(day.tips)} tips
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {day.hours}h
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Cash Out Button */}
      <div className="pt-4">
        <Button size="lg" className="w-full h-14 text-base" variant="outline">
          <Wallet className="w-5 h-5 mr-2" />
          Instant Cash Out
        </Button>
        <p className="text-xs text-center text-muted-foreground mt-2">
          $0.50 fee for instant transfers
        </p>
      </div>
    </div>
  );
}
