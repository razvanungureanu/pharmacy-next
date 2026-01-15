"use client";
import React from 'react';
import { Leaf, Wind, RefreshCw } from 'lucide-react';

export default function SustainabilityPage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center mb-16">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Our Commitment to Earth</h1>
                <p className="text-xl text-gray-500">Healthcare shouldn't cost the planet.</p>
            </div>

            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
                <div className="bg-green-50 p-8 rounded-3xl text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                        <Leaf className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Plastic-Free Packaging</h3>
                    <p className="text-gray-600">
                        All our standard deliveries use 100% recycled cardboard and biodegradable sealants. We have eliminated single-use plastics from our logistics chain.
                    </p>
                </div>

                <div className="bg-teal-50 p-8 rounded-3xl text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                        <Wind className="w-8 h-8 text-teal-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Electric Fleet</h3>
                    <p className="text-gray-600">
                        Our hyper-local delivery model relies on e-bikes and electric vans, reducing urban carbon emissions by up to 80% compared to traditional delivery.
                    </p>
                </div>

                <div className="bg-blue-50 p-8 rounded-3xl text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                        <RefreshCw className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Medication Recycling</h3>
                    <p className="text-gray-600">
                        We offer a free take-back scheme for unused or expired medication to prevent chemical contamination in waterways.
                    </p>
                </div>
            </div>
        </div>
    );
}
