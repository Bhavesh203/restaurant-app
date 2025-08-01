import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
    FaShoppingCart,
    FaPlus,
    FaMinus,
    FaTrash,
    FaTag,
    FaTruck,
    FaStore,
    FaReceipt,
    FaCreditCard,
    FaArrowLeft,
    FaTimes
} from 'react-icons/fa';
import { MdLocalOffer } from 'react-icons/md';

const Cart = () => {
    const {
        items,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCoupon,
        removeCoupon,
        setDeliveryInfo,
        subtotal,
        discountAmount,
        deliveryFee,
        tax,
        total,
        itemCount,
        coupon,
        deliveryInfo
    } = useCart();

    const [couponCode, setCouponCode] = useState('');
    const [couponError, setCouponError] = useState('');
    const [showCouponInput, setShowCouponInput] = useState(false);

    // Mock coupon data - in real app, this would come from backend
    const availableCoupons = [
        { code: 'WELCOME10', discount: 10, description: '10% off your first order' },
        { code: 'SAVE20', discount: 20, description: '20% off orders over $50' },
        { code: 'FREESHIP', discount: 0, description: 'Free delivery', freeDelivery: true },
        { code: 'STUDENT15', discount: 15, description: '15% student discount' }
    ];

    const handleQuantityChange = (productId, newQuantity) => {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            updateQuantity(productId, newQuantity);
        }
    };

    const handleApplyCoupon = () => {
        const foundCoupon = availableCoupons.find(
            c => c.code.toLowerCase() === couponCode.toLowerCase()
        );

        if (foundCoupon) {
            if (foundCoupon.code === 'SAVE20' && subtotal < 50) {
                setCouponError('This coupon requires a minimum order of $50');
                return;
            }
            applyCoupon(foundCoupon);
            setCouponCode('');
            setCouponError('');
            setShowCouponInput(false);
        } else {
            setCouponError('Invalid coupon code');
        }
    };

    const handleDeliveryTypeChange = (type) => {
        setDeliveryInfo({ ...deliveryInfo, type });
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto text-center">
                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                            <div className="text-8xl text-gray-300 mb-6">
                                <FaShoppingCart className="mx-auto" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
                            <p className="text-gray-600 mb-8 text-lg">
                                Looks like you haven't added any delicious items to your cart yet.
                            </p>
                            <Link
                                to="/menu"
                                className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-red-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-xl"
                            >
                                <FaArrowLeft /> Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-12">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-4">
                        <Link
                            to="/menu"
                            className="flex items-center space-x-2 text-amber-600 hover:text-amber-700 transition-colors"
                        >
                            <FaArrowLeft />
                            <span>Continue Shopping</span>
                        </Link>
                        <div className="w-px h-6 bg-gray-300"></div>
                        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                            <FaShoppingCart className="text-amber-600" />
                            Shopping Cart ({itemCount} items)
                        </h1>
                    </div>
                    <button
                        onClick={clearCart}
                        className="text-red-600 hover:text-red-700 transition-colors flex items-center gap-2"
                    >
                        <FaTrash />
                        Clear Cart
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item) => (
                            <div key={item._id} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                                <div className="flex items-center space-x-4">
                                    <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center text-3xl">
                                        {item.image || '🍽️'}
                                    </div>
                                    
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-gray-800 mb-1">{item.name}</h3>
                                        <p className="text-gray-600 text-sm mb-2">{item.description}</p>
                                        <div className="flex items-center space-x-2">
                                            <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs font-medium">
                                                {item.category}
                                            </span>
                                            <span className="text-2xl font-bold text-amber-600">
                                                ${item.price}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <button
                                            onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                                            className="w-10 h-10 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                                        >
                                            <FaMinus className="text-gray-600" />
                                        </button>
                                        <span className="w-12 text-center font-bold text-lg">{item.quantity}</span>
                                        <button
                                            onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                                            className="w-10 h-10 rounded-full bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center transition-colors"
                                        >
                                            <FaPlus />
                                        </button>
                                    </div>

                                    <div className="text-right">
                                        <div className="text-xl font-bold text-gray-800 mb-2">
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item._id)}
                                            className="text-red-500 hover:text-red-600 transition-colors"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="space-y-6">
                        {/* Delivery Options */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <FaTruck className="text-amber-600" />
                                Delivery Options
                            </h3>
                            <div className="space-y-3">
                                <label className="flex items-center space-x-3 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="deliveryType"
                                        value="pickup"
                                        checked={deliveryInfo.type === 'pickup'}
                                        onChange={() => handleDeliveryTypeChange('pickup')}
                                        className="text-amber-500"
                                    />
                                    <FaStore className="text-amber-600" />
                                    <div>
                                        <div className="font-medium">Pickup</div>
                                        <div className="text-sm text-gray-600">Ready in 15-20 minutes</div>
                                    </div>
                                    <div className="ml-auto font-bold text-green-600">FREE</div>
                                </label>
                                <label className="flex items-center space-x-3 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="deliveryType"
                                        value="delivery"
                                        checked={deliveryInfo.type === 'delivery'}
                                        onChange={() => handleDeliveryTypeChange('delivery')}
                                        className="text-amber-500"
                                    />
                                    <FaTruck className="text-amber-600" />
                                    <div>
                                        <div className="font-medium">Delivery</div>
                                        <div className="text-sm text-gray-600">30-45 minutes</div>
                                    </div>
                                    <div className="ml-auto font-bold text-gray-800">$5.99</div>
                                </label>
                            </div>
                        </div>

                        {/* Coupon Section */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <FaTag className="text-amber-600" />
                                Discount Coupons
                            </h3>
                            
                            {coupon ? (
                                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="font-bold text-green-800">{coupon.code}</div>
                                            <div className="text-sm text-green-600">{coupon.description}</div>
                                        </div>
                                        <button
                                            onClick={removeCoupon}
                                            className="text-red-500 hover:text-red-600"
                                        >
                                            <FaTimes />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    {!showCouponInput ? (
                                        <button
                                            onClick={() => setShowCouponInput(true)}
                                            className="w-full border-2 border-dashed border-amber-300 rounded-xl p-4 text-amber-600 hover:border-amber-400 hover:bg-amber-50 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <MdLocalOffer />
                                            Apply Coupon Code
                                        </button>
                                    ) : (
                                        <div className="space-y-3">
                                            <div className="flex space-x-2">
                                                <input
                                                    type="text"
                                                    value={couponCode}
                                                    onChange={(e) => setCouponCode(e.target.value)}
                                                    placeholder="Enter coupon code"
                                                    className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                />
                                                <button
                                                    onClick={handleApplyCoupon}
                                                    className="bg-amber-500 text-white px-6 py-2 rounded-xl hover:bg-amber-600 transition-colors"
                                                >
                                                    Apply
                                                </button>
                                            </div>
                                            {couponError && (
                                                <p className="text-red-500 text-sm">{couponError}</p>
                                            )}
                                            <button
                                                onClick={() => {
                                                    setShowCouponInput(false);
                                                    setCouponCode('');
                                                    setCouponError('');
                                                }}
                                                className="text-gray-500 text-sm hover:text-gray-600"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    )}
                                </>
                            )}

                            {/* Available Coupons */}
                            <div className="mt-4">
                                <h4 className="font-medium text-gray-700 mb-2">Available Coupons:</h4>
                                <div className="space-y-2">
                                    {availableCoupons.map((availableCoupon) => (
                                        <div key={availableCoupon.code} className="bg-gray-50 rounded-lg p-3">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <div className="font-bold text-sm text-gray-800">{availableCoupon.code}</div>
                                                    <div className="text-xs text-gray-600">{availableCoupon.description}</div>
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        setCouponCode(availableCoupon.code);
                                                        setShowCouponInput(true);
                                                    }}
                                                    className="text-amber-600 text-xs hover:text-amber-700"
                                                >
                                                    Use
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                <FaReceipt className="text-amber-600" />
                                Order Summary
                            </h3>
                            
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span>Subtotal ({itemCount} items)</span>
                                    <span>${subtotal.toFixed(2)}</span>
                                </div>
                                
                                {discountAmount > 0 && (
                                    <div className="flex justify-between text-green-600">
                                        <span>Discount ({coupon?.code})</span>
                                        <span>-${discountAmount.toFixed(2)}</span>
                                    </div>
                                )}
                                
                                <div className="flex justify-between">
                                    <span>Delivery Fee</span>
                                    <span>{deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}</span>
                                </div>
                                
                                <div className="flex justify-between">
                                    <span>Tax (8%)</span>
                                    <span>${tax.toFixed(2)}</span>
                                </div>
                                
                                <div className="border-t pt-3">
                                    <div className="flex justify-between text-xl font-bold">
                                        <span>Total</span>
                                        <span className="text-amber-600">${total.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>

                            <Link
                                to="/checkout"
                                className="w-full mt-6 bg-gradient-to-r from-amber-500 to-red-500 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
                            >
                                <FaCreditCard />
                                Proceed to Checkout
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;