"use client";
import { useEffect, useState, use } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs, query, where, deleteDoc, doc, getDoc } from "firebase/firestore";
import Link from "next/link";
import { ArrowLeft, Trash2, Plus } from "lucide-react";
import toast from "react-hot-toast";
import Modal from "@/components/Modal";

export default function PharmacyInventoryPage({ params }) {
    const resolvedParams = use(params);
    const pharmacyId = resolvedParams.id;

    const [products, setProducts] = useState([]);
    const [pharmacyName, setPharmacyName] = useState("");
    const [newProduct, setNewProduct] = useState({
        name: "",
        category: "Prescription",
        price: "",
        dosage: "",
        stock: "",
        expiryDate: ""
    });

    // Modal State
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);

    useEffect(() => {
        fetchPharmacyDetails();
        fetchProducts();
    }, [pharmacyId]);

    const fetchPharmacyDetails = async () => {
        try {
            const docRef = doc(db, "pharmacies", pharmacyId);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                setPharmacyName(docSnap.data().name);
            }
        } catch (e) {
            console.error("Error fetching pharmacy:", e);
        }
    };

    const fetchProducts = async () => {
        try {
            const q = query(collection(db, "products"), where("pharmacyId", "==", pharmacyId));
            const querySnapshot = await getDocs(q);
            const list = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setProducts(list);
        } catch (e) {
            toast.error("Failed to load products");
        }
    };

    const handleInputChange = (e) => {
        setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await addDoc(collection(db, "products"), {
                ...newProduct,
                pharmacyId,
                price: parseFloat(newProduct.price),
                stock: parseInt(newProduct.stock),
                quantity: parseInt(newProduct.stock)
            });
            setNewProduct({ name: "", category: "Prescription", price: "", dosage: "", stock: "", expiryDate: "" });
            toast.success("Product added successfully");
            fetchProducts();
        } catch (error) {
            console.error("Error adding product: ", error);
            toast.error("Error adding product");
        }
    };

    const handleDeleteProduct = async () => {
        if (!productToDelete) return;
        try {
            await deleteDoc(doc(db, "products", productToDelete));
            toast.success("Product deleted");
            fetchProducts();
        } catch (e) {
            console.error(e);
            toast.error("Failed to delete product");
        } finally {
            setIsDeleteModalOpen(false);
            setProductToDelete(null);
        }
    }

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-6">
            <div className="mb-6">
                <Link href="/admin" className="text-teal-600 hover:text-teal-800 flex items-center mb-4 transition-colors">
                    <ArrowLeft size={16} className="mr-1" /> Back to Pharmacies
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Inventory: {pharmacyName}</h1>
            </div>

            {/* List Products */}
            <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-10">
                <ul role="list" className="divide-y divide-gray-200">
                    {products.length === 0 && <li className="px-4 py-4 text-center text-gray-500">No products found. Add one below.</li>}
                    {products.map((product) => (
                        <li key={product.id} className="px-4 py-4 sm:px-6 hover:bg-gray-50 flex justify-between items-center transition-colors">
                            <div>
                                <h3 className="text-lg font-medium text-gray-900">{product.name}</h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    {product.category} | {product.dosage} | Stock: <span className="font-bold text-gray-800">{product.stock}</span>
                                </p>
                                <p className="text-sm text-gray-500">Expires: {product.expiryDate} | Price: ${product.price}</p>
                            </div>
                            <button
                                onClick={() => {
                                    setProductToDelete(product.id);
                                    setIsDeleteModalOpen(true);
                                }}
                                className="text-rose-500 hover:text-rose-700 p-2 transition-colors"
                            >
                                <Trash2 size={20} />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Add Product Form */}
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4 flex items-center">
                    <Plus size={20} className="mr-2" /> Add New Product
                </h3>
                <form onSubmit={handleAddProduct} className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                    <div className="sm:col-span-3">
                        <label className="block text-sm font-medium text-gray-700">Product Name</label>
                        <input type="text" name="name" required value={newProduct.name} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border" />
                    </div>

                    <div className="sm:col-span-3">
                        <label className="block text-sm font-medium text-gray-700">Category</label>
                        <select name="category" value={newProduct.category} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border">
                            <option>Prescription</option>
                            <option>Over-the-counter</option>
                            <option>Wellness</option>
                        </select>
                    </div>

                    <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Price ($)</label>
                        <input type="number" step="0.01" name="price" required value={newProduct.price} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border" />
                    </div>

                    <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Stock Quantity</label>
                        <input type="number" name="stock" required value={newProduct.stock} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border" />
                    </div>

                    <div className="sm:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Dosage</label>
                        <input type="text" name="dosage" placeholder="e.g. 500mg" required value={newProduct.dosage} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border" />
                    </div>

                    <div className="sm:col-span-3">
                        <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                        <input type="date" name="expiryDate" required value={newProduct.expiryDate} onChange={handleInputChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 sm:text-sm p-2 border" />
                    </div>

                    <div className="sm:col-span-6">
                        <button type="submit" className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors">
                            Add Product to Inventory
                        </button>
                    </div>
                </form>
            </div>

            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete Product"
                message="Are you sure you want to remove this product from the inventory?"
                onConfirm={handleDeleteProduct}
                confirmText="Delete"
                confirmStyle="bg-rose-600 hover:bg-rose-700"
            />
        </div>
    );
}
