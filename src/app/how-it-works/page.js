"use client";
import { motion } from "framer-motion";
import { Map, ShoppingBag, Truck, CheckCircle, FileText, Smartphone, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function HowItWorksPage() {
    return (
        <div className="bg-white min-h-screen pb-20">

            {/* Header Section */}
            <div className="relative bg-teal-600 py-24 sm:py-32">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-0 left-0 -translate-x-[20%] -translate-y-[20%] w-[600px] h-[600px] rounded-full bg-teal-500 blur-[120px] opacity-40"></div>
                    <div className="absolute bottom-0 right-0 translate-x-[20%] translate-y-[20%] w-[600px] h-[600px] rounded-full bg-teal-400 blur-[120px] opacity-30"></div>
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
                    >
                        How PharmaConnect Works
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-6 max-w-2xl mx-auto text-xl text-teal-100"
                    >
                        Your complete guide to ordering medications online safely and efficiently.
                    </motion.p>
                </div>
            </div>

            {/* Step Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Step 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
                    >
                        <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-6 text-teal-600">
                            <Map className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">1. Find Your Pharmacy</h3>
                        <p className="text-gray-600 mb-4">
                            Enter your location or search for specific medications. Our advanced search shows you exactly which local pharmacies have your items in stock.
                        </p>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-500" /> Real-time stock check</li>
                            <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-500" /> Filter by distance</li>
                        </ul>
                    </motion.div>

                    {/* Step 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
                    >
                        <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 text-indigo-600">
                            <ShoppingBag className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">2. Select & Verify</h3>
                        <p className="text-gray-600 mb-4">
                            Add items to your cart. For prescription-only medications (RX), you'll be prompted to confirm you have a valid prescription.
                        </p>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-500" /> Secure cart management</li>
                            <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-500" /> Clear RX indicators</li>
                        </ul>
                    </motion.div>

                    {/* Step 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
                    >
                        <div className="w-14 h-14 bg-rose-100 rounded-xl flex items-center justify-center mb-6 text-rose-600">
                            <Truck className="w-8 h-8" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">3. Fast Delivery</h3>
                        <p className="text-gray-600 mb-4">
                            Checkout securely. Your order is sent to the pharmacy immediately. Once approved, a courier brings it to your door.
                        </p>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-500" /> Order tracking</li>
                            <li className="flex items-center"><CheckCircle className="w-4 h-4 mr-2 text-green-500" /> Contactless options</li>
                        </ul>
                    </motion.div>
                </div>
            </div>

            {/* Detailed Guide / Requirements Section */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Important Requirements</h2>

                <div className="grid gap-8 md:grid-cols-2">
                    <div className="bg-gray-50 rounded-2xl p-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-purple-100 rounded-lg text-purple-600">
                                <FileText className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">Prescription Medications</h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                    To order items marked with the purple <strong>RX</strong> badge, you must possess a valid prescription from a licensed healthcare provider.
                                </p>
                                <div className="bg-white p-4 rounded-lg border border-gray-200 text-sm">
                                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                                        <AlertCircle className="w-4 h-4 text-amber-500" /> Upon Delivery:
                                    </h4>
                                    <p className="text-gray-500">You will be required to show your physical prescription and a valid photo ID to the courier.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-8">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                                <Smartphone className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">Account Verification</h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                    For security and safety, all users must create a verified account before placing orders. This helps us track controlled substances safely.
                                </p>
                                <ul className="space-y-2 text-sm text-gray-500">
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> Valid Email Address</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> Confirmed Phone Number</li>
                                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div> Delivery Address within UK</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <p className="text-gray-500 mb-6">Ready to get started?</p>
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-teal-600 rounded-full hover:bg-teal-700 shadow-lg shadow-teal-500/30"
                    >
                        Start Your Order
                    </Link>
                </div>

            </div>
        </div>
    );
}
