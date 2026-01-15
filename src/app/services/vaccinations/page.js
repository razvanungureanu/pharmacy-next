"use client";
import React from 'react';
import { ShieldCheck, Plane, Calendar } from 'lucide-react';

export default function VaccinationsPage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Vaccinations</h1>
                <p className="text-xl text-gray-500 mb-12">Clinic-standard immunization in the comfort of your local pharmacy.</p>

                <div className="space-y-12">
                    <div className="bg-green-50 p-8 rounded-3xl flex gap-6">
                        <ShieldCheck className="w-12 h-12 text-green-600 flex-shrink-0" />
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Flu Jabs</h3>
                            <p className="text-gray-600 mb-4">Protect yourself and your family this winter. NHS and private services available.</p>
                            <button className="bg-green-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-700">Book Now</button>
                        </div>
                    </div>

                    <div className="bg-blue-50 p-8 rounded-3xl flex gap-6">
                        <Plane className="w-12 h-12 text-blue-600 flex-shrink-0" />
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Travel Clinic</h3>
                            <p className="text-gray-600 mb-4">Typhoid, Hepatitis A, Yellow Fever, and Malaria prevention for your upcoming trips.</p>
                            <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700">Check Requirements</button>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-8 rounded-3xl flex gap-6">
                        <Calendar className="w-12 h-12 text-gray-600 flex-shrink-0" />
                        <div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">COVID-19 Boosters</h3>
                            <p className="text-gray-600 mb-4">Available for eligible groups seasonally.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
