"use client";
import { Truck, ShieldCheck, Heart, Clock } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        name: "Fast Delivery",
        description: "Get your essential medications delivered to your doorstep in under 2 hours.",
        icon: Truck,
        color: "bg-blue-50 text-blue-600",
    },
    {
        name: "Trusted Pharmacies",
        description: "All our partners are verified, licensed community pharmacies you can trust.",
        icon: ShieldCheck,
        color: "bg-teal-50 text-teal-600",
    },
    {
        name: "Expert Care",
        description: "Connect directly with pharmacists for consultations and health advice.",
        icon: Heart,
        color: "bg-rose-50 text-rose-600",
    },
    {
        name: "24/7 Availability",
        description: "Order anytime, anywhere. Our platform is always open for your needs.",
        icon: Clock,
        color: "bg-purple-50 text-purple-600",
    },
];

export default function ServicesSection() {
    return (
        <section id="services" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">Why Choose Us</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        A better way to manage your health
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                        We bridge the gap between you and your local pharmacy, making healthcare accessible, fast, and secure.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => {
                        return (
                            <motion.div
                                key={feature.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-teal-500 rounded-2xl hover:bg-gray-50 transition-colors"
                            >
                                <div>
                                    <span className={`rounded-xl inline-flex p-3 ring-4 ring-white ${feature.color}`}>
                                        <feature.icon className="h-6 w-6" aria-hidden="true" />
                                    </span>
                                </div>
                                <div className="mt-8">
                                    <h3 className="text-lg font-medium">
                                        <span className="absolute inset-0" aria-hidden="true" />
                                        {feature.name}
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-500">
                                        {feature.description}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
