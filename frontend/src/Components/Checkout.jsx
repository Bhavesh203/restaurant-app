import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import {
    FaCreditCard,
    FaPaypal,
    FaApplePay,
    FaGooglePay,
    FaLock,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaShieldAlt,
    FaArrowLeft,
    FaReceipt
} from 'react-icons/fa';
import { MdSecurity } from 'react-icons/md';

const Checkout = () => {
    const navigate = useNavigate();
    const {
        items,
        subtotal,
        discountAmount,
        deliveryFee,
        tax,
        total,
        itemCount,
        coupon,
        deliveryInfo,
        clearCart
    } = useCart();

    const [step, setStep] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [orderId, setOrderId] = useState('');

    const [customerInfo, setCustomerInfo] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: '',
        specialInstructions: ''
    });

    const [paymentInfo, setPaymentInfo] = useState({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardholderName: ''
    });

    const handleCustomerInfoChange = (e) => {
        setCustomerInfo({
            ...customerInfo,
            [e.target.name]: e.target.value
        });
    };

    const handlePaymentInfoChange = (e) => {
        setPaymentInfo({
            ...paymentInfo,
            [e.target.name]: e.target.value
        });
    };

    const validateStep1 = () => {
        return customerInfo.firstName && customerInfo.lastName && 
               customerInfo.email && customerInfo.phone &&
               (deliveryInfo.type === 'pickup' || customerInfo.address);
    };

    const validateStep2 = () => {
        if (paymentMethod === 'card') {
            return paymentInfo.cardNumber && paymentInfo.expiryDate && 
                   paymentInfo.cvv && paymentInfo.cardholderName;
        }
        return true; // For other payment methods
    };

    const processPayment = async () => {
        setIsProcessing(true);
        
        // Simulate payment processing
        try {
            // In a real app, you would integrate with Stripe, PayPal, etc.
            await new Promise(resolve => setTimeout(resolve, 3000));
            
            // Create order in backend
            const orderData = {
                items,
                customerInfo,
                deliveryInfo,
                paymentMethod,
                subtotal,
                discountAmount,
                deliveryFee,
                tax,
                total,
                coupon: coupon?.code || null,
                status: 'confirmed',
                createdAt: new Date().toISOString()
            };

            // Mock API call to create order
            const response = await fetch('http://localhost:8000/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(orderData)
            });

            if (response.ok) {
                const order = await response.json();
                setOrderId(order.orderId || `ORD-${Date.now()}`);
                setOrderPlaced(true);
                clearCart();
            } else {
                throw new Error('Payment failed');
            }
        } catch (error) {
            console.error('Payment error:', error);
            alert('Payment failed. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    if (items.length === 0 && !orderPlaced) {
        navigate('/cart');
        return null;
    }

    if (orderPlaced) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto">
                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50 text-center">
                            <div className="text-8xl text-green-500 mb-6">
                                <FaShieldAlt className="mx-auto" />
                            </div>
                            <h1 className="text-4xl font-bold text-gray-800 mb-4">Order Confirmed!</h1>
                            <p className="text-xl text-gray-600 mb-6">
                                Thank you for your order. Your delicious meal is being prepared!
                            </p>
                            
                            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8">
                                <div className="flex items-center justify-center space-x-2 mb-4">
                                    <FaReceipt className="text-green-600" />
                                    <span className="font-bold text-green-800">Order ID: {orderId}</span>
                                </div>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="text-gray-600">Total Amount:</span>
                                        <span className="font-bold ml-2">${total.toFixed(2)}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-600">Items:</span>
                                        <span className="font-bold ml-2">{itemCount}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-600">Delivery:</span>
                                        <span className="font-bold ml-2 capitalize">{deliveryInfo.type}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-600">Est. Time:</span>
                                        <span className="font-bold ml-2">
                                            {deliveryInfo.type === 'pickup' ? '15-20 min' : '30-45 min'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button
                                    onClick={() => navigate('/orders')}
                                    className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all"
                                >
                                    Track Order
                                </button>
                                <button
                                    onClick={() => navigate('/menu')}
                                    className="border-2 border-green-500 text-green-600 px-8 py-3 rounded-xl font-semibold hover:bg-green-50 transition-all"
                                >
                                    Order Again
                                </button>
                            </div>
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
                    <button
                        onClick={() => navigate('/cart')}
                        className="flex items-center space-x-2 text-amber-600 hover:text-amber-700 transition-colors"
                    >
                        <FaArrowLeft />
                        <span>Back to Cart</span>
                    </button>
                    <h1 className="text-3xl font-bold text-gray-800">Secure Checkout</h1>
                    <div className="flex items-center space-x-2 text-green-600">
                        <FaLock />
                        <span className="text-sm">SSL Secured</span>
                    </div>
                </div>

                {/* Progress Steps */}
                <div className="flex justify-center mb-12">
                    <div className="flex items-center space-x-4">
                        {[1, 2, 3].map((stepNum) => (
                            <React.Fragment key={stepNum}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                                    step >= stepNum
                                        ? 'bg-gradient-to-r from-amber-500 to-red-500 text-white'
                                        : 'bg-gray-200 text-gray-500'
                                }`}>
                                    {stepNum}
                                </div>
                                {stepNum < 3 && (
                                    <div className={`w-16 h-1 ${
                                        step > stepNum ? 'bg-gradient-to-r from-amber-500 to-red-500' : 'bg-gray-200'
                                    }`}></div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        {step === 1 && (
                            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                                    <FaUser className="text-amber-600" />
                                    Customer Information
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            First Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={customerInfo.firstName}
                                            onChange={handleCustomerInfoChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Last Name *
                                        </label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={customerInfo.lastName}
                                            onChange={handleCustomerInfoChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <FaEnvelope className="inline mr-1" /> Email *
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={customerInfo.email}
                                            onChange={handleCustomerInfoChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <FaPhone className="inline mr-1" /> Phone *
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={customerInfo.phone}
                                            onChange={handleCustomerInfoChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            required
                                        />
                                    </div>
                                </div>

                                {deliveryInfo.type === 'delivery' && (
                                    <div className="mt-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            <FaMapMarkerAlt className="inline mr-1" /> Delivery Address *
                                        </label>
                                        <input
                                            type="text"
                                            name="address"
                                            value={customerInfo.address}
                                            onChange={handleCustomerInfoChange}
                                            placeholder="Street address"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent mb-4"
                                            required
                                        />
                                        <div className="grid grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                name="city"
                                                value={customerInfo.city}
                                                onChange={handleCustomerInfoChange}
                                                placeholder="City"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            />
                                            <input
                                                type="text"
                                                name="zipCode"
                                                value={customerInfo.zipCode}
                                                onChange={handleCustomerInfoChange}
                                                placeholder="ZIP Code"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            />
                                        </div>
                                    </div>
                                )}

                                <div className="mt-6">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Special Instructions (Optional)
                                    </label>
                                    <textarea
                                        name="specialInstructions"
                                        value={customerInfo.specialInstructions}
                                        onChange={handleCustomerInfoChange}
                                        rows="3"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        placeholder="Any special requests or dietary requirements..."
                                    />
                                </div>

                                <button
                                    onClick={() => setStep(2)}
                                    disabled={!validateStep1()}
                                    className="w-full mt-8 bg-gradient-to-r from-amber-500 to-red-500 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Continue to Payment
                                </button>
                            </div>
                        )}

                        {step === 2 && (
                            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                                    <FaCreditCard className="text-amber-600" />
                                    Payment Method
                                </h2>

                                {/* Payment Method Selection */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                    {[
                                        { id: 'card', icon: <FaCreditCard />, label: 'Credit Card' },
                                        { id: 'paypal', icon: <FaPaypal />, label: 'PayPal' },
                                        { id: 'apple', icon: <FaApplePay />, label: 'Apple Pay' },
                                        { id: 'google', icon: <FaGooglePay />, label: 'Google Pay' }
                                    ].map((method) => (
                                        <button
                                            key={method.id}
                                            onClick={() => setPaymentMethod(method.id)}
                                            className={`p-4 rounded-xl border-2 transition-all ${
                                                paymentMethod === method.id
                                                    ? 'border-amber-500 bg-amber-50 text-amber-700'
                                                    : 'border-gray-200 hover:border-amber-300'
                                            }`}
                                        >
                                            <div className="text-2xl mb-2">{method.icon}</div>
                                            <div className="text-sm font-medium">{method.label}</div>
                                        </button>
                                    ))}
                                </div>

                                {paymentMethod === 'card' && (
                                    <div className="space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Cardholder Name *
                                            </label>
                                            <input
                                                type="text"
                                                name="cardholderName"
                                                value={paymentInfo.cardholderName}
                                                onChange={handlePaymentInfoChange}
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Card Number *
                                            </label>
                                            <input
                                                type="text"
                                                name="cardNumber"
                                                value={paymentInfo.cardNumber}
                                                onChange={handlePaymentInfoChange}
                                                placeholder="1234 5678 9012 3456"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                required
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    <FaCalendarAlt className="inline mr-1" /> Expiry Date *
                                                </label>
                                                <input
                                                    type="text"
                                                    name="expiryDate"
                                                    value={paymentInfo.expiryDate}
                                                    onChange={handlePaymentInfoChange}
                                                    placeholder="MM/YY"
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    <MdSecurity className="inline mr-1" /> CVV *
                                                </label>
                                                <input
                                                    type="text"
                                                    name="cvv"
                                                    value={paymentInfo.cvv}
                                                    onChange={handlePaymentInfoChange}
                                                    placeholder="123"
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="flex space-x-4 mt-8">
                                    <button
                                        onClick={() => setStep(1)}
                                        className="flex-1 border-2 border-amber-500 text-amber-600 py-4 px-6 rounded-2xl font-bold text-lg hover:bg-amber-50 transition-all"
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={() => setStep(3)}
                                        disabled={!validateStep2()}
                                        className="flex-1 bg-gradient-to-r from-amber-500 to-red-500 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Review Order
                                    </button>
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                                <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                                    <FaReceipt className="text-amber-600" />
                                    Review Your Order
                                </h2>

                                {/* Order Items */}
                                <div className="space-y-4 mb-8">
                                    {items.map((item) => (
                                        <div key={item._id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg flex items-center justify-center text-xl">
                                                    {item.image || '🍽️'}
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold">{item.name}</h4>
                                                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                                                </div>
                                            </div>
                                            <div className="font-bold">${(item.price * item.quantity).toFixed(2)}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Customer Info Summary */}
                                <div className="bg-gray-50 rounded-xl p-4 mb-8">
                                    <h4 className="font-semibold mb-2">Customer Information</h4>
                                    <p>{customerInfo.firstName} {customerInfo.lastName}</p>
                                    <p>{customerInfo.email}</p>
                                    <p>{customerInfo.phone}</p>
                                    {deliveryInfo.type === 'delivery' && customerInfo.address && (
                                        <p>{customerInfo.address}, {customerInfo.city} {customerInfo.zipCode}</p>
                                    )}
                                </div>

                                <div className="flex space-x-4">
                                    <button
                                        onClick={() => setStep(2)}
                                        className="flex-1 border-2 border-amber-500 text-amber-600 py-4 px-6 rounded-2xl font-bold text-lg hover:bg-amber-50 transition-all"
                                    >
                                        Back
                                    </button>
                                    <button
                                        onClick={processPayment}
                                        disabled={isProcessing}
                                        className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 px-6 rounded-2xl font-bold text-lg hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {isProcessing ? (
                                            <>
                                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                                Processing...
                                            </>
                                        ) : (
                                            <>
                                                <FaLock />
                                                Place Order
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Order Summary Sidebar */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 h-fit">
                        <h3 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h3>
                        
                        <div className="space-y-3 text-sm">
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

                        <div className="mt-6 p-4 bg-green-50 rounded-xl">
                            <div className="flex items-center space-x-2 text-green-700">
                                <FaShieldAlt />
                                <span className="text-sm font-medium">Secure Payment</span>
                            </div>
                            <p className="text-xs text-green-600 mt-1">
                                Your payment information is encrypted and secure
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;