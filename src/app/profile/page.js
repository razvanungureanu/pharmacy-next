"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
    User, Shield, MapPin, CreditCard,
    Save, Plus, Trash2, CheckCircle, AlertTriangle
} from "lucide-react";
import toast from "react-hot-toast";

export default function ProfilePage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();

    // Tab state (default to 'profile' or query param)
    const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'profile');

    // Form States
    const [userData, setUserData] = useState({ firstName: '', lastName: '', phone: '' });
    const [addresses, setAddresses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!loading && !user) router.push('/login');
        if (user) {
            fetchUserData();
        }
    }, [user, loading, router]);

    // Sync tab with URL if it changes
    useEffect(() => {
        const tab = searchParams.get('tab');
        if (tab) setActiveTab(tab);
    }, [searchParams]);

    const fetchUserData = async () => {
        try {
            const docRef = doc(db, "users", user.uid);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                const data = docSnap.data();
                setUserData({
                    firstName: data.firstName || '',
                    lastName: data.lastName || '',
                    phone: data.phone || ''
                });
                setAddresses(data.addresses || []);
            }
        } catch (error) {
            console.error("Error fetching user data:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSaveProfile = async () => {
        try {
            await updateDoc(doc(db, "users", user.uid), userData);
            toast.success("Profile updated successfully");
        } catch (error) {
            toast.error("Failed to update profile");
        }
    };

    // --- Tab Components ---

    const ProfileTab = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                    <input
                        type="text"
                        value={userData.firstName}
                        onChange={(e) => setUserData({ ...userData, firstName: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input
                        type="text"
                        value={userData.lastName}
                        onChange={(e) => setUserData({ ...userData, lastName: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                    />
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input
                        type="email"
                        value={user?.email}
                        disabled
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed"
                    />
                    <p className="mt-1 text-xs text-gray-400">Email cannot be changed directly.</p>
                </div>
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                        type="tel"
                        value={userData.phone}
                        onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 outline-none"
                        placeholder="+44 7700 900000"
                    />
                </div>
            </div>
            <div className="flex justify-end pt-4">
                <button
                    onClick={handleSaveProfile}
                    className="flex items-center bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 transition-colors"
                >
                    <Save size={18} className="mr-2" /> Save Changes
                </button>
            </div>
        </div>
    );

    const SecurityTab = () => (
        <div className="space-y-6">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={20} />
                <div>
                    <h4 className="font-medium text-amber-900">Change Password</h4>
                    <p className="text-sm text-amber-800 mt-1">
                        For security reasons, please use the "Forgot Password" functionality on the login page to reset your password via email verification.
                    </p>
                </div>
            </div>

            <div className="border-t border-gray-100 pt-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Login Activity</h3>
                <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-500">
                    <p>Current Session: <span className="text-green-600 font-medium">Active now</span></p>
                    <p className="mt-1">Last Login: {new Date().toLocaleDateString()}</p>
                </div>
            </div>
        </div>
    );

    const AddressesTab = () => (
        <div className="space-y-6">
            {addresses.length === 0 ? (
                <div className="text-center py-10 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
                    <MapPin className="mx-auto h-10 w-10 text-gray-300 mb-2" />
                    <p className="text-gray-500">No addresses saved yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {addresses.map((addr, idx) => (
                        <div key={idx} className="border border-gray-200 rounded-xl p-4 relative group hover:border-teal-200 transition-colors">
                            <h4 className="font-bold text-gray-900">{addr.label || 'Home'}</h4>
                            <p className="text-sm text-gray-600 mt-1">{addr.street}</p>
                            <p className="text-sm text-gray-600">{addr.city}, {addr.postcode}</p>
                            <button className="absolute top-4 right-4 text-gray-400 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <button className="w-full py-3 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 font-medium hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50 transition-all flex items-center justify-center gap-2">
                <Plus size={20} /> Add New Address
            </button>
        </div>
    );

    const PaymentsTab = () => (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl p-6 shadow-lg max-w-sm relative overflow-hidden">
                <div className="relative z-10">
                    <p className="text-gray-400 text-xs uppercase tracking-wider mb-8">Mastercard</p>
                    <p className="font-mono text-xl tracking-widest mb-4">**** **** **** 4242</p>
                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-[10px] text-gray-400 uppercase">Card Holder</p>
                            <p className="text-sm font-medium">{userData.firstName || 'User'} {userData.lastName || 'Name'}</p>
                        </div>
                        <p className="text-sm font-medium">12/28</p>
                    </div>
                </div>
                <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            </div>

            <button className="mt-4 flex items-center text-teal-600 font-medium hover:text-teal-800">
                <Plus size={18} className="mr-1" /> Add Payment Method
            </button>
        </div>
    );

    // --- Main Render ---

    if (loading || isLoading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-t-2 border-teal-500"></div></div>;

    const navItems = [
        { id: 'profile', label: 'My Profile', icon: User },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'addresses', label: 'Addresses', icon: MapPin },
        { id: 'payments', label: 'Payment Methods', icon: CreditCard },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Account Settings</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Nav */}
                <div className="w-full lg:w-64 flex-shrink-0">
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex items-center gap-3 px-4 py-4 text-left font-medium transition-colors border-l-4 ${activeTab === item.id
                                        ? 'bg-teal-50 text-teal-700 border-teal-500'
                                        : 'text-gray-600 hover:bg-gray-50 border-transparent'
                                    }`}
                            >
                                <item.icon size={18} />
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 lg:p-8 min-h-[500px]">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2 capitalize">
                        {activeTab.replace('-', ' ')}
                    </h2>

                    {activeTab === 'profile' && <ProfileTab />}
                    {activeTab === 'security' && <SecurityTab />}
                    {activeTab === 'addresses' && <AddressesTab />}
                    {activeTab === 'payments' && <PaymentsTab />}
                </div>
            </div>
        </div>
    );
}
