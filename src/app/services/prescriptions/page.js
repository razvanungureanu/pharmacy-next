"use client";
import React from 'react';
import { Pill, UserCheck, Smartphone } from 'lucide-react';

export default function PrescriptionsPage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Prescription Services</h1>
                <p className="text-xl text-gray-500 mb-16">The core of what we do. Simple, safe, and secure medication management.</p>

                <div className="space-y-16">
                    <section className="flex gap-8 items-start">
                        <div className="p-4 bg-purple-100 rounded-2xl text-purple-600 flex-shrink-0">
                            <UserCheck className="w-8 h-8" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Electronic Prescriptions Service (EPS)</h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                We are fully integrated with the NHS Electronic Prescriptions Service. This means your GP can send your prescription digitally to our partner pharmacies instantly. No paper, no hassle.
                            </p>
                        </div>
                    </section>

                    <section className="flex gap-8 items-start">
                        <div className="p-4 bg-blue-100 rounded-2xl text-blue-600 flex-shrink-0">
                            <Smartphone className="w-8 h-8" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ordering Online</h2>
                            <p className="text-gray-600 text-lg leading-relaxed mb-4">
                                1. Search for your medication or select "New Prescription".<br />
                                2. If prompted, upload a photo of your prescription or enter your NHS number.<br />
                                3. Our pharmacists verify the details and dispatch via secure courier.
                            </p>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
