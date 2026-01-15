"use client";
import { useState } from "react";
import { Search, MapPin, Filter, Pill, Stethoscope } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SearchComponent({ onSearch }) {
    const [productQuery, setProductQuery] = useState("");
    const [locationQuery, setLocationQuery] = useState("");
    const [filters, setFilters] = useState({
        prescription: true,
        otc: true,
    });
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch({ productQuery, locationQuery, filters });
    };

    return (
        <div className="w-full max-w-4xl mx-auto -mt-8 relative z-30 px-4">
            <motion.form
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                onSubmit={handleSearch}
                className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 sm:p-6"
            >
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400 group-focus-within:text-teal-500 transition-colors" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-4 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                            placeholder="Search medications (e.g. Ibuprofen)"
                            value={productQuery}
                            onChange={(e) => setProductQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex-1 relative group">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <MapPin className="h-5 w-5 text-gray-400 group-focus-within:text-teal-500 transition-colors" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-10 pr-3 py-4 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                            placeholder="Location (e.g. London, Manchester)"
                            value={locationQuery}
                            onChange={(e) => setLocationQuery(e.target.value)}
                        />
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsExpanded(!isExpanded)}
                        className={`p-4 rounded-xl border transition-colors flex items-center justify-center ${isExpanded
                                ? "bg-teal-50 border-teal-200 text-teal-700"
                                : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                            }`}
                    >
                        <Filter className="h-5 w-5" />
                    </button>

                    <button
                        type="submit"
                        className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-teal-500/30 transition-all hover:-translate-y-0.5"
                    >
                        Search
                    </button>
                </div>

                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0, marginTop: 0 }}
                            animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                            exit={{ height: 0, opacity: 0, marginTop: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-4">
                                <label className="flex items-center gap-2 cursor-pointer select-none px-4 py-2 rounded-lg bg-green-50 border border-green-100 hover:bg-green-100 transition-colors">
                                    <input
                                        type="checkbox"
                                        checked={filters.otc}
                                        onChange={(e) => setFilters({ ...filters, otc: e.target.checked })}
                                        className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500 border-gray-300"
                                    />
                                    <Pill className="h-4 w-4 text-green-600" />
                                    <span className="text-sm font-medium text-green-800">Over-the-Counter</span>
                                </label>

                                <label className="flex items-center gap-2 cursor-pointer select-none px-4 py-2 rounded-lg bg-purple-50 border border-purple-100 hover:bg-purple-100 transition-colors">
                                    <input
                                        type="checkbox"
                                        checked={filters.prescription}
                                        onChange={(e) => setFilters({ ...filters, prescription: e.target.checked })}
                                        className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500 border-gray-300"
                                    />
                                    <Stethoscope className="h-4 w-4 text-purple-600" />
                                    <span className="text-sm font-medium text-purple-800">Prescription Only</span>
                                </label>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.form>
        </div>
    );
}
