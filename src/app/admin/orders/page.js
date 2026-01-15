"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, getDocs, doc, updateDoc, orderBy, query } from "firebase/firestore";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Package, Truck, CheckCircle, XCircle, Clock } from "lucide-react";
import Modal from "@/components/Modal";

export default function AdminOrdersPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [orders, setOrders] = useState([]);
    const [isLoadingData, setIsLoadingData] = useState(true);
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
    const [orderToCancel, setOrderToCancel] = useState(null);

    useEffect(() => {
        if (!loading) {
            if (!user || user.role !== "admin") {
                router.push("/");
                return;
            }
            fetchAllOrders();
        }
    }, [user, loading, router]);

    const fetchAllOrders = async () => {
        try {
            const q = query(collection(db, "orders"));
            // Note: Ideally use orderBy("date", "desc") but requires index. 
            // We'll sort client-side for now to avoid blocking dev flow.
            const snapshot = await getDocs(q);
            const list = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));

            // Client-side sort: Newest first
            list.sort((a, b) => (b.date?.seconds || 0) - (a.date?.seconds || 0));

            setOrders(list);
        } catch (error) {
            console.error("Error fetching orders:", error);
            toast.error("Failed to load orders.");
        } finally {
            setIsLoadingData(false);
        }
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            const orderRef = doc(db, "orders", orderId);
            await updateDoc(orderRef, { status: newStatus });

            // Optimistic update
            setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
            toast.success(`Order updated to ${newStatus}`);
        } catch (error) {
            console.error("Update failed:", error);
            toast.error("Failed to update status.");
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Pending": return "bg-yellow-100 text-yellow-800";
            case "Accepted": return "bg-blue-100 text-blue-800";
            case "Shipped": return "bg-indigo-100 text-indigo-800";
            case "Delivered": return "bg-green-100 text-green-800";
            case "Cancelled": return "bg-red-100 text-red-800";
            default: return "bg-gray-100 text-gray-800";
        }
    };

    if (loading || isLoadingData) return <div className="p-8 text-center">Loading Orders...</div>;

    return (
        <div className="px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl font-bold mb-6">Order Management</h1>
            <div className="bg-white shadow overflow-hidden sm:rounded-md">
                <ul className="divide-y divide-gray-200">
                    {orders.map((order) => (
                        <li key={order.id} className="block hover:bg-gray-50">
                            <div className="px-4 py-4 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <p className="text-sm font-medium text-teal-600 truncate">
                                            Order #{order.id}
                                        </p>
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <div className="ml-2 flex-shrink-0 flex">
                                        <p className="px-2 inline-flex text-xs leading-5 font-semibold text-gray-500">
                                            {order.date?.toDate ? order.date.toDate().toLocaleString() : 'Just now'}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-2 sm:flex sm:justify-between">
                                    <div className="sm:flex">
                                        <p className="flex items-center text-sm text-gray-500">
                                            <Package className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                                            {order.items?.length || 0} Items
                                        </p>
                                        <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                                            Total: <span className="font-bold ml-1">${order.total?.toFixed(2)}</span>
                                        </p>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="mt-2 flex items-center text-sm sm:mt-0 gap-2">
                                        {order.status === 'Pending' && (
                                            <button
                                                onClick={() => updateStatus(order.id, "Accepted")}
                                                className="bg-blue-600 text-white px-3 py-1 rounded-md text-xs hover:bg-blue-700"
                                            >
                                                Accept
                                            </button>
                                        )}
                                        {order.status === 'Accepted' && (
                                            <button
                                                onClick={() => updateStatus(order.id, "Shipped")}
                                                className="bg-indigo-600 text-white px-3 py-1 rounded-md text-xs hover:bg-indigo-700 flex items-center"
                                            >
                                                <Truck size={12} className="mr-1" /> Ship
                                            </button>
                                        )}
                                        {order.status === 'Shipped' && (
                                            <button
                                                onClick={() => updateStatus(order.id, "Delivered")}
                                                className="bg-green-600 text-white px-3 py-1 rounded-md text-xs hover:bg-green-700 flex items-center"
                                            >
                                                <CheckCircle size={12} className="mr-1" /> Complete
                                            </button>
                                        )}
                                        {order.status !== 'Cancelled' && order.status !== 'Delivered' && (
                                            <button
                                                onClick={() => {
                                                    setOrderToCancel(order.id);
                                                    setIsCancelModalOpen(true);
                                                }}
                                                className="bg-red-100 text-red-600 px-3 py-1 rounded-md text-xs hover:bg-red-200"
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>
                                </div>
                                {/* Item Details Summary */}
                                <div className="mt-2 text-xs text-gray-400">
                                    {order.items?.map(i => i.name).join(", ").slice(0, 100)}{order.items?.length > 3 ? "..." : ""}
                                </div>
                            </div>
                        </li>
                    ))}
                    {orders.length === 0 && <li className="p-4 text-center text-gray-500">No orders found.</li>}
                </ul>
            </div>

            <Modal
                isOpen={isCancelModalOpen}
                onClose={() => setIsCancelModalOpen(false)}
                title="Cancel Order"
                message="Are you sure you want to cancel this order? This action cannot be undone."
                onConfirm={() => updateStatus(orderToCancel, "Cancelled")}
                confirmText="Yes, Cancel Order"
                confirmStyle="bg-red-600 hover:bg-red-700"
            />
        </div >
    );
}
