import { useState, useEffect } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaShoppingCart, FaBolt, FaHeart, FaRegHeart } from 'react-icons/fa';

const ProductDetails = () => {
    const location = useLocation();
    const { id } = useParams();
    const navigate = useNavigate();
    const { product } = location.state || {};
    const { addToCart, isInCart, getCartItemQuantity } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [showReviews, setShowReviews] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);

    // Mock reviews data
    const reviews = [
        { id: 1, name: "Sarah Johnson", rating: 5, comment: "Absolutely delicious! The flavors were incredible.", date: "2 days ago", avatar: "👩‍🦰" },
        { id: 2, name: "Mike Chen", rating: 4, comment: "Great dish, will definitely order again.", date: "1 week ago", avatar: "👨‍💼" },
        { id: 3, name: "Emma Davis", rating: 5, comment: "Perfect portion size and amazing taste!", date: "2 weeks ago", avatar: "👩‍🎨" }
    ];

    // Mock nutritional info
    const nutritionInfo = {
        calories: 450,
        protein: "25g",
        carbs: "35g",
        fat: "18g",
        fiber: "8g"
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // If no product data is passed, show enhanced error page
    if (!product) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-amber-50 to-red-50 flex items-center justify-center px-4">
                <div className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-12 shadow-2xl max-w-md">
                    <div className="text-8xl mb-6">🍽️</div>
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">Dish Not Found</h2>
                    <p className="text-gray-600 mb-8">This delicious item seems to have left our kitchen!</p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-gradient-to-r from-amber-500 to-red-500 text-white px-8 py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg"
                    >
                        🏠 Back to Menu
                    </button>
                </div>
            </div>
        );
    }

    const handleQuantityChange = (change) => {
        const newQuantity = quantity + change;
        if (newQuantity >= 1 && newQuantity <= product.stock) {
            setQuantity(newQuantity);
        }
    };

    const handleAddToCart = () => {
        setIsLoading(true);
        try {
            addToCart({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                category: product.category,
                stock: product.stock
            }, quantity);
            
            setShowSuccessMessage(true);
            setTimeout(() => setShowSuccessMessage(false), 3000);
        } catch (error) {
            console.error('Error adding to cart:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleOrderNow = () => {
        handleAddToCart();
        setTimeout(() => {
            navigate('/checkout');
        }, 1000);
    };

    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={`text-lg ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                ⭐
            </span>
        ));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
            {/* Hero Section with Breadcrumb */}
            <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white py-8">
                <div className="container mx-auto px-4">
                    <button
                        onClick={() => navigate('/')}
                        className="mb-4 flex items-center text-white/80 hover:text-white transition-colors group"
                    >
                        <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Menu
                    </button>
                    <div className="flex items-center space-x-2 text-sm opacity-80">
                        <span>Menu</span>
                        <span>→</span>
                        <span>{product.category}</span>
                        <span>→</span>
                        <span className="text-white font-semibold">{product.name}</span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                    {/* Enhanced Product Image Section */}
                    <div className="space-y-6">
                        <div className="relative group">
                            <div className="aspect-square overflow-hidden rounded-3xl bg-white shadow-2xl border-4 border-white">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/600x600?text=Delicious+Dish';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>
                            
                            {/* Favorite Button */}
                            <button
                                onClick={() => setIsFavorite(!isFavorite)}
                                className={`absolute top-6 right-6 w-12 h-12 rounded-full backdrop-blur-sm border-2 border-white/50 flex items-center justify-center transition-all transform hover:scale-110 ${
                                    isFavorite ? 'bg-red-500 text-white' : 'bg-white/20 text-white hover:bg-white/30'
                                }`}
                            >
                                {isFavorite ? <FaHeart className="text-xl" /> : <FaRegHeart className="text-xl" />}
                            </button>

                            {/* Stock Badge */}
                            <div className="absolute top-6 left-6">
                                <span className={`px-4 py-2 rounded-full text-sm font-bold backdrop-blur-sm border border-white/30 ${
                                    product.stock > 10 ? 'bg-green-500/90 text-white' :
                                    product.stock > 0 ? 'bg-yellow-500/90 text-white' : 'bg-red-500/90 text-white'
                                }`}>
                                    {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                                </span>
                            </div>
                        </div>

                        {/* Nutritional Information Card */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                                <span className="text-2xl mr-2">📊</span>
                                Nutritional Information
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                                {Object.entries(nutritionInfo).map(([key, value]) => (
                                    <div key={key} className="text-center p-3 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl">
                                        <div className="text-2xl font-bold text-amber-600">{value}</div>
                                        <div className="text-sm text-gray-600 capitalize">{key}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Enhanced Product Info Section */}
                    <div className="space-y-8">
                        {/* Header */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <span className="inline-block px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-full text-sm font-semibold mb-3">
                                        {product.category}
                                    </span>
                                    <h1 className="text-4xl font-bold text-gray-900 mb-3">{product.name}</h1>
                                </div>
                            </div>
                            
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center space-x-4">
                                    <span className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">
                                        ₹{product.price}
                                    </span>
                                    <div className="flex items-center space-x-1">
                                        {renderStars(5)}
                                        <span className="text-gray-600 ml-2">(4.8/5)</span>
                                    </div>
                                </div>
                                {isInCart(product.id) && (
                                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
                                        <FaShoppingCart className="w-3 h-3" />
                                        <span>In Cart ({getCartItemQuantity(product.id)})</span>
                                    </div>
                                )}
                            </div>

                            {/* Description */}
                            <div className="mb-6">
                                <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center">
                                    <span className="text-2xl mr-2">📝</span>
                                    Description
                                </h3>
                                <p className="text-gray-700 leading-relaxed text-lg">{product.description}</p>
                            </div>

                            {/* Special Features */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {['🌶️ Spicy', '🥗 Fresh', '👨‍🍳 Chef Special', '🔥 Popular'].map((tag, index) => (
                                    <span key={index} className="px-3 py-1 bg-gradient-to-r from-red-100 to-orange-100 text-red-700 rounded-full text-sm font-medium">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Quantity and Cart Section */}
                        {product.stock > 0 && (
                            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50">
                                <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                                    <span className="text-2xl mr-2">🛒</span>
                                    Order Details
                                </h3>
                                
                                {/* Quantity Selector */}
                                <div className="mb-6">
                                    <label className="block text-lg font-medium text-gray-700 mb-3">
                                        Quantity
                                    </label>
                                    <div className="flex items-center space-x-4">
                                        <button
                                            onClick={() => handleQuantityChange(-1)}
                                            disabled={quantity <= 1}
                                            className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white flex items-center justify-center hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 text-xl font-bold"
                                        >
                                            −
                                        </button>
                                        <span className="w-20 text-center font-bold text-2xl bg-gray-100 py-2 rounded-xl">{quantity}</span>
                                        <button
                                            onClick={() => handleQuantityChange(1)}
                                            disabled={quantity >= product.stock}
                                            className="w-12 h-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white flex items-center justify-center hover:from-amber-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105 text-xl font-bold"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                {/* Total Price */}
                                <div className="bg-gradient-to-r from-amber-100 to-orange-100 p-6 rounded-2xl mb-6 border-2 border-amber-200">
                                    <div className="flex justify-between items-center">
                                        <span className="text-xl font-semibold text-gray-700">Total Price:</span>
                                        <span className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">
                                            ₹{(product.price * quantity).toFixed(2)}
                                        </span>
                                    </div>
                                </div>

                                {/* Success Message */}
                                {showSuccessMessage && (
                                    <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl mb-4 flex items-center space-x-2">
                                        <FaShoppingCart className="w-5 h-5" />
                                        <span className="font-semibold">Added to cart successfully!</span>
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="space-y-4">
                                    <button
                                        onClick={handleAddToCart}
                                        disabled={isLoading || product.stock === 0}
                                        className="add-to-cart-btn w-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white py-4 px-8 rounded-2xl font-bold text-lg hover:from-amber-600 hover:via-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-amber-500/50 flex items-center justify-center space-x-3 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {isLoading ? (
                                            <>
                                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                                                <span>Adding to Cart...</span>
                                            </>
                                        ) : (
                                            <>
                                                <FaShoppingCart className="text-xl" />
                                                <span>{isInCart(product.id) ? 'Add More to Cart' : 'Add to Cart'}</span>
                                            </>
                                        )}
                                    </button>

                                    <button
                                        onClick={handleOrderNow}
                                        disabled={isLoading || product.stock === 0}
                                        className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 px-8 rounded-2xl font-bold text-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center justify-center space-x-3 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        <FaBolt className="text-xl" />
                                        <span>Order Now</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Out of Stock Message */}
                        {product.stock === 0 && (
                            <div className="bg-gradient-to-r from-red-100 to-pink-100 border-2 border-red-200 rounded-2xl p-8 text-center">
                                <div className="text-6xl mb-4">😔</div>
                                <h3 className="text-2xl font-bold text-red-800 mb-2">Currently Unavailable</h3>
                                <p className="text-red-700 text-lg">This delicious dish is temporarily out of stock. Check back soon!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 mb-8">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-2xl font-bold text-gray-900 flex items-center">
                            <span className="text-3xl mr-3">⭐</span>
                            Customer Reviews
                        </h3>
                        <button
                            onClick={() => setShowReviews(!showReviews)}
                            className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-2 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-600 transition-all"
                        >
                            {showReviews ? 'Hide Reviews' : 'Show Reviews'}
                        </button>
                    </div>

                    {showReviews && (
                        <div className="space-y-4">
                            {reviews.map((review) => (
                                <div key={review.id} className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-6 border border-gray-200">
                                    <div className="flex items-start space-x-4">
                                        <div className="text-3xl">{review.avatar}</div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-2">
                                                <h4 className="font-semibold text-gray-900">{review.name}</h4>
                                                <span className="text-sm text-gray-500">{review.date}</span>
                                            </div>
                                            <div className="flex items-center mb-2">
                                                {renderStars(review.rating)}
                                            </div>
                                            <p className="text-gray-700">{review.comment}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Related Items Suggestion */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                        <span className="text-3xl mr-3">🍽️</span>
                        You Might Also Like
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl p-6 text-center hover:shadow-lg transition-all transform hover:scale-105 cursor-pointer">
                                <div className="text-4xl mb-3">🍕</div>
                                <h4 className="font-semibold text-gray-800 mb-2">Similar Dish {item}</h4>
                                <p className="text-amber-600 font-bold">₹{(12.99 * item).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;