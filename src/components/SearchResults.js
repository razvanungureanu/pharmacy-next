"use client";
import { MapPin, ArrowRight, Pill, Stethoscope, AlertCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SearchResults({ results, loading }) {
    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-500">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500 mx-auto mb-4"></div>
                Searching inventory...
            </div>
        );
    }

    if (!results || results.length === 0) {
        return null;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-gray-50/50">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <SearchIcon className="w-6 h-6 text-teal-600" />
                Search Results ({results.reduce((acc, ph) => acc + ph.products.length, 0)} items found)
            </h2>

            <div className="grid gap-6">
                {results.map((pharmacy) => (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        key={pharmacy.id}
                        className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
                    >
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                                        {pharmacy.name}
                                    </h3>
                                    <div className="flex items-center text-gray-500 text-sm mt-1">
                                        <MapPin className="w-4 h-4 mr-1" />
                                        {pharmacy.address}
                                    </div>
                                </div>
                                <Link
                                    href={`/pharmacy/${pharmacy.id}`}
                                    className="bg-teal-50 text-teal-700 hover:bg-teal-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center"
                                >
                                    Visit Pharmacy <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>

                            <div className="border-t border-gray-100 pt-4">
                                <h4 className="text-sm font-medium text-gray-500 mb-3 uppercase tracking-wide">Available Items</h4>
                                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                    {pharmacy.products.map((product) => (
                                        <div key={product.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 bg-gray-50/50">
                                            <div>
                                                <div className="font-medium text-gray-900">{product.name}</div>
                                                <div className="text-xs text-gray-500 mt-0.5">{product.dosage}</div>
                                                <div className={`text-xs mt-1 font-medium ${product.quantity < 10 ? 'text-amber-600' : 'text-green-600'}`}>
                                                    {product.quantity > 0 ? `${product.quantity} in stock` : 'Out of Stock'}
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-end gap-1">
                                                <span className="font-bold text-gray-900">£{product.price.toFixed(2)}</span>
                                                {product.category === 'Prescription' ? (
                                                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-800">
                                                        <Stethoscope className="w-3 h-3 mr-1" /> RX
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                                                        <Pill className="w-3 h-3 mr-1" /> OTC
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

function SearchIcon({ className }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
    )
}
