"use client";
import React from 'react';
import { Building, Award, History } from 'lucide-react';

export default function StoryPage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Our Story</h1>

                <div className="prose prose-teal prose-lg text-gray-600">
                    <p className="lead text-xl mb-8">
                        PharmaConnect was born from a simple observation: in a world where you can order dinner with a tap, accessing vital medication remained a complex, offline ordeal.
                    </p>

                    <div className="bg-teal-50 p-8 rounded-2xl mb-12 flex gap-6 items-start">
                        <History className="w-12 h-12 text-teal-600 flex-shrink-0" />
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">2024: The Beginning</h3>
                            <p>Founded in London by a team of pharmacists and software engineers, we launched with just 5 partner pharmacies.</p>
                        </div>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                    <p className="mb-8">
                        To bridge the gap between patients and local independent pharmacies, ensuring that expert healthcare advice and medication are accessible to everyone, regardless of mobility or location.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Today</h2>
                    <p>
                        We now serve over 10,000 patients across the UK, employing a dedicated fleet of electric couriers and supporting over 500 local pharmacy jobs.
                    </p>

                    <div className="flex gap-4 mt-8">
                        <div className="flex items-center gap-2"><Award className="text-teal-500" /> Licensed by GPhC</div>
                        <div className="flex items-center gap-2"><Building className="text-teal-500" /> UK Registered</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
