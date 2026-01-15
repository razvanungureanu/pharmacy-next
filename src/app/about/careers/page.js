"use client";
import React from 'react';
import { Briefcase, Code, Truck, Heart } from 'lucide-react';

export default function CareersPage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Join Our Team</h1>
                    <p className="text-xl text-gray-500">Help us revolutionize community healthcare.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                        <Code className="w-10 h-10 text-teal-600 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900">Engineering</h3>
                        <p className="text-gray-600 mb-4">Build the platform that powers thousands of deliveries daily. React, Node.js, and Cloud Infrastructure roles.</p>
                        <span className="text-teal-600 font-medium">3 Open Positions &rarr;</span>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                        <Truck className="w-10 h-10 text-blue-600 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900">Logistics</h3>
                        <p className="text-gray-600 mb-4">Coordinate our electric fleet and ensure &lt; 2hr delivery times in urban centers.</p>
                        <span className="text-teal-600 font-medium">5 Open Positions &rarr;</span>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                        <Heart className="w-10 h-10 text-rose-600 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900">Pharmacy Operations</h3>
                        <p className="text-gray-600 mb-4">Registered pharmacists and technicians to oversee clinical governance and support.</p>
                        <span className="text-teal-600 font-medium">2 Open Positions &rarr;</span>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow">
                        <Briefcase className="w-10 h-10 text-purple-600 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900">Business & Sales</h3>
                        <p className="text-gray-600 mb-4">Expand our network of pharmacy partners across the UK.</p>
                        <span className="text-teal-600 font-medium">1 Open Position &rarr;</span>
                    </div>
                </div>

                <div className="bg-teal-900 text-white rounded-3xl p-12 text-center">
                    <h2 className="text-2xl font-bold mb-4">Don't see the right role?</h2>
                    <p className="mb-8 text-teal-100">We are always keen to hear from talented individuals.</p>
                    <button className="bg-white text-teal-900 px-8 py-3 rounded-full font-bold hover:bg-teal-50 transition-colors">
                        Email CV
                    </button>
                </div>
            </div>
        </div>
    );
}
