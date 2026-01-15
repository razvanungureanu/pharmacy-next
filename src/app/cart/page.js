"use client";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import { Minus, Plus, Trash2 } from "lucide-react";
import { addDoc, collection, doc, updateDoc, increment, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function CartPage() {
    const { cart, removeFromCart, updateCartItemQuantity, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(false);

    const handleCheckout = async () => {
        if (!user) {
            router.push("/login");
            return;
        }
        setIsProcessing(true);
        try {
            await addDoc(collection(db, "orders"), {
                userId: user.uid,
                items: cart,
                total: cartTotal,
                date: serverTimestamp(),
                status: "Pending"
            });

            // Reduce Stock
            for (const item of cart) {
                const productRef = doc(db, "products", item.id);
                await updateDoc(productRef, {
                    stock: increment(-item.quantity)
                });
            }

            clearCart();
            toast.success("Order placed successfully! Redirecting...");
            router.push("/orders");

        } catch (error) {
            console.error("Checkout failed", error);
            toast.error("Checkout failed: " + error.message);
        } finally {
            setIsProcessing(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="px-4 py-10 text-center">
                <h2 className="text-2xl font-bold text-gray-900">Your Cart is Empty</h2>
                <Link href="/" className="mt-4 inline-block text-teal-600 hover:underline">Go to Home</Link>
            </div>
        );
    }

    return (
        <div className="px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items */}
                <div className="flex-1 bg-white shadow overflow-hidden sm:rounded-lg">
                    <ul className="divide-y divide-gray-200">
                        {cart.map((item) => (
                            <li key={item.id} className="px-4 py-4 sm:px-6 flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                                    <div className="flex items-center gap-3 mt-2">
                                        <span className="text-sm text-gray-500">Qty:</span>
                                        <div className="flex items-center border border-gray-300 rounded-md">
                                            <button
                                                onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                                                className="px-2 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="px-2 font-medium text-gray-900 min-w-[1.5rem] text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                                                className="px-2 py-1 text-gray-600 hover:bg-gray-100 disabled:opacity-50"
                                                disabled={item.stock && item.quantity >= item.stock}
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                                    <button onClick={() => removeFromCart(item.id)} className="text-rose-500 hover:text-rose-700">
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Summary */}
                <div className="w-full lg:w-80 bg-gray-50 p-6 rounded-lg h-fit">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Order Summary</h3>
                    <div className="flex justify-between mb-2">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="border-t border-gray-200 my-4"></div>
                    <div className="flex justify-between font-bold text-lg mb-6">
                        <span>Total</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <button
                        onClick={handleCheckout}
                        disabled={isProcessing}
                        className="w-full bg-teal-600 text-white py-3 rounded-md font-medium hover:bg-teal-700 disabled:bg-gray-400"
                    >
                        {isProcessing ? "Processing..." : "Checkout"}
                    </button>
                </div>
            </div>
        </div>
    );
}
