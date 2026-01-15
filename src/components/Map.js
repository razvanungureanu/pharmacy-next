"use client";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import Link from "next/link";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

// Fix for Leaflet marker icons in Next.js/Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export default function MapComponent() {
    const [pharmacies, setPharmacies] = useState([]);

    useEffect(() => {
        const fetchPharmacies = async () => {
            const querySnapshot = await getDocs(collection(db, "pharmacies"));
            const list = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setPharmacies(list);
        };
        fetchPharmacies();
    }, []);

    return (
        <div className="h-[600px] w-full rounded-lg overflow-hidden shadow-lg border border-gray-200">
            <MapContainer center={[51.505, -0.09]} zoom={13} scrollWheelZoom={true} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {pharmacies.map((pharmacy) => (
                    pharmacy.lat && pharmacy.lng ? (
                        <Marker key={pharmacy.id} position={[pharmacy.lat, pharmacy.lng]}>
                            <Popup>
                                <div className="p-2 min-w-[200px]">
                                    <h3 className="font-bold text-lg text-gray-900">{pharmacy.name}</h3>
                                    <p className="text-sm text-gray-600 mb-3">{pharmacy.address}</p>
                                    <Link
                                        href={`/pharmacy/${pharmacy.id}`}
                                        className="block w-full text-center bg-teal-600 !text-white !no-underline font-bold text-sm py-2 px-3 rounded-md hover:bg-teal-700 transition-colors shadow-sm"
                                    >
                                        View Products & Order
                                    </Link>
                                </div>
                            </Popup>
                        </Marker>
                    ) : null
                ))}
            </MapContainer>
        </div>
    );
}
