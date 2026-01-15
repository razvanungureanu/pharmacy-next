"use client";
import React from 'react';
import { MessageCircle, Phone, FileText } from 'lucide-react';

export default function AdvicePage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Advice & Support</h1>
                <p className="text-xl text-gray-500 mb-12">Professional health guidance is just a click or call away.</p>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-teal-50 p-8 rounded-3xl">
                        <Phone className="w-12 h-12 text-teal-600 mb-6" />
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Changes to Medicine</h3>
                        <p className="text-gray-600">
                            Just started a new medication? Our "New Medicine Service" (NMS) provides follow-up calls to see how you're getting on.
                        </p>
                    </div>

                    <div className="bg-orange-50 p-8 rounded-3xl">
                        <MessageCircle className="w-12 h-12 text-orange-600 mb-6" />
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Minor Ailments</h3>
                        <p className="text-gray-600">
                            Skip the GP queue. Our pharmacists can prescribe treatments for common issues like sore throats, earaches, and UTIs.
                        </p>
                    </div>

                    <div className="bg-blue-50 p-8 rounded-3xl md:col-span-2">
                        <FileText className="w-12 h-12 text-blue-600 mb-6" />
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Self-Help Guides</h3>
                        <div className="grid sm:grid-cols-3 gap-4 mt-6">
                            <span className="bg-white px-4 py-2 rounded-lg font-medium text-gray-700 shadow-sm">Allergies & Hayfever</span>
                            <span className="bg-white px-4 py-2 rounded-lg font-medium text-gray-700 shadow-sm">Skin Conditions</span>
                            <span className="bg-white px-4 py-2 rounded-lg font-medium text-gray-700 shadow-sm">Digestive Health</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
