"use client";
import React from 'react';
import { TrendingUp, FileText, Lock } from 'lucide-react';

export default function InvestorsPage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Investor Relations</h1>
                <p className="text-xl text-gray-500 mb-12">Building the future of digital pharmacy infrastructure.</p>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    <div className="bg-gray-900 text-white p-8 rounded-3xl">
                        <h2 className="text-2xl font-bold mb-2">Stock Information</h2>
                        <div className="text-4xl font-mono text-teal-400 mb-1">$PHRM</div>
                        <div className="flex items-center text-green-400 gap-1 text-sm font-mono mb-6">
                            <TrendingUp className="w-4 h-4" /> +1.24% today
                        </div>
                        <p className="text-gray-400 text-sm">Listed on LSE (Aim)</p>
                    </div>
                    <div className="border border-gray-200 p-8 rounded-3xl flex flex-col justify-center">
                        <h2 className="text-xl font-bold mb-4">Financial Calendar</h2>
                        <div className="space-y-4">
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-gray-600">Q4 2025 Results</span>
                                <span className="font-semibold">Feb 15, 2026</span>
                            </div>
                            <div className="flex justify-between border-b pb-2">
                                <span className="text-gray-600">Annual General Meeting</span>
                                <span className="font-semibold">April 20, 2026</span>
                            </div>
                        </div>
                    </div>
                </div>

                <h2 className="text-2xl font-bold mb-6">Reports & Presentations</h2>
                <div className="bg-gray-50 border border-gray-200 rounded-xl divide-y">
                    <div className="p-4 flex items-center justify-between hover:bg-gray-100 cursor-pointer">
                        <div className="flex items-center gap-4">
                            <FileText className="text-gray-400" />
                            <div>
                                <h4 className="font-semibold">Annual Report 2025</h4>
                                <p className="text-xs text-gray-500">PDF, 4.2 MB</p>
                            </div>
                        </div>
                        <button className="text-teal-600 font-medium text-sm">Download</button>
                    </div>
                    <div className="p-4 flex items-center justify-between hover:bg-gray-100 cursor-pointer">
                        <div className="flex items-center gap-4">
                            <Lock className="text-gray-400" />
                            <div>
                                <h4 className="font-semibold">Q3 Investor Deck (Restricted)</h4>
                                <p className="text-xs text-gray-500">Login required</p>
                            </div>
                        </div>
                        <button className="text-gray-400 font-medium text-sm">Locked</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
