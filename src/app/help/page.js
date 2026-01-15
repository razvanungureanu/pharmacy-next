"use client";
import React from 'react';
import { Truck, RotateCcw, HelpCircle, Package } from 'lucide-react';

export default function HelpCenterPage() {
    return (
        <div className="bg-white min-h-screen py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Help Center</h1>
                    <p className="mt-4 text-xl text-gray-500">
                        Find answers to common questions about delivery, returns, and ordering.
                    </p>
                </div>

                <div className="grid gap-12">

                    {/* Delivery Information */}
                    <section id="delivery" className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                                <Truck className="w-6 h-6" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Delivery Information</h2>
                        </div>
                        <div className="space-y-4 text-gray-600">
                            <p>
                                <strong>Standard Delivery:</strong> 2-3 working days. Free for orders over £30.
                            </p>
                            <p>
                                <strong>Express Delivery:</strong> Next day delivery available for orders placed before 4pm.
                            </p>
                            <p>
                                <strong>Same-Day Delivery:</strong> Available in select postcodes for urgent medication.
                            </p>
                        </div>
                    </section>

                    {/* Returns Policy */}
                    <section id="returns" className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center text-rose-600">
                                <RotateCcw className="w-6 h-6" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Returns Policy</h2>
                        </div>
                        <div className="space-y-4 text-gray-600">
                            <p>
                                <strong>Medications:</strong> Due to safety regulations, we cannot accept returns for prescription medications or unsealed products unless they are damaged or faulty.
                            </p>
                            <p>
                                <strong>General Items:</strong> Unopened toiletries and equipment can be returned within 28 days for a full refund.
                            </p>
                            <p>
                                Please contact our support team to initiate a return.
                            </p>
                        </div>
                    </section>

                    {/* FAQ / Help */}
                    <section id="faq" className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center text-teal-600">
                                <HelpCircle className="w-6 h-6" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900">Frequently Asked Questions</h2>
                        </div>
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold text-gray-900">How do I track my order?</h3>
                                <p className="text-gray-600 mt-1">You can view the status of your order in the "My Orders" section of your account.</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">Do you ship internationally?</h3>
                                <p className="text-gray-600 mt-1">Currently, we only ship to addresses within the UK.</p>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">How do I verify a prescription?</h3>
                                <p className="text-gray-600 mt-1">Our pharmacists verify prescriptions electronically with your GP. You may also be asked to upload a copy.</p>
                            </div>
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}
