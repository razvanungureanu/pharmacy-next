"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { collection, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { Trash2, Shield, User, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import Link from "next/link";
import Modal from "@/components/Modal";

export default function AdminUsersPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [users, setUsers] = useState([]);
    const [loadingData, setLoadingData] = useState(true);
    const [stats, setStats] = useState({ total: 0, admins: 0, customers: 0 });

    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [targetUserId, setTargetUserId] = useState(null);

    useEffect(() => {
        if (!loading) {
            if (!user || user.role !== "admin") {
                router.push("/");
            } else {
                fetchUsers();
            }
        }
    }, [user, loading, router]);

    const fetchUsers = async () => {
        try {
            const querySnapshot = await getDocs(collection(db, "users"));
            const list = querySnapshot.docs.map(d => ({ id: d.id, ...d.data() }));
            setUsers(list);

            // Calc stats
            const admins = list.filter(u => u.role === 'admin').length;
            setStats({
                total: list.length,
                admins: admins,
                customers: list.length - admins
            });
        } catch (error) {
            console.error("Error fetching users:", error);
            toast.error("Failed to load users");
        } finally {
            setLoadingData(false);
        }
    };

    const toggleRole = async (targetUser) => {
        if (targetUser.id === user.uid) {
            toast.error("You cannot change your own role");
            return;
        }

        const newRole = targetUser.role === 'admin' ? 'user' : 'admin';
        try {
            await updateDoc(doc(db, "users", targetUser.id), { role: newRole });
            toast.success(`User ${targetUser.email} is now a ${newRole}`);
            fetchUsers();
        } catch (e) {
            toast.error("Failed to update role");
        }
    };

    const handleDelete = async () => {
        if (!targetUserId) return;
        if (targetUserId === user.uid) {
            toast.error("You cannot delete yourself");
            return;
        }

        try {
            await deleteDoc(doc(db, "users", targetUserId));
            toast.success("User deleted (Database record only)");
            fetchUsers();
        } catch (e) {
            toast.error("Failed to delete user");
        } finally {
            setDeleteModalOpen(false);
            setTargetUserId(null);
        }
    };

    if (loading || loadingData) return <div className="p-8 text-center">Loading Users...</div>;

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center mb-8">
                <Link href="/admin" className="mr-4 p-2 rounded-full hover:bg-gray-100 text-gray-500">
                    <ArrowLeft size={24} />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
                    <p className="text-sm text-gray-500">Manage customer accounts and admin privileges.</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <p className="text-sm text-gray-500 font-medium uppercase">Total Users</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.total}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <p className="text-sm text-gray-500 font-medium uppercase">Customers</p>
                    <p className="text-3xl font-bold text-teal-600 mt-2">{stats.customers}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                    <p className="text-sm text-gray-500 font-medium uppercase">Admins</p>
                    <p className="text-3xl font-bold text-purple-600 mt-2">{stats.admins}</p>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-white shadow-sm ring-1 ring-gray-900/5 rounded-xl overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</th>
                            <th className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {users.map((u) => (
                            <tr key={u.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="h-10 w-10 flex-shrink-0 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 font-bold">
                                            {u.email?.[0].toUpperCase()}
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-medium text-gray-900">{u.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${u.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-green-100 text-green-800'
                                        }`}>
                                        {u.role === 'admin' ? <Shield size={12} className="mr-1" /> : <User size={12} className="mr-1" />}
                                        {u.role || 'user'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                                    {u.id.slice(0, 8)}...
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    {u.id !== user.uid && (
                                        <div className="flex justify-end gap-3">
                                            <button
                                                onClick={() => toggleRole(u)}
                                                className="text-teal-600 hover:text-teal-900 text-xs border border-teal-200 px-2 py-1 rounded hover:bg-teal-50"
                                            >
                                                {u.role === 'admin' ? 'Demote' : 'Promote'}
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setTargetUserId(u.id);
                                                    setDeleteModalOpen(true);
                                                }}
                                                className="text-rose-600 hover:text-rose-900"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                title="Delete User"
                message="Are you sure? This will remove the user's data record. Note: This does not delete their authentication login credentials (which requires backend access)."
                onConfirm={handleDelete}
                confirmText="Delete User Data"
                confirmStyle="bg-rose-600 hover:bg-rose-700"
            />
        </div>
    );
}
