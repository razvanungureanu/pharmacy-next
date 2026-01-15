"use client";
import React from 'react';
import { HeartPulse, Activity, Stethoscope } from 'lucide-react';

export default function HealthChecksPage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Health Checks</h1>
                <p className="text-xl text-gray-500 mb-12">Preventative monitoring at your local pharmacy.</p>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="border border-gray-200 rounded-2xl p-8 hover:border-teal-500 transition-colors">
                        <HeartPulse className="w-10 h-10 text-rose-500 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Blood Pressure Monitoring</h3>
                        <p className="text-gray-600">Free blood pressure checks available at most partner locations for those over 40.</p>
                    </div>

                    <div className="border border-gray-200 rounded-2xl p-8 hover:border-teal-500 transition-colors">
                        <Activity className="w-10 h-10 text-blue-500 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Diabetes Screening</h3>
                        <p className="text-gray-600">Simple finger-prick tests to assess your risk of Type 2 diabetes.</p>
                    </div>

                    <div className="border border-gray-200 rounded-2xl p-8 hover:border-teal-500 transition-colors">
                        <Stethoscope className="w-10 h-10 text-purple-500 mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Cholesterol Testing</h3>
                        <p className="text-gray-600">Understand your heart health with rapid cholesterol breakdown results.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
