"use client";
import React from 'react';
import { Truck, MapPin, Clock } from 'lucide-react';

export default function DeliveryPage() {
    return (
        <div className="bg-white min-h-screen py-24 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Truck className="w-8 h-8 text-blue-600" />
                    </div>
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Delivery Information</h1>
                    <p className="text-xl text-gray-500">Fast, secure, and tracked delivery to your door.</p>
                </div>

                <div className="grid gap-6 mb-12">
                    <div className="border border-gray-200 p-6 rounded-2xl flex items-center justify-between">
                        <div className="flex gap-4 items-center">
                            <div className="bg-gray-100 p-3 rounded-full"><Clock className="w-6 h-6 text-gray-600" /></div>
                            <div>
                                <h3 className="font-bold text-lg">Standard Delivery</h3>
                                <p className="text-gray-500">2-3 Working Days</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-lg">£3.99</p>
                            <p className="text-xs text-green-600 font-medium">Free over £30</p>
                        </div>
                    </div>

                    <div className="border border-teal-200 bg-teal-50 p-6 rounded-2xl flex items-center justify-between">
                        <div className="flex gap-4 items-center">
                            <div className="bg-white p-3 rounded-full"><Truck className="w-6 h-6 text-teal-600" /></div>
                            <div>
                                <h3 className="font-bold text-lg text-teal-900">Express Delivery</h3>
                                <p className="text-teal-700">Next Day (Order by 4pm)</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-lg text-teal-900">£5.99</p>
                        </div>
                    </div>

                    <div className="border border-purple-200 bg-purple-50 p-6 rounded-2xl flex items-center justify-between">
                        <div className="flex gap-4 items-center">
                            <div className="bg-white p-3 rounded-full"><MapPin className="w-6 h-6 text-purple-600" /></div>
                            <div>
                                <h3 className="font-bold text-lg text-purple-900">Same-Day Local</h3>
                                <p className="text-purple-700">Within 5 miles of pharmacy</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-lg text-purple-900">£7.99</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
