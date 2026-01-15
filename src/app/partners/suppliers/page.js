"use client";
import React from 'react';
import { Package, Truck, CheckCircle } from 'lucide-react';

export default function SuppliersPage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Supplier Network</h1>
                <p className="text-xl text-gray-500 mb-12">Looking to distribute through our UK-wide pharmacy network?</p>

                <div className="grid md:grid-cols-2 gap-8 mb-12">
                    <div className="border border-gray-100 shadow-lg rounded-3xl p-8">
                        <Package className="w-10 h-10 text-teal-600 mb-4" />
                        <h3 className="text-xl font-bold mb-2">Pharmaceutical Manufacturers</h3>
                        <p className="text-gray-600 mb-4">Direct-to-pharmacy distribution channels for generic and ethically branded medicines.</p>
                        <ul className="text-sm text-gray-500 space-y-2">
                            <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> GDP Compliant Logistics</li>
                            <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Real-time Stock Data</li>
                        </ul>
                    </div>
                    <div className="border border-gray-100 shadow-lg rounded-3xl p-8">
                        <Truck className="w-10 h-10 text-blue-600 mb-4" />
                        <h3 className="text-xl font-bold mb-2">Logistics Partners</h3>
                        <p className="text-gray-600 mb-4">Last-mile delivery partners for urban and rural fulfillment.</p>
                        <ul className="text-sm text-gray-500 space-y-2">
                            <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> API Integration</li>
                            <li className="flex gap-2"><CheckCircle className="w-4 h-4 text-green-500" /> Performance Incentives</li>
                        </ul>
                    </div>
                </div>

                <div className="bg-gray-50 p-8 rounded-2xl text-center">
                    <h2 className="text-xl font-bold mb-4">New Supplier Registration</h2>
                    <button className="bg-teal-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-teal-700">Access Portal</button>
                    <p className="text-xs text-gray-500 mt-4">Takes approx 15 mins. Valid wholesale dealer license required.</p>
                </div>
            </div>
        </div>
    );
}
