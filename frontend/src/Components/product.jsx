import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { SpinnerDiamond } from 'spinners-react';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('http://localhost:8000/api/product');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setProducts(data);
            }
            catch (error) {
                console.log("Error fetching products:", error);
            }
        }
        fetchProducts().finally(() => setLoading(false));
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
                        Our Menu
                    </h1>
                    <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
                        Discover our delicious selection of carefully crafted dishes
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                {loading ? (
                    <div className="flex flex-col justify-center items-center h-64">
                        <SpinnerDiamond size={80} thickness={120} speed={120} color="#f59e0b" />
                        <p className="text-lg text-gray-600 mt-4 font-medium">Loading delicious food...</p>
                    </div>
                ) : (
                    <>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">Featured Dishes</h2>
                            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-red-500 mx-auto rounded-full"></div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                            {products.map(product => (
                                <div
                                    key={product._id}
                                    className="group bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-gray-100"
                                >
                                    {/* Image Container */}
                                    <div className="relative overflow-hidden">
                                        <img
                                            className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                                            src={product.image}
                                            alt={product.name}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                        {/* Stock Badge */}
                                        <div className="absolute top-4 right-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${product.stock > 10
                                                ? 'bg-green-500 text-white'
                                                : product.stock > 0
                                                    ? 'bg-yellow-500 text-white'
                                                    : 'bg-red-500 text-white'
                                                }`}>
                                                {product.stock > 0 ? `${product.stock} left` : 'Out of stock'}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <div className="mb-3">
                                            <span className="inline-block px-3 py-1 text-xs font-semibold bg-amber-100 text-amber-800 rounded-full">
                                                {product.category}
                                            </span>
                                        </div>

                                        <Link
                                            to={`/product/${product._id}`}
                                            state={{ product }}
                                            className="block mb-3 group-hover:text-amber-600 transition-colors duration-200"
                                        >
                                            <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                                                {product.name}
                                            </h3>
                                        </Link>

                                        <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                                            {product.description}
                                        </p>

                                        {/* Price and Action */}
                                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                            <div className="flex flex-col">
                                                <span className="text-2xl font-bold text-amber-600">
                                                    ${product.price}
                                                </span>
                                            </div>

                                            <Link
                                                to={`/product/${product._id}`}
                                                state={{ product }}
                                                className="bg-gradient-to-r from-amber-500 to-red-500 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 hover:from-amber-600 hover:to-red-600 hover:shadow-lg transform hover:-translate-y-0.5"
                                            >
                                                View Details
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {products.length === 0 && (
                            <div className="text-center py-16">
                                <div className="text-6xl mb-4">🍽️</div>
                                <h3 className="text-2xl font-bold text-gray-700 mb-2">No dishes available</h3>
                                <p className="text-gray-500">Check back soon for our latest menu items!</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default Products;