"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, getDocs, doc, deleteDoc, query, where, writeBatch } from "firebase/firestore";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Trash2, MapPin, Phone } from "lucide-react";
import toast from "react-hot-toast";
import Modal from "@/components/Modal";

export default function PharmaciesList() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [pharmacies, setPharmacies] = useState([]);
    const [loadingData, setLoadingData] = useState(true);

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [targetPharmacyId, setTargetPharmacyId] = useState(null);

    useEffect(() => {
        if (!loading) {
            if (!user || user.role !== "admin") {
                router.push("/");
            } else {
                fetchPharmacies();
            }
        }
    }, [user, loading, router]);

    const fetchPharmacies = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "pharmacies"));
            setPharmacies(querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
        } catch (error) {
            console.error("Error fetching pharmacies:", error);
            toast.error("Failed to load pharmacies");
        } finally {
            setLoadingData(false);
        }
    };

    const handleDelete = async () => {
        if (!targetPharmacyId) return;

        try {
            // Cascade delete products
            const q = query(collection(db, "products"), where("pharmacyId", "==", targetPharmacyId));
            const snapshot = await getDocs(q);
            const batch = writeBatch(db);
            snapshot.docs.forEach((doc) => {
                batch.delete(doc.ref);
            });
            await batch.commit();

            // Delete pharmacy
            await deleteDoc(doc(db, "pharmacies", targetPharmacyId));

            toast.success("Pharmacy deleted successfully");
            fetchPharmacies();
        } catch (e) {
            console.error("Error deleting:", e);
            toast.error("Failed to delete pharmacy");
        } finally {
            setDeleteModalOpen(false);
            setTargetPharmacyId(null);
        }
    };

    if (loading || loadingData) return <div className="p-8 text-center">Loading Pharmacies...</div>;

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8">
            <div className="sm:flex sm:items-center">
                <div className="sm:flex-auto">
                    <h1 className="text-2xl font-semibold text-gray-900">Manage Pharmacies</h1>
                    <p className="mt-2 text-sm text-gray-700">
                        View and manage all registered pharmacies in the system.
                    </p>
                </div>
                <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
                    <Link
                        href="/admin/pharmacies/add"
                        className="inline-flex items-center justify-center rounded-md border border-transparent bg-teal-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 sm:w-auto"
                    >
                        <Plus size={16} className="mr-2" /> Add Pharmacy
                    </Link>
                </div>
            </div>

            <div className="mt-8 flex flex-col">
                <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
                    <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
                        <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                            <table className="min-w-full divide-y divide-gray-300">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Name</th>
                                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Location</th>
                                        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Contact</th>
                                        <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                                            <span className="sr-only">Actions</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {pharmacies.map((pharmacy) => (
                                        <tr key={pharmacy.id}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">{pharmacy.name}</td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                <div className="flex items-center">
                                                    <MapPin size={14} className="mr-1 text-gray-400" />
                                                    {pharmacy.address}
                                                </div>
                                            </td>
                                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                <div className="flex items-center">
                                                    <Phone size={14} className="mr-1 text-gray-400" />
                                                    {pharmacy.contact}
                                                </div>
                                            </td>
                                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6 space-x-4">
                                                <Link href={`/admin/pharmacies/${pharmacy.id}/products`} className="text-teal-600 hover:text-teal-900 text-sm font-medium">Manage Inventory</Link>
                                                <button
                                                    onClick={() => {
                                                        setTargetPharmacyId(pharmacy.id);
                                                        setDeleteModalOpen(true);
                                                    }}
                                                    className="text-rose-600 hover:text-rose-900"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {pharmacies.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="text-center py-6 text-gray-500">No pharmacies found.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <Modal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                title="Delete Pharmacy"
                message="Are you sure you want to delete this pharmacy? This action cannot be undone and will also delete all associated products."
                onConfirm={handleDelete}
                confirmText="Delete Pharmacy"
                confirmStyle="bg-rose-600 hover:bg-rose-700"
            />
        </div>
    );
}
