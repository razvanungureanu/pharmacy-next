"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import {
    Menu, X, ShoppingCart, User,
    Home, HelpCircle, Stethoscope,
    LayoutDashboard, ShoppingBag,
    LogOut, LogIn, UserPlus, Shield
} from "lucide-react";
import Logo from "./Logo";

export default function Navbar() {
    const { user, logout } = useAuth();
    const { totalItems } = useCart();
    const [isOpen, setIsOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const pathname = usePathname();

    // Close dropdowns when path changes
    useEffect(() => {
        setIsOpen(false);
        setIsProfileOpen(false);
    }, [pathname]);

    // Close Profile Dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.profile-dropdown-container')) {
                setIsProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const isActive = (path) => pathname === path;

    const NavLink = ({ href, icon: Icon, children }) => (
        <Link
            href={href}
            className={`
                group flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                ${isActive(href)
                    ? "bg-teal-50 text-teal-700 shadow-sm ring-1 ring-teal-200"
                    : "text-gray-600 hover:bg-gray-50 hover:text-teal-600"}
            `}
        >
            <Icon size={16} className={`transition-transform duration-200 group-hover:scale-110 ${isActive(href) ? "text-teal-600" : "text-gray-400 group-hover:text-teal-500"}`} />
            {children}
        </Link>
    );

    return (
        <nav className="sticky top-0 z-[2000] bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex">
                        <Link href="/" className="flex-shrink-0 flex items-center hover:opacity-80 transition-opacity">
                            <Logo />
                        </Link>
                    </div>

                    <div className="hidden lg:ml-8 lg:flex lg:items-center lg:space-x-2">
                        <NavLink href="/" icon={Home}>Home</NavLink>
                        <NavLink href="/services" icon={Stethoscope}>Services</NavLink>
                        <NavLink href="/how-it-works" icon={HelpCircle}>How it Works</NavLink>

                        {user && (
                            <NavLink href="/orders" icon={ShoppingBag}>My Orders</NavLink>
                        )}
                        {user?.role === 'admin' && (
                            <NavLink href="/admin" icon={LayoutDashboard}>Admin Dashboard</NavLink>
                        )}
                    </div>

                    <div className="hidden lg:ml-6 lg:flex lg:items-center gap-3">
                        <Link href="/cart" className="relative p-2.5 text-gray-500 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-all duration-200 group">
                            <ShoppingCart size={22} className="group-hover:scale-110 transition-transform" />
                            {totalItems > 0 && (
                                <span className="absolute top-1 right-1 inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-rose-500 rounded-full shadow-sm ring-2 ring-white">
                                    {totalItems}
                                </span>
                            )}
                        </Link>

                        <div className="w-px h-8 bg-gray-200 mx-1"></div>

                        {user ? (
                            <div className="flex items-center gap-3">
                                <div className="relative profile-dropdown-container">
                                    <button
                                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                                        className="flex items-center gap-3 group focus:outline-none"
                                    >
                                        <div className="flex flex-col items-end mr-1 cursor-pointer">
                                            <span className="text-sm font-semibold text-gray-800 group-hover:text-teal-700 transition-colors">{user.email?.split('@')[0]}</span>
                                            <span className="text-[10px] font-medium uppercase tracking-wide text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-sm">
                                                {user.role}
                                            </span>
                                        </div>
                                        <div className={`h-10 w-10 rounded-full bg-gradient-to-br from-teal-500 to-emerald-500 p-0.5 shadow-md transition-all duration-200 ${isProfileOpen ? 'ring-2 ring-teal-200 scale-105' : ''}`}>
                                            <div className="h-full w-full rounded-full bg-white flex items-center justify-center">
                                                <User size={20} className="text-teal-600" />
                                            </div>
                                        </div>
                                    </button>

                                    {/* Dropdown Menu */}
                                    {isProfileOpen && (
                                        <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden transform origin-top-right transition-all animate-in fade-in slide-in-from-top-2">
                                            <div className="p-4 border-b border-gray-50 bg-gray-50/50">
                                                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Signed in as</p>
                                                <p className="text-sm font-bold text-gray-900 truncate">{user.email}</p>
                                            </div>
                                            <div className="py-2">
                                                <Link href="/profile" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-700">
                                                    <User size={16} className="mr-3 text-gray-400" /> Manage Account
                                                </Link>
                                                <Link href="/profile?tab=security" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-700">
                                                    <Shield size={16} className="mr-3 text-gray-400" /> Security & Password
                                                </Link>
                                                <Link href="/profile?tab=addresses" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-700">
                                                    <div className="mr-3 text-gray-400"><Menu size={16} /></div> Delivery Addresses
                                                </Link>
                                                <Link href="/orders" className="flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-teal-50 hover:text-teal-700">
                                                    <ShoppingBag size={16} className="mr-3 text-gray-400" /> My Orders
                                                </Link>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <button
                                    onClick={() => logout()}
                                    className="ml-2 bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 px-4 py-2 rounded-full text-sm font-medium transition-all shadow-sm hover:shadow flex items-center gap-2"
                                >
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link
                                    href="/login"
                                    className="text-gray-600 hover:text-teal-600 px-4 py-2 rounded-full text-sm font-medium transition-colors hover:bg-gray-50 flex items-center gap-2"
                                >
                                    <LogIn size={16} /> Login
                                </Link>
                                <Link
                                    href="/register"
                                    className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2"
                                >
                                    <UserPlus size={16} /> Register
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex items-center lg:hidden gap-4">
                        <Link href="/cart" className="relative p-2 text-gray-500">
                            <ShoppingCart size={24} />
                            {totalItems > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-rose-500 rounded-full">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-teal-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-500"
                        >
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg h-screen overflow-y-auto pb-20">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        <Link href="/" className="flex items-center gap-3 px-3 py-4 text-base font-medium text-gray-900 rounded-xl hover:bg-gray-50">
                            <Home className="text-teal-500" /> Home
                        </Link>
                        <Link href="/services" className="flex items-center gap-3 px-3 py-4 text-base font-medium text-gray-900 rounded-xl hover:bg-gray-50">
                            <Stethoscope className="text-teal-500" /> Services
                        </Link>
                        <Link href="/how-it-works" className="flex items-center gap-3 px-3 py-4 text-base font-medium text-gray-900 rounded-xl hover:bg-gray-50">
                            <HelpCircle className="text-teal-500" /> How it Works
                        </Link>

                        {user && (
                            <Link href="/orders" className="flex items-center gap-3 px-3 py-4 text-base font-medium text-gray-900 rounded-xl hover:bg-gray-50">
                                <ShoppingBag className="text-teal-500" /> My Orders
                            </Link>
                        )}
                        {user?.role === 'admin' && (
                            <Link href="/admin" className="flex items-center gap-3 px-3 py-4 text-base font-medium text-gray-900 rounded-xl hover:bg-gray-50">
                                <LayoutDashboard className="text-teal-500" /> Admin Dashboard
                            </Link>
                        )}

                        <div className="border-t border-gray-100 my-2"></div>

                        {!user ? (
                            <div className="p-4 flex flex-col gap-3">
                                <Link href="/login" className="flex items-center justify-center gap-2 w-full px-4 py-3 border border-gray-200 rounded-xl text-base font-medium text-gray-600 hover:bg-gray-50">
                                    <LogIn size={18} /> Login
                                </Link>
                                <Link href="/register" className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-teal-600 rounded-xl text-base font-medium text-white hover:bg-teal-700 shadow-md">
                                    <UserPlus size={18} /> Register
                                </Link>
                            </div>
                        ) : (
                            <div className="p-4">
                                <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                    <div className="h-10 w-10 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold">
                                        {user.email?.[0].toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{user.email}</p>
                                        <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => logout()}
                                    className="flex items-center gap-3 w-full px-3 py-4 text-base font-medium text-rose-600 rounded-xl hover:bg-rose-50"
                                >
                                    <LogOut size={20} /> Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
