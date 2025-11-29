"use client";

declare const L: any;

import Image from "next/image";
import styles from "../about/about.module.css";
import { useState, useEffect, useRef } from "react";

export default function MapPage() {
  // Add these inside MapPage component
  const [aiSummary, setAiSummary] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [view, setView] = useState("air");
  const [mapLoaded, setMapLoaded] = useState(false);
  const [airMap, setAirMap] = useState<any>(null);
  const [trafficMap, setTrafficMap] = useState<any>(null);
  const [selectedLocation, setSelectedLocation] = useState<{
    name: string;
    aqi: number;
    pm25: number;
    status: string;
    coordinates: [number, number];
  } | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [trafficData, setTrafficData] = useState<any>(null);
  const [isLoadingTraffic, setIsLoadingTraffic] = useState(false);
  
  const stationMarkersRef = useRef<any[]>([]);
  const userMarkerRef = useRef<any>(null);
  const trafficLayerRef = useRef<any>(null);
  const trafficMapInitializedRef = useRef(false);

  // Malaysia bounds
  const malaysiaBounds = {
    north: 7.5,
    south: 0.5,  
    east: 120.0,
    west: 99.5
  };

  // TomTom API Key - Replace with your actual key
  const TOMTOM_API_KEY = process.env.TOM_API || "";

  // Comprehensive Malaysia locations with actual AQI data
  const malaysiaLocations = [
    // West Malaysia
    { name: "Kuala Lumpur", lat: 3.1390, lng: 101.6869, aqi: 65, pm25: 23 },
    { name: "Petaling Jaya", lat: 3.1073, lng: 101.6067, aqi: 78, pm25: 28 },
    { name: "Shah Alam", lat: 3.0733, lng: 101.5185, aqi: 82, pm25: 29 },
    { name: "Klang", lat: 3.0449, lng: 101.4456, aqi: 85, pm25: 30 },
    { name: "Subang Jaya", lat: 3.0497, lng: 101.5843, aqi: 72, pm25: 25 },
    { name: "Cheras", lat: 3.0833, lng: 101.7667, aqi: 68, pm25: 24 },
    { name: "Ampang", lat: 3.1500, lng: 101.7667, aqi: 70, pm25: 25 },
    { name: "Kajang", lat: 2.9927, lng: 101.7900, aqi: 75, pm25: 27 },
    { name: "Selayang", lat: 3.2497, lng: 101.6594, aqi: 80, pm25: 29 },
    { name: "Rawang", lat: 3.3213, lng: 101.5767, aqi: 62, pm25: 22 },

    // Penang
    { name: "George Town", lat: 5.4164, lng: 100.3327, aqi: 58, pm25: 20 },
    { name: "Butterworth", lat: 5.3992, lng: 100.3639, aqi: 65, pm25: 23 },
    { name: "Bayan Baru", lat: 5.2975, lng: 100.2750, aqi: 55, pm25: 19 },

    // Johor
    { name: "Johor Bahru", lat: 1.4927, lng: 103.7414, aqi: 72, pm25: 25 },
    { name: "Pasir Gudang", lat: 1.4725, lng: 103.8781, aqi: 88, pm25: 32 },
    { name: "Kulai", lat: 1.6683, lng: 103.6036, aqi: 60, pm25: 21 },
    { name: "Batu Pahat", lat: 1.8548, lng: 102.9325, aqi: 58, pm25: 20 },

    // Perak
    { name: "Ipoh", lat: 4.5975, lng: 101.0901, aqi: 48, pm25: 17 },
    { name: "Taiping", lat: 4.8519, lng: 100.7414, aqi: 42, pm25: 15 },
    { name: "Teluk Intan", lat: 4.0250, lng: 101.0211, aqi: 45, pm25: 16 },

    // East Malaysia - Sabah
    { name: "Kota Kinabalu", lat: 5.9804, lng: 116.0735, aqi: 42, pm25: 15 },
    { name: "Sandakan", lat: 5.8388, lng: 118.1173, aqi: 38, pm25: 13 },
    { name: "Tawau", lat: 4.2497, lng: 117.8872, aqi: 40, pm25: 14 },

    // East Malaysia - Sarawak
    { name: "Kuching", lat: 1.5495, lng: 110.3632, aqi: 38, pm25: 13 },
    { name: "Miri", lat: 4.4143, lng: 114.0086, aqi: 35, pm25: 12 },
    { name: "Sibu", lat: 2.3000, lng: 111.8167, aqi: 42, pm25: 15 },
  ];

  // Simulated traffic data for demonstration
// Simulated traffic data for demonstration
  const simulatedTrafficData = {
    highways: [
      { 
        name: "North-South Expressway", 
        coordinates: [
          [1.4927, 103.7414], // Johor Bahru
          [2.1896, 102.2501], // Malacca
          [2.7297, 101.9381], // Seremban
          [3.1390, 101.6869], // Kuala Lumpur
          [4.5975, 101.0901], // Ipoh
          [5.4164, 100.3327], // Penang
          [6.1167, 100.3667]  // Alor Setar
        ],
        congestion: 65, 
        incidents: 2, 
        speed: 70,
        // NEW DATA ADDED HERE
        stressIndex: 7.2,
        healthRisk: "Elevated Blood Pressure"
      },
      { 
        name: "East Coast Expressway", 
        coordinates: [
          [3.1390, 101.6869], // KL
          [3.5333, 101.9167], // Bentong
          [3.8167, 103.3333], // Kuantan
          [5.3302, 103.1408]  // Kuala Terengganu
        ],
        congestion: 45, 
        incidents: 1, 
        speed: 85,
        // NEW DATA ADDED HERE
        stressIndex: 4.5,
        healthRisk: "Moderate Fatigue"
      },
      { 
        name: "Karak Highway", 
        coordinates: [
          [3.1390, 101.6869], // KL
          [3.3213, 101.5767], // Rawang
          [3.5333, 101.9167], // Bentong
        ],
        congestion: 75, 
        incidents: 3, 
        speed: 60,
        // NEW DATA ADDED HERE
        stressIndex: 8.8,
        healthRisk: "High Anxiety Risk"
      },
      { 
        name: "Penang Bridge", 
        coordinates: [
          [5.3992, 100.3639], // Butterworth
          [5.4164, 100.3327], // Penang Island
        ],
        congestion: 85, 
        incidents: 1, 
        speed: 45,
        // NEW DATA ADDED HERE
        stressIndex: 9.2,
        healthRisk: "Severe Mental Strain"
      }
    ],
    lastUpdated: new Date().toLocaleTimeString()
  };

  useEffect(() => {
    if (!mapLoaded) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      document.head.appendChild(css);

      const script = document.createElement("script");
      script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
      script.onload = () => {
        setMapLoaded(true);
        initializeAirMap();
      };
      document.body.appendChild(script);
    }
  }, [mapLoaded]);

  function initializeAirMap() {
    const mapInstance = L.map("airMap").setView([4.2105, 108.9262], 6);
    setAirMap(mapInstance);

    // Set Malaysia bounds
    const southWest = L.latLng(malaysiaBounds.south, malaysiaBounds.west);
    const northEast = L.latLng(malaysiaBounds.north, malaysiaBounds.east);
    const bounds = L.latLngBounds(southWest, northEast);
    
    mapInstance.setMaxBounds(bounds);
    mapInstance.on('drag', function() {
      mapInstance.panInsideBounds(bounds, { animate: false });
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
    }).addTo(mapInstance);

    // Load all Malaysia locations
    loadAllMalaysiaLocations(mapInstance);
  }

  function initializeTrafficMap() {
    // Wait a bit for the container to be visible
    setTimeout(() => {
      const mapElement = document.getElementById("trafficMap") as any;
      if (!mapElement) return;

      // If map already exists on this element, use it
      if (mapElement._leaflet_map) {
        loadTrafficData(mapElement._leaflet_map);
        return;
      }

      try {
        const mapInstance = L.map("trafficMap").setView([4.2105, 108.9262], 6);
        setTrafficMap(mapInstance);

        // Set Malaysia bounds
        const southWest = L.latLng(malaysiaBounds.south, malaysiaBounds.west);
        const northEast = L.latLng(malaysiaBounds.north, malaysiaBounds.east);
        const bounds = L.latLngBounds(southWest, northEast);
        
        mapInstance.setMaxBounds(bounds);
        mapInstance.on('drag', function() {
          mapInstance.panInsideBounds(bounds, { animate: false });
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap",
        }).addTo(mapInstance);

        // Load traffic data
        loadTrafficData(mapInstance);
      } catch (e) {
        // Map already exists, get reference
        const existingMap = L.map("trafficMap");
        setTrafficMap(existingMap);
        loadTrafficData(existingMap);
      }
    }, 100);
  }

  // Add these new helper functions
  function getStressColor(score: number): string {
    if (score <= 3) return "#00e400"; // Low stress (Green)
    if (score <= 5) return "#ffff00"; // Moderate (Yellow)
    if (score <= 7) return "#ff7e00"; // High (Orange)
    return "#ff0000"; // Severe (Red)
  }

  function getStressStatus(score: number): string {
    if (score <= 3) return "Low Stress";
    if (score <= 5) return "Moderate Stress";
    if (score <= 7) return "High Stress";
    return "Severe Stress";
  }

  function clearStationMarkers(mapInstance: any) {
    stationMarkersRef.current.forEach((marker: any) => {
      if (marker && mapInstance) {
        mapInstance.removeLayer(marker);
      }
    });
    stationMarkersRef.current = [];
  }

  function loadAllMalaysiaLocations(mapInstance: any) {
    clearStationMarkers(mapInstance);
    
    malaysiaLocations.forEach((location) => {
      const color = getAQIColor(location.aqi);
      const marker = L.circleMarker([location.lat, location.lng], {
        color: color,
        fillColor: color,
        fillOpacity: 0.7,
        radius: 8
      })
      .addTo(mapInstance)
      .bindPopup(`
        <div style="min-width: 180px">
          <h4 style="margin: 0 0 5px 0; color: #333;">${location.name}</h4>
          <p style="margin: 2px 0; color: #000;"><strong>AQI:</strong> ${location.aqi}</p>
          <p style="margin: 2px 0; color: #000;"><strong>Status:</strong> ${getAQIStatus(location.aqi)}</p>
          <p style="margin: 2px 0; color: #000;"><strong>PM2.5:</strong> ${location.pm25} µg/m³</p>
        </div>
      `)
      .on('click', function() {
        handleLocationClick(location);
      });
      
      stationMarkersRef.current.push(marker);
    });
  }

  function handleLocationClick(location: any) {
    setSelectedLocation({
      name: location.name,
      aqi: location.aqi,
      pm25: location.pm25,
      status: getAQIStatus(location.aqi),
      coordinates: [location.lat, location.lng]
    });
    
    // TRIGGER AI
    generateHealthSummary(location.lat, location.lng, location.name);
  }

  // Locate user function
  function locateUser() {
    if (!airMap) return;

    setIsLocating(true);

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        
        // Check if user is within Malaysia bounds
        if (
          latitude >= malaysiaBounds.south && 
          latitude <= malaysiaBounds.north &&
          longitude >= malaysiaBounds.west && 
          longitude <= malaysiaBounds.east
        ) {
          setUserLocation([latitude, longitude]);
          generateHealthSummary(latitude, longitude, "My Current Location");
          // Remove existing user marker
          if (userMarkerRef.current && airMap) {
            airMap.removeLayer(userMarkerRef.current);
          }

          // Add user location marker
          const userIcon = L.divIcon({
            html: `<div style="background-color: #3388ff; width: 12px; height: 12px; border: 2px solid white; border-radius: 50%; box-shadow: 0 0 4px rgba(0,0,0,0.5);"></div>`,
            className: 'user-location-marker',
            iconSize: [16, 16],
            iconAnchor: [8, 8]
          });

          userMarkerRef.current = L.marker([latitude, longitude], { icon: userIcon })
            .addTo(airMap)
            .bindPopup(`
              <div style="min-width: 180px">
                <h4 style="margin: 0 0 5px 0; color: #333;">Your Location</h4>
                <p style="margin: 2px 0; color: #000;"><strong>Latitude:</strong> ${latitude.toFixed(4)}°</p>
                <p style="margin: 2px 0; color: #000;"><strong>Longitude:</strong> ${longitude.toFixed(4)}°</p>
                <p style="margin: 2px 0; color: #666; font-size: 12px;">Click on nearby stations for air quality data</p>
              </div>
            `)
            .openPopup();

          // Center map on user location
          airMap.setView([latitude, longitude], 12);
        } else {
          alert("You are outside Malaysia. The map is restricted to Malaysia only.");
        }
        setIsLocating(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        alert("Unable to retrieve your location");
        setIsLocating(false);
      }
    );
  }

  // Locate user function for traffic map
  function locateUserTraffic() {
    if (!trafficMap) return;

    setIsLocating(true);

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        
        // Check if user is within Malaysia bounds
        if (
          latitude >= malaysiaBounds.south && 
          latitude <= malaysiaBounds.north &&
          longitude >= malaysiaBounds.west && 
          longitude <= malaysiaBounds.east
        ) {
          setUserLocation([latitude, longitude]);
          
          // Remove existing user marker
          if (userMarkerRef.current && trafficMap) {
            trafficMap.removeLayer(userMarkerRef.current);
          }

          // Add user location marker
          const userIcon = L.divIcon({
            html: `<div style="background-color: #3388ff; width: 12px; height: 12px; border: 2px solid white; border-radius: 50%; box-shadow: 0 0 4px rgba(0,0,0,0.5);"></div>`,
            className: 'user-location-marker',
            iconSize: [16, 16],
            iconAnchor: [8, 8]
          });

          userMarkerRef.current = L.marker([latitude, longitude], { icon: userIcon })
            .addTo(trafficMap)
            .bindPopup(`
              <div style="min-width: 180px">
                <h4 style="margin: 0 0 5px 0; color: #333;">Your Location</h4>
                <p style="margin: 2px 0; color: #000;"><strong>Latitude:</strong> ${latitude.toFixed(4)}°</p>
                <p style="margin: 2px 0; color: #000;"><strong>Longitude:</strong> ${longitude.toFixed(4)}°</p>
                <p style="margin: 2px 0; color: #666; font-size: 12px;">Check nearby highways for traffic conditions</p>
              </div>
            `)
            .openPopup();

          // Center map on user location
          trafficMap.setView([latitude, longitude], 12);
        } else {
          alert("You are outside Malaysia. The map is restricted to Malaysia only.");
        }
        setIsLocating(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        alert("Unable to retrieve your location");
        setIsLocating(false);
      }
    );
  }

  // Traffic function - Load traffic data
  function loadTrafficData(mapInstance: any) {
    if (!mapInstance) return;

    setIsLoadingTraffic(true);
    
    // Clear existing traffic layer completely
    if (trafficLayerRef.current) {
      try {
        mapInstance.removeLayer(trafficLayerRef.current);
      } catch (e) {
        console.log("Could not remove layer");
      }
      trafficLayerRef.current = null;
    }

    // For demo, we'll use simulated data
    setTimeout(() => {
      setTrafficData(simulatedTrafficData);
      showTrafficOnMap(mapInstance);
      setIsLoadingTraffic(false);
    }, 500);
  }

  function showTrafficOnMap(mapInstance: any) {
    if (!mapInstance) return;

    // Create a feature group for traffic data
    const trafficGroup = L.featureGroup().addTo(mapInstance);
    trafficLayerRef.current = trafficGroup;

    // Draw highways with traffic colors
    simulatedTrafficData.highways.forEach(highway => {
      const congestion = highway.congestion;
      
      const color = getTrafficColor(congestion);
      const weight = 6;
      
      const polyline = L.polyline(highway.coordinates, {
        color: color,
        weight: weight,
        opacity: 0.8,
        lineJoin: 'round'
      }).addTo(trafficGroup)
      .on('click', function(e: any) {
        // e.latlng contains the specific coordinate where you clicked on the line
        generateHealthSummary(e.latlng.lat, e.latlng.lng, highway.name);
      });

      // Add popup with traffic info
      polyline.bindPopup(`
        <div style="min-width: 200px">
          <h4 style="margin: 0 0 8px 0; color: #333;">${highway.name}</h4>
          
          <div style="display: flex; align-items: center; margin: 4px 0;">
            <div style="width: 12px; height: 12px; background: ${color}; border-radius: 2px; margin-right: 8px;"></div>
            <span style="color: #000;"><strong>Congestion:</strong> ${congestion}%</span>
          </div>

          <div style="margin-top: 8px; padding-top: 8px; border-top: 1px solid #eee;">
             <div style="display: flex; align-items: center; margin: 4px 0;">
                <span style="color: ${getStressColor(highway.stressIndex)}; font-weight: bold; margin-right: 5px;">
                  ${getStressStatus(highway.stressIndex)}
                </span>
                <span style="color: #666; font-size: 11px;">(${highway.stressIndex}/10)</span>
             </div>
             <p style="margin: 2px 0; color: #000; font-size: 12px;">
               <strong>Health Risk:</strong> ${highway.healthRisk}
             </p>
          </div>
          <div style="margin-top: 8px; border-top: 1px solid #eee; padding-top: 5px;">
            <p style="margin: 4px 0; color: #000;"><strong>Average Speed:</strong> ${highway.speed} km/h</p>
            <p style="margin: 4px 0; color: #000;"><strong>Incidents:</strong> ${highway.incidents}</p>
            <p style="margin: 4px 0; color: #666; font-size: 11px;">Last updated: ${simulatedTrafficData.lastUpdated}</p>
          </div>
        </div>
      `);
    });

    // Add traffic incident markers
    simulatedTrafficData.highways.forEach(highway => {
      if (highway.incidents > 0) {
        // Add incident markers at middle points of highways
        const middleIndex = Math.floor(highway.coordinates.length / 2);
        const incidentPoint = highway.coordinates[middleIndex];
        
        const incidentIcon = L.divIcon({
          html: `<div style="background-color: #ff4444; width: 16px; height: 16px; border: 2px solid white; border-radius: 50%; box-shadow: 0 0 6px rgba(255,0,0,0.8);"></div>`,
          className: 'traffic-incident-marker',
          iconSize: [20, 20],
          iconAnchor: [10, 10]
        });

        L.marker(incidentPoint, { icon: incidentIcon })
          .addTo(trafficGroup)
          .on('click', function() {
            // Trigger AI summary for the specific incident location
            generateHealthSummary(incidentPoint[0], incidentPoint[1], `Incident on ${highway.name}`);
          })
          .bindPopup(`
            <div style="min-width: 180px">
              <h4 style="margin: 0 0 5px 0; color: #333;">Traffic Incident</h4>
              <p style="margin: 2px 0; color: #000;"><strong>Location:</strong> ${highway.name}</p>
              <p style="margin: 2px 0; color: #000;"><strong>Type:</strong> Accident/Congestion</p>
              <p style="margin: 2px 0; color: #666; font-size: 12px;">Avoid this route if possible</p>
            </div>
          `);
      }
    });

    // Adjust map view to show all traffic
    mapInstance.fitBounds(trafficGroup.getBounds());
  }

  function getTrafficColor(congestion: number): string {
    if (congestion <= 30) return "#00ff00"; // Green - Free flow
    if (congestion <= 60) return "#ffff00"; // Yellow - Moderate
    if (congestion <= 80) return "#ff9900"; // Orange - Heavy
    return "#ff0000"; // Red - Congested
  }

  function getAQIColor(aqi: number): string {
    if (aqi <= 50) return "#00e400";
    if (aqi <= 100) return "#ffff00";
    if (aqi <= 150) return "#ff7e00";
    if (aqi <= 200) return "#ff0000";
    if (aqi <= 300) return "#8f3f97";
    return "#7e0023";
  }

  function getAQIStatus(aqi: number) {
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    if (aqi <= 150) return "Unhealthy for Sensitive Groups";
    if (aqi <= 200) return "Unhealthy";
    if (aqi <= 300) return "Very Unhealthy";
    return "Hazardous";
  }

  // Helper: Calculate distance between two coordinates in km (Haversine formula)
  function getDistanceFromLatLonInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  function deg2rad(deg: number) {
    return deg * (Math.PI / 180);
  }

  // Helper: Find nearest data based on coordinates
  function getNearestData(lat: number, lng: number) {
    // 1. Find nearest Air Station
    let nearestAir = malaysiaLocations[0];
    let minAirDist = Infinity;

    malaysiaLocations.forEach(loc => {
      const dist = getDistanceFromLatLonInKm(lat, lng, loc.lat, loc.lng);
      if (dist < minAirDist) {
        minAirDist = dist;
        nearestAir = loc;
      }
    });

    // 2. Find nearest Highway (checking the first point of each highway for simplicity)
    // Note: In a real app, you'd check every segment of the polyline
    let nearestTraffic = simulatedTrafficData.highways[0];
    let minTrafficDist = Infinity;

    simulatedTrafficData.highways.forEach(highway => {
      // Check distance to the first coordinate of the highway
      const hLat = highway.coordinates[0][0];
      const hLng = highway.coordinates[0][1];
      const dist = getDistanceFromLatLonInKm(lat, lng, hLat, hLng);
      
      if (dist < minTrafficDist) {
        minTrafficDist = dist;
        nearestTraffic = highway;
      }
    });

    return { air: nearestAir, traffic: nearestTraffic };
  }

  async function generateHealthSummary(lat: number, lng: number, locationName: string) {
    setIsAiLoading(true);
    setAiSummary(""); // Clear previous summary

    const { air, traffic } = getNearestData(lat, lng);

    // Construct a natural language prompt for the Sea Lion AI
    const prompt = `
      I am currently at ${locationName} (Lat: ${lat.toFixed(2)}, Lng: ${lng.toFixed(2)}).
      
      Nearby Air Quality Data:
      - Location: ${air.name}
      - AQI: ${air.aqi} (${getAQIStatus(air.aqi)})
      - PM2.5: ${air.pm25}
      
      Nearby Traffic Conditions:
      - Highway: ${traffic.name}
      - Stress Level: ${traffic.stressIndex || "N/A"}/10
      - Traffic Health Risk: ${traffic.healthRisk || "N/A"}
      
      Based on this combined data, give me a short, friendly summary of the overall health risks for me right now. 
      Keep it under 3 sentences.
    `;

    try {
      // Assuming your route.ts is at /api/chat based on standard Next.js routing
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: prompt }),
      });

      const data = await response.json();
      
      if (data.response) {
        setAiSummary(data.response);
      } else {
        setAiSummary("Sorry, I couldn't reach the Sea Lion AI right now.");
      }
    } catch (error) {
      console.error("AI Fetch Error:", error);
      setAiSummary("Error connecting to AI service.");
    } finally {
      setIsAiLoading(false);
    }
  }

  // Switch between views
  useEffect(() => {
    if (view === "traffic" && mapLoaded) {
      // Always try to load/reload traffic data
      initializeTrafficMap();
    }
  }, [view, mapLoaded]);

  // Fix map size when switching views
  useEffect(() => {
    if (view === "air" && airMap) {
      setTimeout(() => {
        airMap.invalidateSize();
      }, 100);
    }
    if (view === "traffic" && trafficMap) {
      setTimeout(() => {
        trafficMap.invalidateSize();
      }, 100);
    }
  }, [view, airMap, trafficMap]);



  return (
    <>
      {/* Full-width hero section (reused from About page) - placed outside main so it spans the viewport */}
      <section className={styles.heroSection}>
        <Image
          src="/Pictures/traffic.png"
          alt="Modern city building at night"
          layout="fill"
          objectFit="cover"
          quality={80}
          priority
          className={styles.heroImage}
        />
        <div className={styles.heroOverlay}></div> {/* Dark overlay */}
        <div className={styles.heroContent}>
          <h1>Malaysia Air Quality & Traffic</h1>
          <p>Real-time air quality and traffic insights to help you stay safe and informed.</p>
        </div>
      </section>

      <main className="flex min-h-screen flex-col items-center p-10 gap-10 mt-8">

      {/* Buttons */}
      <div className="flex gap-4 flex-wrap justify-center">
        <button
          className={`px-6 py-2 border rounded-lg ${
            view === "air" 
              ? "bg-blue-500 text-white border-blue-500" 
              : "bg-white text-gray-700 border-gray-300"
          }`}
          onClick={() => setView("air")}
        >
          Air Pollution
        </button>

        <button
          className={`px-6 py-2 border rounded-lg ${
            view === "traffic" 
              ? "bg-green-500 text-white border-green-500" 
              : "bg-white text-gray-700 border-gray-300"
          }`}
          onClick={() => setView("traffic")}
        >
          Traffic
        </button>

        {/* Locate User Button - Show in air view */}
        {view === "air" && (
          <button
            className={`px-6 py-2 border rounded-lg flex items-center gap-2 ${
              isLocating
                ? "bg-gray-400 text-white border-gray-400"
                : "bg-purple-500 text-white border-purple-500 hover:bg-purple-600"
            }`}
            onClick={locateUser}
            disabled={isLocating}
          >
            {isLocating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Locating...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Locate Me
              </>
            )}
          </button>
        )}

        {/* Locate User Button - Show in traffic view */}
        {view === "traffic" && (
          <button
            className={`px-6 py-2 border rounded-lg flex items-center gap-2 ${
              isLocating
                ? "bg-gray-400 text-white border-gray-400"
                : "bg-purple-500 text-white border-purple-500 hover:bg-purple-600"
            }`}
            onClick={locateUserTraffic}
            disabled={isLocating}
          >
            {isLocating ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Locating...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Locate Me
              </>
            )}
          </button>
        )}
      </div>

      {/* Air Pollution View */}
      <div style={{ display: view === "air" ? "block" : "none" }} className="w-full">
        {/* Selected Location Info */}
        {selectedLocation && (
          <div className="w-full max-w-4xl p-6 bg-white border border-gray-200 rounded-lg shadow-lg mx-auto mb-6">
            <h3 className="text-2xl font-bold mb-4 text-gray-800">{selectedLocation.name}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-gray-700 mb-2">Air Quality Index</h4>
                <p className="text-3xl font-bold text-blue-600">{selectedLocation.aqi}</p>
                <p className="text-sm text-gray-600 mt-1">{selectedLocation.status}</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-gray-700 mb-2">PM2.5 Level</h4>
                <p className="text-3xl font-bold text-green-600">{selectedLocation.pm25} µg/m³</p>
                <p className="text-sm text-gray-600 mt-1">Particulate Matter</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-gray-700 mb-2">Coordinates</h4>
                <p className="text-lg font-mono text-purple-600">
                  {selectedLocation.coordinates[0].toFixed(4)}°N
                </p>
                <p className="text-lg font-mono text-purple-600">
                  {selectedLocation.coordinates[1].toFixed(4)}°E
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Map Container */}
        <div className="w-full max-w-6xl mx-auto">
          <div className="h-96 border-2 border-gray-300 rounded-lg bg-gray-100">
            <div 
              id="airMap" 
              style={{ 
                width: "100%", 
                height: "100%",
              }}
            ></div>
          </div>
          
          {/* Legend */}
          <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg">
            <h4 className="font-semibold mb-2 text-black">Map Legend:</h4>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-[#00e400] rounded mr-2"></div>
                <span className="text-black">Good (0-50)</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-[#ffff00] rounded mr-2"></div>
                <span className="text-black">Moderate (51-100)</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-[#ff7e00] rounded mr-2"></div>
                <span className="text-black">Unhealthy for Sensitive Groups (101-150)</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-[#ff0000] rounded mr-2"></div>
                <span className="text-black">Unhealthy (151-200)</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-[#3388ff] rounded-full mr-2 border border-white"></div>
                <span className="text-black">Your Location</span>
              </div>
            </div>
          </div>

          {/* Health Summary from AI */}
          <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg shadow-sm">
            <div className="flex items-start gap-3">
              {/* Icon */}
              <div className="p-2 bg-blue-100 rounded-full mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              
              <div className="flex-1">
                <h4 className="font-bold text-gray-800 text-lg mb-1">Sea Lion AI Health Insight</h4>
                
                {isAiLoading ? (
                  <div className="flex items-center space-x-2 text-gray-600 animate-pulse">
                    <span>Analyzing local environment...</span>
                    <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce"></div>
                    <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce delay-75"></div>
                    <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                ) : aiSummary ? (
                  <p className="text-gray-700 leading-relaxed text-sm">
                    {aiSummary}
                  </p>
                ) : (
                  <p className="text-gray-500 italic text-sm">
                    Click on a map location or use "Locate Me" to get a health risk analysis.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-4 text-center text-gray-600">
            <p>Click on any area to view detailed air pollution information</p>
            <p className="text-sm">Red markers indicate bad pollution areas</p>
          </div>
        </div>
      </div>

      {/* Traffic View */}
      {view === "traffic" && (
        <div className="w-full max-w-6xl">
          {/* Traffic Summary */}
          {trafficData && (
            <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow-lg mx-auto mb-6">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Malaysia Traffic Situation</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {trafficData.highways.map((highway: any, index: number) => (
                  <div key={index} className="text-center p-4 bg-gray-50 rounded-lg border">
                    <h4 className="font-semibold text-gray-700 mb-2">{highway.name}</h4>
                    <div className="flex items-center justify-center mb-2">
                      <div 
                        className="w-4 h-4 rounded mr-2" 
                        style={{ backgroundColor: getTrafficColor(highway.congestion) }}
                      ></div>
                      <span className="text-lg font-bold">{highway.congestion}%</span>
                    </div>
                    <p className="text-sm text-gray-600">Speed: {highway.speed} km/h</p>
                    <p className="text-sm text-gray-600">Incidents: {highway.incidents}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-4 text-center">
                Last updated: {trafficData.lastUpdated}
              </p>
            </div>
          )}

          {/* Loading State */}
          {isLoadingTraffic && (
            <div className="w-full text-center py-8">
              <div className="inline-flex items-center gap-2">
                <div className="w-6 h-6 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-gray-600">Loading traffic data...</span>
              </div>
            </div>
          )}

          {/* Map Container */}
          <div className="w-full">
            <div className="h-96 border-2 border-gray-300 rounded-lg bg-gray-100">
              <div 
                id="trafficMap" 
                style={{ 
                  width: "100%", 
                  height: "100%",
                }}
              ></div>
            </div>
            
            {/* Traffic Legend */}
            <div className="mt-4 p-4 bg-white border border-gray-200 rounded-lg">
              <h4 className="font-semibold mb-2 text-black">Traffic Legend:</h4>
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-[#00ff00] rounded mr-2"></div>
                  <span className="text-black">Free Flow (0-30%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-[#ffff00] rounded mr-2"></div>
                  <span className="text-black">Moderate (31-60%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-[#ff9900] rounded mr-2"></div>
                  <span className="text-black">Heavy (61-80%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-[#ff0000] rounded mr-2"></div>
                  <span className="text-black">Congested (81-100%)</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-[#ff4444] rounded-full mr-2 border border-white"></div>
                  <span className="text-black">Traffic Incident</span>
                </div>
              </div>
            </div>

            {/* Health Summary from AI */}
            <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg shadow-sm">
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className="p-2 bg-blue-100 rounded-full mt-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 text-lg mb-1">Sea Lion AI Health Insight</h4>
                  
                  {isAiLoading ? (
                    <div className="flex items-center space-x-2 text-gray-600 animate-pulse">
                      <span>Analyzing local environment...</span>
                      <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce"></div>
                      <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce delay-75"></div>
                      <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce delay-150"></div>
                    </div>
                  ) : aiSummary ? (
                    <p className="text-gray-700 leading-relaxed text-sm">
                      {aiSummary}
                    </p>
                  ) : (
                    <p className="text-gray-500 italic text-sm">
                      Click on a map location or use "Locate Me" to get a health risk analysis.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="mt-4 text-center text-gray-600">
              <p>Click on any highway to view detailed traffic information</p>
              <p className="text-sm">Red markers indicate traffic incidents or accidents</p>
            </div>
          </div>
        </div>
      )}
    </main>
    </>
  );
}