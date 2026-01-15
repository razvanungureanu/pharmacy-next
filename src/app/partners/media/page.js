"use client";
import React from 'react';
import { Download, Mail } from 'lucide-react';

export default function MediaPage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Media Enquiries</h1>

                <div className="bg-gray-900 text-white rounded-3xl p-12 mb-12">
                    <h2 className="text-2xl font-bold mb-4">Contact Our PR Team</h2>
                    <p className="text-gray-300 mb-6">For comments, interviews, or data requests.</p>
                    <div className="flex items-center gap-2 text-teal-400 font-mono text-lg">
                        <Mail className="w-5 h-5" />
                        press@pharmaconnect.com
                    </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-6">Brand Assets</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="border border-gray-200 p-8 rounded-2xl flex items-center justify-between hover:bg-gray-50 cursor-pointer">
                        <div>
                            <h3 className="font-bold">Logo Pack</h3>
                            <p className="text-sm text-gray-500">SVG, PNG, EPS (Dark & Light)</p>
                        </div>
                        <Download className="text-gray-400" />
                    </div>
                    <div className="border border-gray-200 p-8 rounded-2xl flex items-center justify-between hover:bg-gray-50 cursor-pointer">
                        <div>
                            <h3 className="font-bold">Executive Headshots</h3>
                            <p className="text-sm text-gray-500">High-res photos of Founder</p>
                        </div>
                        <Download className="text-gray-400" />
                    </div>
                </div>
            </div>
        </div>
    );
}
