"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs, orderBy, updateDoc, doc, increment } from "firebase/firestore";
import Link from "next/link";
import toast from "react-hot-toast";
import Modal from "@/components/Modal";

export default function OrdersPage() {
    const { user, loading } = useAuth();
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
    const [orderToCancel, setOrderToCancel] = useState(null);

    useEffect(() => {
        if (user) {
            fetchOrders();
        }
    }, [user]);

    const fetchOrders = async () => {
        try {
            const q = query(collection(db, "orders"), where("userId", "==", user.uid));
            const snapshot = await getDocs(q);
            const list = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
            list.sort((a, b) => (b.date?.seconds || 0) - (a.date?.seconds || 0));
            setOrders(list);
        } catch (e) {
            console.error("Error fetching orders:", e);
            toast.error("Failed to load orders");
        }
    };

    const handleCancel = async () => {
        if (!orderToCancel) return;

        try {
            // 1. Update status
            const orderRef = doc(db, "orders", orderToCancel);
            await updateDoc(orderRef, { status: "Cancelled" });

            // 2. Return stock
            const order = orders.find(o => o.id === orderToCancel);
            for (const item of order.items) {
                const productRef = doc(db, "products", item.id);
                await updateDoc(productRef, { stock: increment(item.quantity) });
            }

            toast.success("Order cancelled successfully");
            fetchOrders();
            setSelectedOrder(null);
        } catch (e) {
            console.error("Cancellation failed", e);
            toast.error("Failed to cancel order");
        } finally {
            setIsCancelModalOpen(false);
            setOrderToCancel(null);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!user) return <div className="p-4">Please log in to view orders.</div>;

    return (
        <div className="px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8 h-[calc(100vh-100px)]">
            {/* Order List */}
            <div className="w-full md:w-1/3 bg-white border-r border-gray-200 overflow-y-auto pr-4">
                <h2 className="text-xl font-bold mb-4">My Orders</h2>
                <ul className="space-y-4">
                    {orders.map(order => (
                        <li
                            key={order.id}
                            onClick={() => setSelectedOrder(order)}
                            className={`p-4 border rounded-lg cursor-pointer hover:bg-gray-50 ${selectedOrder?.id === order.id ? 'border-teal-500 bg-teal-50' : 'border-gray-200'}`}
                        >
                            <div className="flex justify-between mb-1">
                                <span className="font-bold">Order #{order.id.slice(0, 5)}</span>
                                <span className={`text-sm ${order.status === 'Cancelled' ? 'text-red-500' : 'text-green-600'}`}>{order.status}</span>
                            </div>
                            <div className="text-sm text-gray-500">
                                {order.date?.toDate ? order.date.toDate().toLocaleDateString() : 'Just now'}
                            </div>
                            <div className="font-semibold mt-2">${order.total?.toFixed(2)}</div>
                        </li>
                    ))}
                    {orders.length === 0 && <p className="text-gray-500">No orders found.</p>}
                </ul>
            </div>

            {/* Order Details */}
            <div className="flex-1 bg-white p-6 rounded-lg shadow-sm border border-gray-200 overflow-y-auto">
                {selectedOrder ? (
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Order Details</h2>
                        <div className="mb-6 grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <p className="text-gray-500">Order ID</p>
                                <p className="font-medium">{selectedOrder.id}</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Date</p>
                                <p className="font-medium">{selectedOrder.date?.toDate ? selectedOrder.date.toDate().toLocaleString() : 'Just now'}</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Status</p>
                                <p className="font-medium">{selectedOrder.status}</p>
                            </div>
                            <div>
                                <p className="text-gray-500">Total Amount</p>
                                <p className="font-medium text-lg">${selectedOrder.total?.toFixed(2)}</p>
                            </div>
                        </div>

                        <h3 className="text-lg font-semibold mb-4">Items ({selectedOrder.items.length})</h3>
                        <ul className="divide-y divide-gray-200 mb-8">
                            {selectedOrder.items.map((item, idx) => (
                                <li key={idx} className="py-3 flex justify-between">
                                    <div>
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-sm text-gray-500">{item.quantity} x ${item.price}</p>
                                    </div>
                                    <p className="font-medium">${(item.quantity * item.price).toFixed(2)}</p>
                                </li>
                            ))}
                        </ul>

                        {selectedOrder.status !== "Cancelled" && (
                            <button
                                onClick={() => {
                                    setOrderToCancel(selectedOrder.id);
                                    setIsCancelModalOpen(true);
                                }}
                                className="bg-red-50 text-red-600 border border-red-200 px-4 py-2 rounded-md font-medium hover:bg-red-100 transition-colors"
                            >
                                Cancel Order
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="h-full flex items-center justify-center text-gray-400">
                        Select an order to view details
                    </div>
                )}
            </div>

            <Modal
                isOpen={isCancelModalOpen}
                onClose={() => setIsCancelModalOpen(false)}
                title="Cancel Order"
                message="Are you sure you want to cancel this order? Items will be returned to stock."
                onConfirm={handleCancel}
                confirmText="Yes, Cancel Order"
                confirmStyle="bg-red-600 hover:bg-red-700"
            />
        </div>
    );
}
