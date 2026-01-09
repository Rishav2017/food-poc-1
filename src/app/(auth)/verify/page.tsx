"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { verifyOtpAction, sendOtpAction } from "@/lib/actions/auth";

const OTP_LENGTH = 6;

export default function VerifyPage() {
  const router = useRouter();
  const [otp, setOtp] = useState<string[]>(new Array(OTP_LENGTH).fill(""));
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [resendTimer, setResendTimer] = useState(30);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Get phone number from session storage
  useEffect(() => {
    const phone = sessionStorage.getItem("verifyPhone");
    if (phone) {
      // Format for display
      setPhoneNumber(`+91 ${phone.slice(0, 5)} ${phone.slice(5)}`);
    } else {
      // No phone stored, redirect to login
      router.push("/login");
    }
  }, [router]);

  // Resend timer countdown
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  // Focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    // Auto-focus next input
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all digits entered
    if (newOtp.every((digit) => digit !== "")) {
      handleVerify(newOtp.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    // Handle backspace
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
      }
    }
    // Handle arrow keys
    else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);

    if (pasteData.length > 0) {
      const newOtp = [...otp];
      for (let i = 0; i < pasteData.length; i++) {
        newOtp[i] = pasteData[i];
      }
      setOtp(newOtp);

      // Focus the next empty input or last input
      const nextEmptyIndex = newOtp.findIndex((digit) => digit === "");
      const focusIndex = nextEmptyIndex === -1 ? OTP_LENGTH - 1 : nextEmptyIndex;
      inputRefs.current[focusIndex]?.focus();

      // Auto-submit if complete
      if (newOtp.every((digit) => digit !== "")) {
        handleVerify(newOtp.join(""));
      }
    }
  };

  const handleVerify = async (code: string) => {
    setIsLoading(true);
    setError("");

    try {
      const phoneDigits = sessionStorage.getItem("verifyPhone");
      if (!phoneDigits) {
        router.push("/login");
        return;
      }

      const result = await verifyOtpAction(`+91${phoneDigits}`, code);

      if (!result.success) {
        throw new Error(result.error || "Invalid verification code");
      }

      setIsSuccess(true);
      // Clear session storage
      sessionStorage.removeItem("verifyPhone");

      // Redirect to home after success animation
      setTimeout(() => {
        router.push("/");
      }, 1500);
    } catch (err: any) {
      setError(err.message || "Invalid verification code. Please try again.");
      setOtp(new Array(OTP_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;

    const phone = sessionStorage.getItem("verifyPhone");
    if (!phone) {
      router.push("/login");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const result = await sendOtpAction(`+91${phone}`);
      if (result.success) {
        setResendTimer(30);
        setOtp(new Array(OTP_LENGTH).fill(""));
        inputRefs.current[0]?.focus();
      } else {
        setError(result.error || "Failed to resend code");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="w-full max-w-md">
        <div className="bg-card rounded-2xl shadow-xl border border-border p-8 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center animate-in zoom-in duration-300">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Welcome!</h1>
          <p className="text-muted-foreground">
            You've successfully signed in. Redirecting...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-card rounded-2xl shadow-xl border border-border p-8">
        {/* Back Button */}
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </Link>

        {/* Title */}
        <h1 className="text-2xl font-bold mb-2">Verify your number</h1>
        <p className="text-muted-foreground mb-8">
          We sent a 6-digit code to{" "}
          <span className="font-medium text-foreground">{phoneNumber}</span>
        </p>

        {/* OTP Input */}
        <div className="flex gap-2 justify-center mb-6" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputRefs.current[index] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              disabled={isLoading}
              className={cn(
                "w-12 h-14 text-center text-2xl font-bold rounded-xl border-2 bg-background transition-all duration-200 focus:outline-none",
                error
                  ? "border-destructive focus:border-destructive"
                  : digit
                  ? "border-primary"
                  : "border-border focus:border-primary",
                isLoading && "opacity-50"
              )}
            />
          ))}
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-sm text-destructive text-center mb-4">{error}</p>
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Verifying...</span>
          </div>
        )}

        {/* Resend Code */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-2">
            Didn't receive the code?
          </p>
          <button
            onClick={handleResend}
            disabled={resendTimer > 0 || isLoading}
            className={cn(
              "text-sm font-medium transition-colors",
              resendTimer > 0 || isLoading
                ? "text-muted-foreground cursor-not-allowed"
                : "text-primary hover:text-primary/80"
            )}
          >
            {resendTimer > 0 ? `Resend code in ${resendTimer}s` : "Resend code"}
          </button>
        </div>

        {/* Manual Submit Button (for accessibility) */}
        <Button
          className="w-full h-12 mt-6"
          onClick={() => handleVerify(otp.join(""))}
          disabled={otp.some((digit) => digit === "") || isLoading}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-5 h-5 animate-spin" />
              Verifying...
            </span>
          ) : (
            "Verify"
          )}
        </Button>
      </div>

    </div>
  );
}
