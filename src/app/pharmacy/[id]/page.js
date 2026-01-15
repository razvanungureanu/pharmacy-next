"use client";
import { useEffect, useState, use } from "react";
import { db } from "@/lib/firebase";
import { collection, query, where, getDocs, doc, getDoc } from "firebase/firestore";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Package, Info, Plus, Minus, ArrowLeft, Search } from "lucide-react";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function PharmacyPage({ params }) {
    const resolvedParams = use(params);
    const { id } = resolvedParams;

    const [pharmacy, setPharmacy] = useState(null);
    const [products, setProducts] = useState([]);
    const { addToCart } = useCart();
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState(""); // Moved to top level

    const [quantities, setQuantities] = useState({});

    useEffect(() => {
        const fetchPharmacyAndProducts = async () => {
            try {
                // Fetch Pharmacy
                const pharmDoc = await getDoc(doc(db, "pharmacies", id));
                if (pharmDoc.exists()) {
                    setPharmacy({ id: pharmDoc.id, ...pharmDoc.data() });
                }

                // Fetch Products
                const q = query(collection(db, "products"), where("pharmacyId", "==", id));
                const querySnapshot = await getDocs(q);
                const productsList = querySnapshot.docs.map(d => ({ id: d.id, ...d.data() }));
                setProducts(productsList);

                // Init quantities
                const initialQuantities = {};
                productsList.forEach(p => initialQuantities[p.id] = 1);
                setQuantities(initialQuantities);
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setLoading(false);
            }
        };
        if (id) {
            fetchPharmacyAndProducts();
        }
    }, [id]);

    const updateQuantity = (productId, delta) => {
        setQuantities(prev => ({
            ...prev,
            [productId]: Math.max(1, (prev[productId] || 1) + delta)
        }));
    };

    const handleAddToCart = (product) => {
        const qty = quantities[product.id] || 1;
        addToCart(product, qty, { id, name: pharmacy.name });
        toast.success(`Added ${qty} x ${product.name} to cart`);

        // Reset quantity
        setQuantities(prev => ({ ...prev, [product.id]: 1 }));
    };

    if (loading) return (
        <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
        </div>
    );
    if (!pharmacy) return <div className="text-center p-10">Pharmacy not found</div>;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    // Derived state for filtering
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Link href="/" className="inline-flex items-center text-teal-600 hover:text-teal-800 mb-6 transition-colors font-medium group">
                <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Map
            </Link>

            <div className="bg-gradient-to-br from-teal-800 to-teal-600 rounded-3xl p-8 mb-10 shadow-xl text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-4xl font-extrabold mb-2">{pharmacy.name}</h1>
                    <p className="text-teal-100 flex items-center text-lg">
                        <span className="opacity-80">{pharmacy.address}</span>
                    </p>
                    <p className="text-teal-200 mt-2">{pharmacy.contact}</p>
                </div>
                <div className="absolute top-0 right-0 -mr-10 -mt-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
            </div>

            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Available Products</h2>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none w-64 transition-all"
                    />
                </div>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                <AnimatePresence>
                    {filteredProducts.map((product) => (
                        <motion.div
                            key={product.id}
                            variants={item}
                            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-teal-100 transition-all duration-300 group flex flex-col"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <span className="inline-block px-2 py-1 text-xs font-semibold tracking-wide text-teal-600 bg-teal-50 rounded-md mb-2">
                                        {product.category}
                                    </span>
                                    <h3 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
                                    <p className="text-sm text-gray-500">{product.dosage}</p>
                                </div>
                                <div className="mt-1 text-xs text-gray-400">
                                    Expires: {product.expiryDate}
                                </div>

                                <div className="mt-6 flex justify-between items-end">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">Price</p>
                                        <p className="text-2xl font-bold text-gray-900">${product.price}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className={`text-sm font-medium ${product.stock > 0 ? 'text-teal-600' : 'text-rose-500'}`}>
                                            {product.stock > 0 ? `${product.stock} Available` : 'Out of Stock'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6">
                                {product.stock > 0 ? (
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-center border border-gray-200 rounded-lg p-1">
                                            <button
                                                onClick={() => updateQuantity(product.id, -1)}
                                                className="p-2 text-gray-500 hover:text-teal-600 hover:bg-teal-50 rounded-md transition-colors"
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <span className="flex-1 text-center font-bold text-gray-900 w-12">
                                                {quantities[product.id] || 1}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(product.id, 1)}
                                                disabled={(quantities[product.id] || 1) >= product.stock}
                                                className="p-2 text-gray-500 hover:text-teal-600 hover:bg-teal-50 rounded-md transition-colors disabled:opacity-50"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => {
                                                const qty = quantities[product.id] || 1;
                                                addToCart(product, qty);
                                                toast.success(`Added ${qty} x ${product.name} to cart`);
                                            }}
                                            className="w-full flex items-center justify-center rounded-xl bg-teal-600 px-4 py-3 text-sm font-bold text-white shadow-sm hover:bg-teal-700 hover:shadow-md transition-all active:scale-95"
                                        >
                                            <ShoppingCart size={18} className="mr-2" /> Add to Cart
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        disabled
                                        className="w-full flex items-center justify-center rounded-xl bg-gray-100 px-4 py-3 text-sm font-bold text-gray-400 cursor-not-allowed"
                                    >
                                        Unavailable
                                    </button>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {products.length === 0 && (
                <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
                    <p className="text-gray-500 text-lg">No products found for this pharmacy.</p>
                </div>
            )}
        </div>
    );
}
