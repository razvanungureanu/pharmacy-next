"use client";
import React from 'react';
import { DollarSign, Users, TrendingUp } from 'lucide-react';

export default function AffiliatePage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Affiliate Program</h1>
                <p className="text-xl text-gray-500 mb-12">Earn money by helping people access better healthcare.</p>

                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    <div className="bg-teal-50 p-6 rounded-2xl">
                        <DollarSign className="w-8 h-8 text-teal-600 mb-4" />
                        <h3 className="font-bold text-gray-900">Competitive Rates</h3>
                        <p className="text-sm text-gray-600">Earn up to 10% commission on every first order.</p>
                    </div>
                    <div className="bg-teal-50 p-6 rounded-2xl">
                        <Users className="w-8 h-8 text-teal-600 mb-4" />
                        <h3 className="font-bold text-gray-900">30-Day Cookie</h3>
                        <p className="text-sm text-gray-600">Get paid even if they buy weeks later.</p>
                    </div>
                    <div className="bg-teal-50 p-6 rounded-2xl">
                        <TrendingUp className="w-8 h-8 text-teal-600 mb-4" />
                        <h3 className="font-bold text-gray-900">Real-Time Stats</h3>
                        <p className="text-sm text-gray-600">Track clicks and earnings in your dedicated dashboard.</p>
                    </div>
                </div>

                <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                    <h2 className="text-2xl font-bold mb-4">Application Form</h2>
                    <form className="space-y-4">
                        <input type="text" placeholder="Website / Blog URL" className="w-full p-3 border rounded-lg" />
                        <input type="email" placeholder="Email Address" className="w-full p-3 border rounded-lg" />
                        <button type="button" className="bg-teal-600 text-white px-8 py-3 rounded-lg font-bold w-full hover:bg-teal-700">Apply Now</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
