import { useState, useEffect } from "react";

export interface StreamingService {
  id: string;
  name: string;
  logo: string;
  description: string;
  url: string;
  category: string;
}

export interface PricingPlan {
  id: string;
  services: number;
  price: number;
  popular?: boolean;
}

// Mock data - will be replaced with actual CSV fetch
const mockServices: StreamingService[] = [
  { id: "1", name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg", description: "Series, películas y documentales", url: "https://netflix.com", category: "Video" },
  { id: "2", name: "Spotify", logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg", description: "Música y podcasts", url: "https://spotify.com", category: "Música" },
  { id: "3", name: "Disney+", logo: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Disney%2B_logo.svg", description: "Disney, Marvel, Star Wars", url: "https://disneyplus.com", category: "Video" },
  { id: "4", name: "HBO Max", logo: "https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg", description: "Series premium y estrenos", url: "https://hbomax.com", category: "Video" },
  { id: "5", name: "Amazon Prime", logo: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Amazon_Prime_Logo.svg", description: "Video, música y envíos", url: "https://primevideo.com", category: "Video" },
  { id: "6", name: "Apple TV+", logo: "https://upload.wikimedia.org/wikipedia/commons/a/ad/AppleTV%2B.svg", description: "Contenido original Apple", url: "https://tv.apple.com", category: "Video" },
  { id: "7", name: "YouTube Premium", logo: "https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg", description: "Videos sin anuncios", url: "https://youtube.com/premium", category: "Video" },
  { id: "8", name: "Deezer", logo: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Deezer_Logo.svg", description: "Streaming de música", url: "https://deezer.com", category: "Música" },
  { id: "9", name: "Crunchyroll", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Crunchyroll_Logo.png", description: "Anime y manga", url: "https://crunchyroll.com", category: "Anime" },
  { id: "10", name: "Paramount+", logo: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Paramount%2B_logo.svg", description: "CBS y Paramount", url: "https://paramountplus.com", category: "Video" },
];

const mockPricing: PricingPlan[] = [
  { id: "plan-3", services: 3, price: 9.99 },
  { id: "plan-4", services: 4, price: 12.99 },
  { id: "plan-5", services: 5, price: 15.99, popular: true },
  { id: "plan-6", services: 6, price: 18.99 },
  { id: "plan-7", services: 7, price: 21.99 },
  { id: "plan-8", services: 8, price: 24.99 },
  { id: "plan-9", services: 9, price: 27.99 },
  { id: "plan-10", services: 10, price: 29.99 },
];

interface UseGoogleSheetsOptions {
  servicesUrl?: string;
  pricingUrl?: string;
}

export function useGoogleSheets(options?: UseGoogleSheetsOptions) {
  const [services, setServices] = useState<StreamingService[]>([]);
  const [pricing, setPricing] = useState<PricingPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        
        // If URLs are provided, fetch from Google Sheets
        if (options?.servicesUrl) {
          const response = await fetch(options.servicesUrl);
          const csvText = await response.text();
          const parsedServices = parseServicesCSV(csvText);
          setServices(parsedServices);
        } else {
          // Use mock data
          setServices(mockServices);
        }

        if (options?.pricingUrl) {
          const response = await fetch(options.pricingUrl);
          const csvText = await response.text();
          const parsedPricing = parsePricingCSV(csvText);
          setPricing(parsedPricing);
        } else {
          // Use mock data
          setPricing(mockPricing);
        }

        setError(null);
      } catch (err) {
        setError("Error cargando datos");
        console.error("Error fetching Google Sheets data:", err);
        // Fallback to mock data on error
        setServices(mockServices);
        setPricing(mockPricing);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [options?.servicesUrl, options?.pricingUrl]);

  return { services, pricing, loading, error };
}

function parseServicesCSV(csv: string): StreamingService[] {
  const lines = csv.trim().split("\n");
  const headers = lines[0].split(",");
  
  return lines.slice(1).map((line, index) => {
    const values = line.split(",");
    return {
      id: String(index + 1),
      name: values[headers.indexOf("name")] || values[0] || "",
      logo: values[headers.indexOf("logo")] || values[1] || "",
      description: values[headers.indexOf("description")] || values[2] || "",
      url: values[headers.indexOf("url")] || values[3] || "",
      category: values[headers.indexOf("category")] || values[4] || "Video",
    };
  });
}

function parsePricingCSV(csv: string): PricingPlan[] {
  const lines = csv.trim().split("\n");
  const headers = lines[0].split(",");
  
  return lines.slice(1).map((line, index) => {
    const values = line.split(",");
    const services = parseInt(values[headers.indexOf("services")] || values[0]) || 3;
    return {
      id: `plan-${services}`,
      services,
      price: parseFloat(values[headers.indexOf("price")] || values[1]) || 9.99,
      popular: (values[headers.indexOf("popular")] || values[2])?.toLowerCase() === "true",
    };
  });
}