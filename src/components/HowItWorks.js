"use client";
import { Map, ShoppingBag, Truck } from "lucide-react";
import { motion } from "framer-motion";

const steps = [
    {
        title: "1. Locate Pharmacy",
        description: "Search for pharmacies near you or filter by product availability.",
        icon: Map,
        color: "bg-teal-100 text-teal-600",
    },
    {
        title: "2. Build Your Cart",
        description: "Select your prescription or over-the-counter medications.",
        icon: ShoppingBag,
        color: "bg-blue-100 text-blue-600",
    },
    {
        title: "3. Fast Delivery",
        description: "Receive your order at your doorstep in as little as 2 hours.",
        icon: Truck,
        color: "bg-rose-100 text-rose-600",
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">Simple Process</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        How PharmaConnect Works
                    </p>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-200 -z-10"></div>

                    {steps.map((step, index) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="relative flex flex-col items-center text-center"
                        >
                            <div className={`w-24 h-24 rounded-full flex items-center justify-center ${step.color} shadow-lg mb-6 z-10 bg-white border-4 border-white`}>
                                <step.icon className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                            <p className="text-gray-500 max-w-xs">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
