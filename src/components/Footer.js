import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200 mt-auto">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {/* Column 1: About us */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">About us</h3>
                        <ul className="space-y-3">
                            <li><Link href="/about/story" className="text-base text-gray-500 hover:text-teal-600">Our Story</Link></li>
                            <li><Link href="/about/careers" className="text-base text-gray-500 hover:text-teal-600">Careers</Link></li>
                            <li><Link href="/about/sustainability" className="text-base text-gray-500 hover:text-teal-600">Sustainability</Link></li>
                            <li><Link href="/about/newsroom" className="text-base text-gray-500 hover:text-teal-600">Newsroom</Link></li>
                        </ul>
                    </div>

                    {/* Column 2: Our services */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Our services</h3>
                        <ul className="space-y-3">
                            <li><Link href="/services/prescriptions" className="text-base text-gray-500 hover:text-teal-600">Prescriptions</Link></li>
                            <li><Link href="/services/health-checks" className="text-base text-gray-500 hover:text-teal-600">Health Checks</Link></li>
                            <li><Link href="/services/vaccinations" className="text-base text-gray-500 hover:text-teal-600">Vaccinations</Link></li>
                            <li><Link href="/services/advice" className="text-base text-gray-500 hover:text-teal-600">Advice & Support</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Partnerships and media */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Partnerships and media</h3>
                        <ul className="space-y-3">
                            <li><Link href="/partners/affiliate" className="text-base text-gray-500 hover:text-teal-600">Affiliate Program</Link></li>
                            <li><Link href="/partners/media" className="text-base text-gray-500 hover:text-teal-600">Media Enquiries</Link></li>
                            <li><Link href="/partners/suppliers" className="text-base text-gray-500 hover:text-teal-600">Suppliers</Link></li>
                            <li><Link href="/partners/investors" className="text-base text-gray-500 hover:text-teal-600">Investor Relations</Link></li>
                        </ul>
                    </div>

                    {/* Column 4: Online purchases */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 tracking-wider uppercase mb-4">Online purchases</h3>
                        <ul className="space-y-3">
                            <li><Link href="/help/delivery" className="text-base text-gray-500 hover:text-teal-600">Delivery Information</Link></li>
                            <li><Link href="/help/returns" className="text-base text-gray-500 hover:text-teal-600">Returns Policy</Link></li>
                            <li><Link href="/orders" className="text-base text-gray-500 hover:text-teal-600">Track Order</Link></li>
                            <li><Link href="/help" className="text-base text-gray-500 hover:text-teal-600">Help Center</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-200 pt-8 md:flex md:items-center md:justify-between">
                    <div className="flex space-x-6 md:order-2">
                        <Link href="#" className="text-gray-400 hover:text-gray-500">
                            <span className="sr-only">Facebook</span>
                            <Facebook size={20} />
                        </Link>
                        <Link href="#" className="text-gray-400 hover:text-gray-500">
                            <span className="sr-only">Twitter</span>
                            <Twitter size={20} />
                        </Link>
                        <Link href="#" className="text-gray-400 hover:text-gray-500">
                            <span className="sr-only">Instagram</span>
                            <Instagram size={20} />
                        </Link>
                    </div>
                    <p className="mt-8 text-base text-gray-400 md:mt-0 md:order-1">
                        &copy; 2026 Community Pharmacies Platform. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
