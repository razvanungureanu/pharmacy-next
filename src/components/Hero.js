"use client";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
    const scrollToMap = () => {
        const mapElement = document.getElementById("pharmacy-map");
        if (mapElement) {
            mapElement.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <div className="relative overflow-hidden bg-white">
            {/* Background Decor */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-teal-50 blur-[100px] opacity-70 animate-pulse"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-rose-50 blur-[120px] opacity-60"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-32 sm:pb-40">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-teal-100/50 text-teal-700 text-sm font-semibold tracking-wide mb-6 border border-teal-200">
                            Trusted by 10,000+ Patients
                        </span>
                        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-gray-900 mb-8 leading-[1.1]">
                            Healthcare at your <br className="hidden sm:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-teal-400">
                                Doorstep
                            </span>
                        </h1>
                        <p className="mt-6 text-xl text-gray-600 mb-10 leading-relaxed">
                            Connect with top-rated local pharmacies, order prescriptions instantly, and get them delivered to your home with care.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                            <button
                                onClick={scrollToMap}
                                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-teal-600 rounded-full hover:bg-teal-700 hover:shadow-lg hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
                            >
                                Find Pharmacies Nearby
                                <MapPin className="ml-2 -mr-1 w-5 h-5 group-hover:animate-bounce" />
                            </button>
                            <Link
                                href="/services"
                                className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-gray-700 transition-all duration-200 bg-white border border-gray-200 rounded-full hover:bg-gray-50 hover:text-teal-600 hover:border-teal-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200"
                            >
                                View Services <ArrowRight className="ml-2 -mr-1 w-5 h-5" />
                            </Link>
                        </div>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
                        className="flex-1 w-full max-w-lg lg:max-w-none relative"
                    >
                        <div className="relative z-10 w-full h-auto rounded-3xl overflow-hidden shadow-2xl shadow-teal-500/20 transform hover:scale-[1.02] transition-transform duration-500">
                            <img
                                src="/hero_pharmacy_3d.png"
                                alt="Pharmacy Delivery Illustration"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Decorative blob behind image */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-teal-200 to-teal-50 rounded-full blur-3xl opacity-30 -z-10 animate-pulse"></div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
