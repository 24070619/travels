

import japan from "../assets/country/japan.png";
import india from "../assets/country/india.png";
import china from "../assets/country/china.png";
import singapore from "../assets/country/singapore.png";
import srilanka from "../assets/country/srilanka.png";

import france from "../assets/country/france.png";
import germany from "../assets/country/germany.png";
import italy from "../assets/country/italy.png";
import spain from "../assets/country/spain.png";
import switzerland from "../assets/country/switzerland.png";
import russia from "../assets/country/russia.png";

import usa from "../assets/country/america.png";
import canada from "../assets/country/canada.png";
import australia from "../assets/country/australia.png";
import dubai from "../assets/country/dubai.png";
import maldives from "../assets/country/maldives.png";
import afghanistan from "../assets/country/afganistan.png";


const commonPolicies = [
  "Valid government ID required",
  "Prices may vary during peak season",
  "Cancellation charges apply as per policy",
  "Travel insurance recommended",
];

const eventsData = [
  {
    id: "1",
    country: "Afghanistan",
    destination: "Kabul Cultural Journey",
    tagline: "History, heritage & mountains",
    price: 45999,
    duration: "5 Days / 4 Nights",
    bestTime: "Apr – Oct",
    imgUrl: afghanistan,
    category: "culture",
    location: { lat: 34.5553, lng: 69.2075, name: "Kabul, Afghanistan" },
    highlights: ["Babur Gardens", "Local bazaars", "Historic mosques"],
    policies: commonPolicies,
  },

  {
    id: "2",
    country: "United States",
    destination: "New York City Explorer",
    tagline: "The city that never sleeps",
    price: 109999,
    duration: "6 Days / 5 Nights",
    bestTime: "Apr – Jun",
    imgUrl: usa,
    category: "city",
    location: { lat: 40.7128, lng: -74.0060, name: "New York, USA" },
    highlights: ["Times Square", "Central Park", "Broadway shows"],
    policies: commonPolicies,
  },

  {
    id: "3",
    country: "Australia",
    destination: "Sydney Coastal Escape",
    tagline: "Beaches & iconic skyline",
    price: 119999,
    duration: "7 Days / 6 Nights",
    bestTime: "Sep – Nov",
    imgUrl: australia,
    category: "nature",
    location: { lat: -33.8688, lng: 151.2093, name: "Sydney, Australia" },
    highlights: ["Opera House", "Bondi Beach", "Harbour cruise"],
    policies: commonPolicies,
  },

  {
    id: "4",
    country: "Canada",
    destination: "Toronto & Niagara Tour",
    tagline: "Urban charm & natural wonders",
    price: 99999,
    duration: "6 Days / 5 Nights",
    bestTime: "May – Sep",
    imgUrl: canada,
    category: "nature",
    location: { lat: 43.6532, lng: -79.3832, name: "Toronto, Canada" },
    highlights: ["Niagara Falls", "CN Tower", "Lake cruises"],
    policies: commonPolicies,
  },

  {
    id: "5",
    country: "China",
    destination: "Beijing Heritage Walk",
    tagline: "Dynasties & Great Walls",
    price: 89999,
    duration: "6 Days / 5 Nights",
    bestTime: "Apr – Oct",
    imgUrl: china,
    category: "culture",
    location: { lat: 39.9042, lng: 116.4074, name: "Beijing, China" },
    highlights: ["Great Wall", "Forbidden City", "Temple of Heaven"],
    policies: commonPolicies,
  },

  {
    id: "6",
    country: "Dubai",
    destination: "Dubai Luxury Experience",
    tagline: "Desert, skyscrapers & gold",
    price: 79999,
    duration: "5 Days / 4 Nights",
    bestTime: "Nov – Mar",
    imgUrl: dubai,
    category: "city",
    location: { lat: 25.2048, lng: 55.2708, name: "Dubai, UAE" },
    highlights: ["Burj Khalifa", "Desert safari", "Luxury shopping"],
    policies: commonPolicies,
  },

  {
    id: "7",
    country: "France",
    destination: "Paris Romantic Getaway",
    tagline: "City of love & lights",
    price: 89999,
    duration: "6 Days / 5 Nights",
    bestTime: "Apr – Jun",
    imgUrl: france,
    category: "romantic",
    location: { lat: 48.8566, lng: 2.3522, name: "Paris, France" },
    highlights: ["Eiffel Tower", "Seine cruise", "Art museums"],
    policies: commonPolicies,
  },

  {
    id: "8",
    country: "Germany",
    destination: "Berlin Culture & History",
    tagline: "Past meets modern Europe",
    price: 85999,
    duration: "6 Days / 5 Nights",
    bestTime: "May – Sep",
    imgUrl: germany,
    category: "culture",
    location: { lat: 52.5200, lng: 13.4050, name: "Berlin, Germany" },
    highlights: ["Berlin Wall", "Museums Island", "Local breweries"],
    policies: commonPolicies,
  },

  {
    id: "9",
    country: "India",
    destination: "Goa Beach Escape",
    tagline: "Sun, sand & nightlife",
    price: 24999,
    duration: "5 Days / 4 Nights",
    bestTime: "Oct – Mar",
    imgUrl: india,
    category: "beach",
    location: { lat: 15.2993, lng: 74.1240, name: "Goa, India" },
    highlights: ["Beach parties", "Water sports", "Resorts"],
    policies: commonPolicies,
  },

  {
    id: "10",
    country: "Italy",
    destination: "Rome Historical Tour",
    tagline: "Walk through ancient history",
    price: 79999,
    duration: "5 Days / 4 Nights",
    bestTime: "Apr – Oct",
    imgUrl: italy,
    category: "culture",
    location: { lat: 41.9028, lng: 12.4964, name: "Rome, Italy" },
    highlights: ["Colosseum", "Vatican City", "Roman cuisine"],
    policies: commonPolicies,
  },

  {
    id: "11",
    country: "Japan",
    destination: "Tokyo City Experience",
    tagline: "Tradition meets technology",
    price: 99999,
    duration: "6 Days / 5 Nights",
    bestTime: "Mar – May",
    imgUrl: japan,
    category: "city",
    location: { lat: 35.6762, lng: 139.6503, name: "Tokyo, Japan" },
    highlights: ["Shibuya Crossing", "Cherry blossoms", "Anime culture"],
    policies: commonPolicies,
  },

  {
    id: "12",
    country: "Maldives",
    destination: "Luxury Maldives Escape",
    tagline: "Overwater villas & lagoons",
    price: 159999,
    duration: "5 Days / 4 Nights",
    bestTime: "Nov – Apr",
    imgUrl: maldives,
    category: "romantic",
    location: { lat: 3.2028, lng: 73.2207, name: "Maldives" },
    highlights: ["Snorkeling", "Private dining", "Spa retreats"],
    policies: commonPolicies,
  },

  {
    id: "13",
    country: "Russia",
    destination: "Moscow Winter Magic",
    tagline: "Imperial history & snow",
    price: 94999,
    duration: "6 Days / 5 Nights",
    bestTime: "Dec – Feb",
    imgUrl: russia,
    category: "culture",
    location: { lat: 55.7558, lng: 37.6173, name: "Moscow, Russia" },
    highlights: ["Red Square", "Kremlin", "Snow landscapes"],
    policies: commonPolicies,
  },

  {
    id: "14",
    country: "Singapore",
    destination: "Singapore City Lights",
    tagline: "Clean, green & futuristic",
    price: 74999,
    duration: "4 Days / 3 Nights",
    bestTime: "Feb – Apr",
    imgUrl: singapore,
    category: "city",
    location: { lat: 1.3521, lng: 103.8198, name: "Singapore" },
    highlights: ["Marina Bay Sands", "Gardens by the Bay", "Street food"],
    policies: commonPolicies,
  },

  {
    id: "15",
    country: "Spain",
    destination: "Barcelona Art & Beaches",
    tagline: "Gaudi, culture & coast",
    price: 82999,
    duration: "6 Days / 5 Nights",
    bestTime: "May – Sep",
    imgUrl: spain,
    category: "culture",
    location: { lat: 41.3851, lng: 2.1734, name: "Barcelona, Spain" },
    highlights: ["Sagrada Familia", "Beach life", "Tapas"],
    policies: commonPolicies,
  },

  {
    id: "16",
    country: "Sri Lanka",
    destination: "Sri Lanka Nature Trail",
    tagline: "Tea gardens & wildlife",
    price: 55999,
    duration: "6 Days / 5 Nights",
    bestTime: "Dec – Mar",
    imgUrl: srilanka,
    category: "nature",
    location: { lat: 7.8731, lng: 80.7718, name: "Sri Lanka" },
    highlights: ["Tea plantations", "Safari parks", "Beaches"],
    policies: commonPolicies,
  },

  {
    id: "17",
    country: "Switzerland",
    destination: "Swiss Alps Adventure",
    tagline: "Snow, peaks & serenity",
    price: 129999,
    duration: "7 Days / 6 Nights",
    bestTime: "Dec – Feb",
    imgUrl: switzerland,
    category: "adventure",
    location: { lat: 46.8182, lng: 8.2275, name: "Swiss Alps, Switzerland" },
    highlights: ["Snowboarding", "Cable cars", "Alpine villages"],
    policies: commonPolicies,
  },
];
  

export const eventsByCategory = {
  beach: eventsData.filter(p => p.category === "beach"),
  romantic: eventsData.filter(p => p.category === "romantic"),
  adventure: eventsData.filter(p => p.category === "adventure"),
  city: eventsData.filter(p => p.category === "city"),
  culture: eventsData.filter(p => p.category === "culture"),
  nature: eventsData.filter(p => p.category === "nature"),
};

export default eventsData;
