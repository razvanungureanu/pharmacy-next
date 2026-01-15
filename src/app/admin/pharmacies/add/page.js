"use client";
import { useState } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function AddPharmacyPage() {
    const [formData, setFormData] = useState({
        name: "",
        address: "",
        contact: "",
        lat: "",
        lng: ""
    });
    const router = useRouter();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await addDoc(collection(db, "pharmacies"), {
                ...formData,
                lat: parseFloat(formData.lat),
                lng: parseFloat(formData.lng)
            });
            toast.success("Pharmacy created successfully");
            router.push("/admin");
        } catch (error) {
            console.error("Error adding document: ", error);
            toast.error("Error adding pharmacy");
        }
    };

    return (
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-bold mb-6">Add New Pharmacy</h1>
            <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 shadow rounded-md">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Name</label>
                    <input type="text" name="name" required onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Address</label>
                    <input type="text" name="address" required onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Contact Info</label>
                    <input type="text" name="contact" required onChange={handleChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Latitude</label>
                        <input type="number" step="any" name="lat" required onChange={handleChange} placeholder="e.g. 51.505" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Longitude</label>
                        <input type="number" step="any" name="lng" required onChange={handleChange} placeholder="e.g. -0.09" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border" />
                    </div>
                </div>
                <p className="text-xs text-gray-500">Get coordinates from Google Maps (Right click {'>'} What&apos;s here)</p>

                <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors">
                    Create Pharmacy
                </button>
            </form>
        </div>
    );
}
