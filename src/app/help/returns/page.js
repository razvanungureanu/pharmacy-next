"use client";
import React from 'react';
import { RotateCcw, AlertTriangle, CheckCircle } from 'lucide-react';

export default function ReturnsPage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Returns Policy</h1>

                <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl flex gap-4 items-start mb-12">
                    <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                    <div>
                        <h3 className="font-bold text-amber-900 mb-2">Important Notice: Prescription Medicines</h3>
                        <p className="text-amber-800 text-sm">
                            For safety reasons, we cannot accept returns of prescription medicines once they have left the pharmacy, unless they are damaged or faulty. This is a legal requirement to ensure the safety of the medicine supply chain.
                        </p>
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-6">General Items (OTC & Toiletries)</h2>
                <p className="text-gray-600 mb-8">
                    We are happy to refund or exchange any unopened, unused items returned within 28 days of purchase.
                </p>

                <div className="space-y-6">
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-600">1</div>
                        <div>
                            <h3 className="font-bold">Contact Support</h3>
                            <p className="text-gray-500 text-sm">Email returns@pharmaconnect.com with your Order ID.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-600">2</div>
                        <div>
                            <h3 className="font-bold">Receive Label</h3>
                            <p className="text-gray-500 text-sm">We will send you a pre-paid tracked return label.</p>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-600">3</div>
                        <div>
                            <h3 className="font-bold">Refund Processed</h3>
                            <p className="text-gray-500 text-sm">Funds will return to your original payment method within 5-7 days of receipt.</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
