"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    Users, Package, Building2, TrendingUp,
    ArrowRight, Activity, DollarSign, Database
} from "lucide-react";
import { seedDatabase } from "@/lib/seedData";
import toast from "react-hot-toast";
import Modal from "@/components/Modal";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

// Mock data generator for charts
const generateMockData = (days = 7) => {
    return Array.from({ length: days }, (_, i) => ({
        name: `Day ${i + 1}`,
        revenue: Math.floor(Math.random() * 500) + 100,
        orders: Math.floor(Math.random() * 10) + 1,
        users: Math.floor(Math.random() * 5),
    }));
};

export default function AdminDashboard() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [stats, setStats] = useState({
        users: 0,
        orders: 0,
        pharmacies: 0,
        revenue: 0
    });
    const [chartData, setChartData] = useState([]);
    const [loadingStats, setLoadingStats] = useState(true);
    const [seedModalOpen, setSeedModalOpen] = useState(false);

    useEffect(() => {
        if (!loading) {
            if (!user || user.role !== "admin") {
                router.push("/");
            } else {
                fetchStats();
            }
        }
    }, [user, loading, router]);

    const fetchStats = async () => {
        try {
            // Parallel fetch for speed
            const [usersSnap, ordersSnap, pharmaciesSnap] = await Promise.all([
                getDocs(collection(db, "users")),
                getDocs(collection(db, "orders")),
                getDocs(collection(db, "pharmacies"))
            ]);

            // Calculate mock revenue from orders (assuming some value if not present, or summing totals)
            const totalRevenue = ordersSnap.docs.reduce((acc, doc) => acc + (doc.data().total || 0), 0);

            setStats({
                users: usersSnap.size,
                orders: ordersSnap.size,
                pharmacies: pharmaciesSnap.size,
                revenue: totalRevenue
            });
            setChartData(generateMockData());
        } catch (error) {
            console.error("Error fetching stats:", error);
            // toast.error("Failed to load statistics");
        } finally {
            setLoadingStats(false);
        }
    };

    const handleSeed = async () => {
        try {
            const result = await seedDatabase();
            toast.success(result.message);
            fetchStats(); // Refresh stats
        } catch (e) {
            toast.error(e.message);
        } finally {
            setSeedModalOpen(false);
        }
    };

    if (loading || loadingStats) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-teal-500"></div>
            </div>
        );
    }

    const StatCard = ({ title, value, icon: Icon, color, prefix = "", dataKey, chartColor }) => (
        <div className="bg-white overflow-hidden rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative">
            <div className="p-6 pb-0">
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <div className={`flex-shrink-0 p-3 rounded-lg ${color}`}>
                            <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="ml-5">
                            <p className="text-sm font-medium text-gray-500 truncate">{title}</p>
                            <p className="text-2xl font-bold text-gray-900">{prefix}{value.toLocaleString()}</p>
                        </div>
                    </div>
                    {/* Tiny trend indicator */}
                    <div className="flex items-center text-sm text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                        <TrendingUp size={14} className="mr-1" />
                        <span>+12%</span>
                    </div>
                </div>
            </div>
            {/* Sparkline Chart at bottom */}
            <div className="h-16 mt-4">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id={`color${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={chartColor} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Area
                            type="monotone"
                            dataKey={dataKey}
                            stroke={chartColor}
                            fillOpacity={1}
                            fill={`url(#color${dataKey})`}
                            strokeWidth={2}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );

    const LinkCard = ({ title, description, href, icon: Icon, colorClass }) => (
        <Link
            href={href}
            className="group relative bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all hover:border-teal-100"
        >
            <div className={`inline-flex p-3 rounded-lg ${colorClass} mb-4 group-hover:scale-110 transition-transform`}>
                <Icon size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-teal-700 transition-colors">
                {title}
            </h3>
            <p className="text-sm text-gray-500 mb-4 h-10">
                {description}
            </p>
            <div className="flex items-center text-sm font-medium text-teal-600 group-hover:translate-x-1 transition-transform">
                Go to {title} <ArrowRight size={16} className="ml-1" />
            </div>
        </Link>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                    <p className="mt-1 text-sm text-gray-500">Overview of system performance and management.</p>
                </div>
                <button
                    onClick={() => setSeedModalOpen(true)}
                    className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-all"
                >
                    <Database size={16} className="mr-2 text-gray-400" /> Seed Database
                </button>
            </div>

            {/* Statistics Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-10">
                <StatCard
                    title="Total Revenue"
                    value={stats.revenue}
                    icon={DollarSign}
                    color="bg-emerald-500"
                    prefix="$"
                    dataKey="revenue"
                    chartColor="#10b981"
                />
                <StatCard
                    title="Active Pharmacies"
                    value={stats.pharmacies}
                    icon={Building2}
                    color="bg-blue-500"
                    dataKey="orders" // Reuse random data for demo
                    chartColor="#3b82f6"
                />
                <StatCard
                    title="Registered Users"
                    value={stats.users}
                    icon={Users}
                    color="bg-indigo-500"
                    dataKey="users"
                    chartColor="#6366f1"
                />
                <StatCard
                    title="Total Orders"
                    value={stats.orders}
                    icon={Package}
                    color="bg-violet-500"
                    dataKey="orders"
                    chartColor="#8b5cf6"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                {/* Main Chart Section */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue Overview</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} prefix="$" />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="revenue" stroke="#14b8a6" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Secondary Chart / Quick Stats */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Orders by Day</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} hide />
                                <Tooltip
                                    cursor={{ fill: '#f3f4f6' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="orders" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-6">Management Sections</h2>

            {/* Navigation Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <LinkCard
                    title="Pharmacies"
                    description="Manage pharmacy listings, add new locations, and control inventory stocks."
                    href="/admin/pharmacies"
                    icon={Building2}
                    colorClass="bg-blue-50 text-blue-600"
                />
                <LinkCard
                    title="Orders"
                    description="View customer orders, update delivery status, and track fulfillment."
                    href="/admin/orders"
                    icon={Package}
                    colorClass="bg-violet-50 text-violet-600"
                />
                <LinkCard
                    title="Users"
                    description="Manage customer accounts, assign admin roles, and view user directory."
                    href="/admin/users"
                    icon={Users}
                    colorClass="bg-indigo-50 text-indigo-600"
                />
            </div>

            {/* Seed Modal */}
            <Modal
                isOpen={seedModalOpen}
                onClose={() => setSeedModalOpen(false)}
                title="Seed Database"
                message="This will add sample UK data (Pharmacies & Products) to your database. This action adds data but does not delete existing data. Continue?"
                onConfirm={handleSeed}
                confirmText="Yes, Seed Data"
                confirmStyle="bg-teal-600 hover:bg-teal-700"
            />
        </div>
    );
}
