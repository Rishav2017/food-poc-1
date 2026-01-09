"use client";

import { useMemo } from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

interface OrderMapProps {
  restaurantLocation?: { lat: number; lng: number };
  deliveryLocation?: { lat: number; lng: number };
  driverLocation?: { lat: number; lng: number };
  height?: string;
}

const defaultCenter = { lat: 37.7749, lng: -122.4194 }; // San Francisco default

export function OrderMap({
  restaurantLocation,
  deliveryLocation,
  driverLocation,
  height = "400px",
}: OrderMapProps) {
  const mapOptions = useMemo(
    () => ({
      disableDefaultUI: false,
      clickableIcons: false,
      scrollwheel: true,
      zoomControl: true,
      streetViewControl: false,
      mapTypeControl: false,
    }),
    []
  );

  // Calculate center point based on available locations
  const center = useMemo(() => {
    if (restaurantLocation && deliveryLocation) {
      return {
        lat: (restaurantLocation.lat + deliveryLocation.lat) / 2,
        lng: (restaurantLocation.lng + deliveryLocation.lng) / 2,
      };
    }
    if (restaurantLocation) return restaurantLocation;
    if (deliveryLocation) return deliveryLocation;
    if (driverLocation) return driverLocation;
    return defaultCenter;
  }, [restaurantLocation, deliveryLocation, driverLocation]);

  const googleMapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!googleMapsApiKey) {
    return (
      <div
        className="w-full bg-secondary rounded-lg flex items-center justify-center text-muted-foreground"
        style={{ height }}
      >
        <p>Google Maps API key not configured</p>
      </div>
    );
  }

  return (
    <LoadScript googleMapsApiKey={googleMapsApiKey}>
      <GoogleMap
        mapContainerStyle={{ width: "100%", height }}
        center={center}
        zoom={13}
        options={mapOptions}
      >
        {restaurantLocation && (
          <Marker
            position={restaurantLocation}
            icon={{
              url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
            }}
            label="Restaurant"
          />
        )}
        {deliveryLocation && (
          <Marker
            position={deliveryLocation}
            icon={{
              url: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
            }}
            label="Delivery"
          />
        )}
        {driverLocation && (
          <Marker
            position={driverLocation}
            icon={{
              url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
            }}
            label="Driver"
          />
        )}
      </GoogleMap>
    </LoadScript>
  );
}
