"use client";
import React from 'react';
import { Users, Leaf, Globe, Building } from 'lucide-react';

export default function AboutPage() {
    return (
        <div className="bg-white min-h-screen pb-20">
            {/* Hero */}
            <div className="bg-gray-50 py-24 sm:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">About PharmaConnect</h1>
                    <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-500">
                        Empowering communities through accessible healthcare technology.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">

                {/* Our Story */}
                <section id="story" className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                        <p className="text-lg text-gray-600 leading-relaxed mb-4">
                            Founded in 2024, PharmaConnect began with a simple mission: to connect patients with their local community pharmacies in a digital age.
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                            We recognized that while everything else was moving online, confirming stock for vital medication was still a manual, frustrating process. We built a platform that brings transparency and speed to healthcare delivery.
                        </p>
                    </div>
                    <div className="bg-teal-100 rounded-2xl h-80 flex items-center justify-center">
                        <Building className="w-32 h-32 text-teal-300" />
                    </div>
                </section>

                {/* Values / Sustainability */}
                <section id="sustainability" className="grid md:grid-cols-3 gap-8">
                    <div className="text-center p-6 bg-green-50 rounded-2xl">
                        <Leaf className="w-12 h-12 text-green-600 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Sustainability</h3>
                        <p className="text-gray-600">We partner with local couriers to minimize carbon footprints and use recyclable packaging.</p>
                    </div>
                    <div className="text-center p-6 bg-blue-50 rounded-2xl">
                        <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Community First</h3>
                        <p className="text-gray-600">Supporting independent high-street pharmacies is at the heart of our business model.</p>
                    </div>
                    <div className="text-center p-6 bg-purple-50 rounded-2xl">
                        <Globe className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Accessibility</h3>
                        <p className="text-gray-600">Making healthcare accessible to everyone, regardless of mobility or location.</p>
                    </div>
                </section>

                {/* Newsroom */}
                <section id="newsroom" className="bg-white rounded-3xl p-12 border border-gray-100 shadow-lg">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Newsroom</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="border-l-4 border-teal-500 pl-6">
                            <p className="text-sm text-gray-500 mb-2">January 10, 2026</p>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">PharmaConnect expands to Northern Ireland</h3>
                            <p className="text-gray-600">We are proud to announce our service is now available in Belfast and surrounding areas...</p>
                        </div>
                        <div className="border-l-4 border-teal-500 pl-6">
                            <p className="text-sm text-gray-500 mb-2">December 5, 2025</p>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Partnering with NHS for Winter Flu</h3>
                            <p className="text-gray-600">Official partnership to facilitate faster flu jab appointments through our platform...</p>
                        </div>
                    </div>
                </section>

                {/* Careers & Partners */}
                <div className="grid md:grid-cols-1 gap-12">
                    <section id="careers" className="bg-gray-900 text-white rounded-3xl p-12">
                        <h2 className="text-2xl font-bold mb-4">Careers</h2>
                        <p className="text-gray-300 mb-6">
                            Join our rapidly growing team of engineers, pharmacists, and operators. We are always looking for talent.
                        </p>
                        <div className="grid sm:grid-cols-3 gap-4">
                            <div className="bg-gray-800 p-4 rounded-xl">
                                <h4 className="font-bold">Engineering</h4>
                                <p className="text-sm text-gray-400">React, Node.js, AI</p>
                            </div>
                            <div className="bg-gray-800 p-4 rounded-xl">
                                <h4 className="font-bold">Operations</h4>
                                <p className="text-sm text-gray-400">Logistics, Support</p>
                            </div>
                            <div className="bg-gray-800 p-4 rounded-xl">
                                <h4 className="font-bold">Medical</h4>
                                <p className="text-sm text-gray-400">Pharmacy verification</p>
                            </div>
                        </div>
                    </section>

                    <section id="partners" className="bg-teal-700 text-white rounded-3xl p-12">
                        <h2 className="text-3xl font-bold mb-8">Partnerships & Media</h2>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div id="affiliate">
                                <h3 className="text-xl font-bold text-teal-100 mb-3">Affiliate Program</h3>
                                <p className="text-teal-200 text-sm mb-4">Earn commissions by referring new pharmacies or patients to our platform.</p>
                                <button className="text-white underline text-sm hover:text-teal-200">Join Program &rarr;</button>
                            </div>

                            <div id="media">
                                <h3 className="text-xl font-bold text-teal-100 mb-3">Media Enquiries</h3>
                                <p className="text-teal-200 text-sm mb-4">For press kits, interviews, or brand assets, please contact our PR team.</p>
                                <a href="mailto:press@pharmaconnect.com" className="text-white underline text-sm hover:text-teal-200">press@pharmaconnect.com</a>
                            </div>

                            <div id="suppliers">
                                <h3 className="text-xl font-bold text-teal-100 mb-3">Suppliers</h3>
                                <p className="text-teal-200 text-sm mb-4">Medical equipment manufacturers and logistics partners apply here.</p>
                                <button className="text-white underline text-sm hover:text-teal-200">Supplier Portal &rarr;</button>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-teal-600" id="investors">
                            <h3 className="text-xl font-bold text-teal-100 mb-3">Investor Relations</h3>
                            <p className="text-teal-200 text-sm">PharmaConnect is a Series B funded startup backed by leading health-tech VCs. For latest reports and investor decks, please verify your credentials.</p>
                        </div>
                    </section>
                </div>

            </div>
        </div>
    );
}
