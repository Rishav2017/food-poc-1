"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { MapPin, X, Loader2, Navigation, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface AddressResult {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  formattedAddress: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  placeId: string;
}

// Dummy addresses for demo/testing
const DUMMY_ADDRESSES: AddressResult[] = [
  {
    street: "123 Main Street",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    country: "USA",
    formattedAddress: "123 Main Street, New York, NY 10001",
    coordinates: { lat: 40.7128, lng: -74.006 },
    placeId: "dummy-1",
  },
  {
    street: "456 Broadway",
    city: "New York",
    state: "NY",
    zipCode: "10012",
    country: "USA",
    formattedAddress: "456 Broadway, New York, NY 10012",
    coordinates: { lat: 40.7223, lng: -73.9987 },
    placeId: "dummy-2",
  },
  {
    street: "789 Park Avenue",
    city: "New York",
    state: "NY",
    zipCode: "10021",
    country: "USA",
    formattedAddress: "789 Park Avenue, New York, NY 10021",
    coordinates: { lat: 40.7694, lng: -73.9654 },
    placeId: "dummy-3",
  },
  {
    street: "321 5th Avenue",
    city: "New York",
    state: "NY",
    zipCode: "10016",
    country: "USA",
    formattedAddress: "321 5th Avenue, New York, NY 10016",
    coordinates: { lat: 40.7484, lng: -73.9857 },
    placeId: "dummy-4",
  },
  {
    street: "555 Hudson Street",
    city: "New York",
    state: "NY",
    zipCode: "10014",
    country: "USA",
    formattedAddress: "555 Hudson Street, New York, NY 10014",
    coordinates: { lat: 40.7336, lng: -74.0027 },
    placeId: "dummy-5",
  },
  {
    street: "100 Central Park South",
    city: "New York",
    state: "NY",
    zipCode: "10019",
    country: "USA",
    formattedAddress: "100 Central Park South, New York, NY 10019",
    coordinates: { lat: 40.7651, lng: -73.9762 },
    placeId: "dummy-6",
  },
];

interface AddressAutocompleteProps {
  value?: string;
  onAddressSelect: (address: AddressResult) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  showCurrentLocation?: boolean;
}

export function AddressAutocomplete({
  value = "",
  onAddressSelect,
  placeholder = "Enter your delivery address",
  className,
  disabled = false,
  showCurrentLocation = true,
}: AddressAutocompleteProps) {
  const [inputValue, setInputValue] = useState(value);
  const [predictions, setPredictions] = useState<google.maps.places.AutocompletePrediction[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const autocompleteServiceRef = useRef<google.maps.places.AutocompleteService | null>(null);
  const placesServiceRef = useRef<google.maps.places.PlacesService | null>(null);
  const geocoderRef = useRef<google.maps.Geocoder | null>(null);

  // Initialize Google services
  useEffect(() => {
    if (typeof google !== "undefined" && google.maps && google.maps.places) {
      autocompleteServiceRef.current = new google.maps.places.AutocompleteService();
      // Create a dummy div for PlacesService (required but not displayed)
      const dummyDiv = document.createElement("div");
      placesServiceRef.current = new google.maps.places.PlacesService(dummyDiv);
      geocoderRef.current = new google.maps.Geocoder();
    }
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch predictions when input changes
  const fetchPredictions = useCallback(async (input: string) => {
    if (!input || input.length < 3 || !autocompleteServiceRef.current) {
      setPredictions([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await new Promise<google.maps.places.AutocompletePrediction[]>(
        (resolve, reject) => {
          autocompleteServiceRef.current!.getPlacePredictions(
            {
              input,
              types: ["address"],
              componentRestrictions: { country: ["us", "in"] }, // US and India
            },
            (predictions, status) => {
              if (status === google.maps.places.PlacesServiceStatus.OK && predictions) {
                resolve(predictions);
              } else if (status === google.maps.places.PlacesServiceStatus.ZERO_RESULTS) {
                resolve([]);
              } else {
                reject(new Error("Failed to fetch predictions"));
              }
            }
          );
        }
      );
      setPredictions(response);
      setIsOpen(true);
    } catch (err) {
      setError("Unable to fetch address suggestions");
      setPredictions([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Debounce input changes
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPredictions(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue, fetchPredictions]);

  // Parse place details into AddressResult
  const parseAddressComponents = (
    place: google.maps.places.PlaceResult
  ): AddressResult => {
    const components = place.address_components || [];

    let street = "";
    let city = "";
    let state = "";
    let zipCode = "";
    let country = "";

    for (const component of components) {
      const types = component.types;

      if (types.includes("street_number")) {
        street = component.long_name + " ";
      }
      if (types.includes("route")) {
        street += component.long_name;
      }
      if (types.includes("locality") || types.includes("sublocality")) {
        city = component.long_name;
      }
      if (types.includes("administrative_area_level_1")) {
        state = component.short_name;
      }
      if (types.includes("postal_code")) {
        zipCode = component.long_name;
      }
      if (types.includes("country")) {
        country = component.long_name;
      }
    }

    return {
      street: street.trim(),
      city,
      state,
      zipCode,
      country,
      formattedAddress: place.formatted_address || "",
      coordinates: {
        lat: place.geometry?.location?.lat() || 0,
        lng: place.geometry?.location?.lng() || 0,
      },
      placeId: place.place_id || "",
    };
  };

  // Handle prediction selection
  const handleSelectPrediction = async (prediction: google.maps.places.AutocompletePrediction) => {
    if (!placesServiceRef.current) return;

    setIsLoading(true);
    setIsOpen(false);

    try {
      const placeDetails = await new Promise<google.maps.places.PlaceResult>(
        (resolve, reject) => {
          placesServiceRef.current!.getDetails(
            {
              placeId: prediction.place_id,
              fields: ["address_components", "formatted_address", "geometry", "place_id"],
            },
            (place, status) => {
              if (status === google.maps.places.PlacesServiceStatus.OK && place) {
                resolve(place);
              } else {
                reject(new Error("Failed to fetch place details"));
              }
            }
          );
        }
      );

      const addressResult = parseAddressComponents(placeDetails);
      setInputValue(addressResult.formattedAddress);
      onAddressSelect(addressResult);
    } catch (err) {
      setError("Unable to get address details");
    } finally {
      setIsLoading(false);
    }
  };

  // Get current location
  const handleGetCurrentLocation = async () => {
    if (!navigator.geolocation || !geocoderRef.current) {
      setError("Geolocation is not supported");
      return;
    }

    setIsGettingLocation(true);
    setError(null);

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0,
        });
      });

      const { latitude, longitude } = position.coords;

      const result = await new Promise<google.maps.GeocoderResult[]>((resolve, reject) => {
        geocoderRef.current!.geocode(
          { location: { lat: latitude, lng: longitude } },
          (results, status) => {
            if (status === google.maps.GeocoderStatus.OK && results && results.length > 0) {
              resolve(results);
            } else {
              reject(new Error("Failed to geocode location"));
            }
          }
        );
      });

      // Find the most specific address result
      const addressResult = result.find(
        (r) =>
          r.types.includes("street_address") ||
          r.types.includes("premise") ||
          r.types.includes("subpremise")
      ) || result[0];

      const parsed = parseAddressComponents(addressResult);
      setInputValue(parsed.formattedAddress);
      onAddressSelect(parsed);
    } catch (err: any) {
      if (err.code === 1) {
        setError("Please enable location access");
      } else {
        setError("Unable to get your location");
      }
    } finally {
      setIsGettingLocation(false);
    }
  };

  // Clear input
  const handleClear = () => {
    setInputValue("");
    setPredictions([]);
    setIsOpen(false);
    setError(null);
    inputRef.current?.focus();
  };

  // Check if Google Maps is loaded
  const isGoogleMapsLoaded = typeof google !== "undefined" && google.maps && google.maps.places;

  // Filter dummy addresses based on input
  const filteredDummyAddresses = inputValue.length >= 2
    ? DUMMY_ADDRESSES.filter(
        (addr) =>
          addr.street.toLowerCase().includes(inputValue.toLowerCase()) ||
          addr.formattedAddress.toLowerCase().includes(inputValue.toLowerCase())
      )
    : [];

  // Handle dummy address selection
  const handleDummySelect = (address: AddressResult) => {
    setInputValue(address.formattedAddress);
    setIsOpen(false);
    onAddressSelect(address);
  };

  // If Google Maps not loaded, use dummy addresses
  if (!isGoogleMapsLoaded) {
    // Addresses to show - filtered if searching, all if empty
    const addressesToShow = inputValue.length >= 2 ? filteredDummyAddresses : DUMMY_ADDRESSES;

    return (
      <div className={cn("relative", className)}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder={placeholder}
            className="pl-10 pr-10 h-12"
            disabled={disabled}
            autoComplete="off"
          />
          {inputValue && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Addresses Dropdown */}
        {isOpen && addressesToShow.length > 0 && (
          <div
            ref={dropdownRef}
            className="absolute z-50 w-full mt-1 bg-popover border border-border rounded-lg shadow-lg max-h-64 overflow-auto"
          >
            <p className="px-4 py-2 text-xs text-muted-foreground border-b border-border bg-secondary/50">
              {inputValue.length >= 2 ? "Matching addresses" : "Select a delivery address"}
            </p>
            {addressesToShow.map((address) => (
              <button
                key={address.placeId}
                type="button"
                onClick={() => handleDummySelect(address)}
                className="w-full px-4 py-3 text-left hover:bg-accent transition-colors flex items-start gap-3 border-b border-border last:border-b-0"
              >
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <p className="font-medium text-sm truncate">{address.street}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {address.city}, {address.state} {address.zipCode}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => predictions.length > 0 && setIsOpen(true)}
          placeholder={placeholder}
          className="pl-10 pr-10 h-12"
          disabled={disabled}
          autoComplete="off"
        />
        {isLoading ? (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground animate-spin" />
        ) : inputValue ? (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        ) : null}
      </div>

      {/* Current Location Button */}
      {showCurrentLocation && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleGetCurrentLocation}
          disabled={isGettingLocation || disabled}
          className="mt-2 text-primary hover:text-primary/80"
        >
          {isGettingLocation ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Navigation className="w-4 h-4 mr-2" />
          )}
          Use current location
        </Button>
      )}

      {/* Error message */}
      {error && (
        <p className="text-sm text-destructive mt-2">{error}</p>
      )}

      {/* Predictions Dropdown */}
      {isOpen && predictions.length > 0 && (
        <div
          ref={dropdownRef}
          className="absolute z-50 w-full mt-1 bg-popover border border-border rounded-lg shadow-lg max-h-64 overflow-auto"
        >
          {predictions.map((prediction) => (
            <button
              key={prediction.place_id}
              type="button"
              onClick={() => handleSelectPrediction(prediction)}
              className="w-full px-4 py-3 text-left hover:bg-accent transition-colors flex items-start gap-3 border-b border-border last:border-b-0"
            >
              <MapPin className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="font-medium text-sm truncate">
                  {prediction.structured_formatting.main_text}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {prediction.structured_formatting.secondary_text}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
