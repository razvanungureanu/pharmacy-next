"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import Hero from "@/components/Hero";
import SearchComponent from "@/components/SearchComponent";
import SearchResults from "@/components/SearchResults";
import ServicesSection from "@/components/ServicesSection";

// Dynamically import Map to avoid SSR issues with Leaflet window object
const MapWithNoSSR = dynamic(() => import("@/components/Map"), {
  ssr: false,
  loading: () => <div className="h-[600px] w-full bg-gray-50 flex items-center justify-center text-gray-400">Loading Interactive Map...</div>
});

async function getAllData() {
  // Fetch Pharmacies
  const pharmaciesSnap = await getDocs(collection(db, "pharmacies"));
  const pharmacies = pharmaciesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

  // Fetch Products (For a larger app this would be optimized, but works for prototype)
  const productsSnap = await getDocs(collection(db, "products"));
  const products = productsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

  return { pharmacies, products };
}

export default function Home() {
  const { user } = useAuth();
  const [data, setData] = useState({ pharmacies: [], products: [] });
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const result = await getAllData();
      setData(result);
    };
    fetchData();
  }, []);

  const handleSearch = ({ productQuery, locationQuery, filters }) => {
    if (!productQuery && !locationQuery) {
      setSearchResults(null);
      return;
    }

    setIsSearching(true);

    // Normalize queries
    const pQuery = productQuery.toLowerCase().trim();
    const lQuery = locationQuery.toLowerCase().trim();

    // 1. Filter Pharmacies by Location
    const matchingPharmacies = data.pharmacies.filter(ph => {
      if (!lQuery) return true;
      return ph.address.toLowerCase().includes(lQuery) || ph.name.toLowerCase().includes(lQuery);
    });

    const pharmacyIds = new Set(matchingPharmacies.map(ph => ph.id));

    // 2. Filter Products by Name AND Pharmacy Location AND Category
    const matchingProducts = data.products.filter(prod => {
      // Matches product name
      const nameMatch = prod.name.toLowerCase().includes(pQuery);
      // Matches pharmacy location
      const locationMatch = pharmacyIds.has(prod.pharmacyId);
      // Matches category filter
      const isPrescription = prod.category === 'Prescription';
      const categoryMatch = (isPrescription && filters.prescription) || (!isPrescription && filters.otc);

      return nameMatch && locationMatch && categoryMatch;
    });

    // 3. Group Results by Pharmacy
    const groupedResults = matchingPharmacies.map(ph => {
      const productsForPh = matchingProducts.filter(p => p.pharmacyId === ph.id);
      if (productsForPh.length === 0) return null;
      return { ...ph, products: productsForPh };
    }).filter(Boolean); // Remove nulls

    setSearchResults(groupedResults);
    setIsSearching(false);
  };

  return (
    <div className="space-y-0 pb-20">
      {/* Hero Section */}
      <Hero />

      {/* Search Component (Floating overlapping Hero) */}
      <SearchComponent onSearch={handleSearch} />

      {/* Search Results Area */}
      {searchResults && <SearchResults results={searchResults} loading={isSearching} />}

      <ServicesSection />

      {/* Map Section */}
      <div id="pharmacy-map" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">Explore Nearby Pharmacies</h2>
            <p className="text-gray-500 mt-1">Select a location to view available products.</p>
          </div>
        </div>
        <div className="h-[600px] rounded-2xl overflow-hidden shadow-lg border border-gray-200">
          <MapWithNoSSR pharmacies={data.pharmacies} />
        </div>
      </div>
    </div>
  );
}
