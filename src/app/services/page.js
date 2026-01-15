"use client";
import { motion } from "framer-motion";
import { Truck, ShieldCheck, Heart, Clock, Pill, Thermometer, UserCheck, PhoneOutgoing } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
    return (
        <div className="bg-white min-h-screen pb-20">

            {/* Header Section */}
            <div className="relative bg-teal-900 py-24 sm:py-32">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-0 right-0 translate-x-[20%] -translate-y-[20%] w-[600px] h-[600px] rounded-full bg-teal-800 blur-[120px] opacity-50"></div>
                    <div className="absolute bottom-0 left-0 -translate-x-[20%] translate-y-[20%] w-[600px] h-[600px] rounded-full bg-teal-700 blur-[100px] opacity-40"></div>
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
                    >
                        Our Services
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-6 max-w-2xl mx-auto text-xl text-teal-100"
                    >
                        Comprehensive healthcare solutions tailored to your needs. From rapid delivery to expert consultations.
                    </motion.p>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 space-y-24">

                {/* Service 1: Medication Delivery */}
                <section className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="grid md:grid-cols-2">
                        <div className="p-8 sm:p-12 flex flex-col justify-center order-2 md:order-1">
                            <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-blue-600">
                                <Truck className="w-8 h-8" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Rapid Medication Delivery</h2>
                            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                We understand that when you're unwell, leaving the house is the last thing you want to do. Our core service is bringing the pharmacy to you.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <Clock className="w-6 h-6 text-teal-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Under 2-Hour Delivery</h4>
                                        <p className="text-gray-500 text-sm">Available in select central urban areas for urgent needs.</p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <ShieldCheck className="w-6 h-6 text-teal-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Secure & Discrete</h4>
                                        <p className="text-gray-500 text-sm">All packages are sealed and delivered with privacy in mind.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-blue-50 relative h-64 md:h-auto order-1 md:order-2 flex items-center justify-center">
                            {/* Decorative Abstract Illustration */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-50 opacity-50"></div>
                            <Truck className="w-32 h-32 text-blue-200" />
                        </div>
                    </div>
                </section>

                {/* Service 2: Prescription Management */}
                <section id="prescriptions" className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="grid md:grid-cols-2">
                        <div className="bg-purple-50 relative h-64 md:h-auto flex items-center justify-center">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-pink-50 opacity-50"></div>
                            <Pill className="w-32 h-32 text-purple-200" />
                        </div>
                        <div className="p-8 sm:p-12 flex flex-col justify-center">
                            <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 text-purple-600">
                                <Thermometer className="w-8 h-8" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Prescription Management</h2>
                            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                Managing repeated prescriptions can be a hassle. We streamline the process by connecting directly with your GP and local pharmacist.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <UserCheck className="w-6 h-6 text-teal-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900">GP Integration</h4>
                                        <p className="text-gray-500 text-sm">We verify prescriptions electronically to speed up dispensing.</p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <Clock className="w-6 h-6 text-teal-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Auto-Refills</h4>
                                        <p className="text-gray-500 text-sm">Set up recurring orders so you never run out of trusted medication.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Service 3: Expert Consultation */}
                <section id="consultations" className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="grid md:grid-cols-2">
                        <div className="p-8 sm:p-12 flex flex-col justify-center order-2 md:order-1">
                            <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center mb-6 text-rose-600">
                                <Heart className="w-8 h-8" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Pharmacist Consultations</h2>
                            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                Not sure what you need? Our partner pharmacies offer professional advice for minor ailments, just like walking into a shop.
                            </p>
                            <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100">
                                <h4 className="flex items-center font-bold text-rose-900 mb-2">
                                    <PhoneOutgoing className="w-5 h-5 mr-2" />
                                    Helpline Available
                                </h4>
                                <p className="text-rose-800 text-sm">
                                    Many of our pharmacy partners provide a dedicated callback service for customers who need clarification on dosage or side effects.
                                </p>
                            </div>
                        </div>
                        <div className="bg-rose-50 relative h-64 md:h-auto order-1 md:order-2 flex items-center justify-center">
                            <div className="absolute inset-0 bg-gradient-to-br from-rose-100 to-orange-50 opacity-50"></div>
                            <Heart className="w-32 h-32 text-rose-200" />
                        </div>
                    </div>
                </section>



                {/* Service 4: Vaccinations */}
                <section id="vaccinations" className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="grid md:grid-cols-2">
                        <div className="bg-green-50 relative h-64 md:h-auto flex items-center justify-center">
                            <div className="absolute inset-0 bg-gradient-to-br from-green-100 to-teal-50 opacity-50"></div>
                            <ShieldCheck className="w-32 h-32 text-green-200" />
                        </div>
                        <div className="p-8 sm:p-12 flex flex-col justify-center">
                            <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6 text-green-600">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">Vaccinations</h2>
                            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                Stay protected with our pharmacy-led vaccination services. From annual flu jabs to travel clinics.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <Clock className="w-6 h-6 text-teal-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Walk-in Appointments</h4>
                                        <p className="text-gray-500 text-sm">Many of our pharmacies offer same-day slots for key vaccinations.</p>
                                    </div>
                                </li>
                                <li className="flex items-start">
                                    <UserCheck className="w-6 h-6 text-teal-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900">Certified Professionals</h4>
                                        <p className="text-gray-500 text-sm">Administered by fully trained and accredited pharmacists.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <div className="text-center py-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to use our services?</h2>
                    <div className="flex justify-center gap-4">
                        <Link
                            href="/register"
                            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-teal-600 rounded-full hover:bg-teal-700 shadow-lg shadow-teal-500/30"
                        >
                            Create Account
                        </Link>
                        <Link
                            href="/"
                            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-teal-700 transition-all duration-200 bg-teal-50 border border-teal-200 rounded-full hover:bg-teal-100"
                        >
                            Browse Products
                        </Link>
                    </div>
                </div>

            </div >
        </div >
    );
}
