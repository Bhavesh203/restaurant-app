import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
    FaReceipt,
    FaClock,
    FaCheckCircle,
    FaTruck,
    FaStore,
    FaPrint,
    FaEye,
    FaPhone,
    FaMapMarkerAlt,
    FaStar,
    FaArrowLeft
} from 'react-icons/fa';
import { MdRestaurant, MdDeliveryDining } from 'react-icons/md';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showOrderDetails, setShowOrderDetails] = useState(false);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            // Mock API call - replace with actual API
            const response = await fetch('http://localhost:8000/api/orders');
            if (response.ok) {
                const ordersData = await response.json();
                setOrders(ordersData);
            } else {
                // Mock data for demonstration
                setOrders(mockOrders);
            }
        } catch (error) {
            console.error('Error fetching orders:', error);
            // Use mock data as fallback
            setOrders(mockOrders);
        } finally {
            setLoading(false);
        }
    };

    const mockOrders = [
        {
            id: 'ORD-1704123456',
            status: 'delivered',
            items: [
                { name: 'Grilled Salmon', quantity: 2, price: 24.99 },
                { name: 'Caesar Salad', quantity: 1, price: 12.99 }
            ],
            total: 62.97,
            deliveryType: 'delivery',
            orderDate: '2024-01-01T18:30:00Z',
            deliveryTime: '2024-01-01T19:15:00Z',
            customerInfo: {
                name: 'John Doe',
                phone: '(555) 123-4567',
                address: '123 Main St, City, State 12345'
            },
            rating: 5,
            review: 'Excellent food and fast delivery!'
        },
        {
            id: 'ORD-1704123457',
            status: 'preparing',
            items: [
                { name: 'Beef Wellington', quantity: 1, price: 32.99 },
                { name: 'Truffle Pasta', quantity: 1, price: 28.99 }
            ],
            total: 61.98,
            deliveryType: 'pickup',
            orderDate: '2024-01-01T19:00:00Z',
            estimatedTime: '2024-01-01T19:20:00Z',
            customerInfo: {
                name: 'Jane Smith',
                phone: '(555) 987-6543'
            }
        },
        {
            id: 'ORD-1704123458',
            status: 'confirmed',
            items: [
                { name: 'Margherita Pizza', quantity: 2, price: 18.99 },
                { name: 'Garlic Bread', quantity: 1, price: 8.99 }
            ],
            total: 46.97,
            deliveryType: 'delivery',
            orderDate: '2024-01-01T19:30:00Z',
            estimatedTime: '2024-01-01T20:15:00Z',
            customerInfo: {
                name: 'Mike Johnson',
                phone: '(555) 456-7890',
                address: '456 Oak Ave, City, State 12345'
            }
        }
    ];

    const getStatusIcon = (status) => {
        switch (status) {
            case 'confirmed':
                return <FaCheckCircle className="text-blue-500" />;
            case 'preparing':
                return <MdRestaurant className="text-orange-500" />;
            case 'ready':
                return <FaClock className="text-yellow-500" />;
            case 'out_for_delivery':
                return <FaTruck className="text-purple-500" />;
            case 'delivered':
                return <FaCheckCircle className="text-green-500" />;
            default:
                return <FaClock className="text-gray-500" />;
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'confirmed':
                return 'Order Confirmed';
            case 'preparing':
                return 'Preparing';
            case 'ready':
                return 'Ready for Pickup';
            case 'out_for_delivery':
                return 'Out for Delivery';
            case 'delivered':
                return 'Delivered';
            default:
                return 'Processing';
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed':
                return 'bg-blue-100 text-blue-800';
            case 'preparing':
                return 'bg-orange-100 text-orange-800';
            case 'ready':
                return 'bg-yellow-100 text-yellow-800';
            case 'out_for_delivery':
                return 'bg-purple-100 text-purple-800';
            case 'delivered':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const printOrder = (order) => {
        const printWindow = window.open('', '_blank');
        const printContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Order Receipt - ${order.id}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 20px; }
                    .order-info { margin-bottom: 20px; }
                    .items { margin-bottom: 20px; }
                    .item { display: flex; justify-content: space-between; margin-bottom: 10px; }
                    .total { border-top: 2px solid #333; padding-top: 10px; font-weight: bold; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Delicious Restaurant</h1>
                    <p>123 Gourmet Street, Downtown, City 12345</p>
                    <p>Phone: (555) 123-4567</p>
                </div>
                
                <div class="order-info">
                    <h2>Order Receipt</h2>
                    <p><strong>Order ID:</strong> ${order.id}</p>
                    <p><strong>Date:</strong> ${formatDate(order.orderDate)}</p>
                    <p><strong>Customer:</strong> ${order.customerInfo.name}</p>
                    <p><strong>Phone:</strong> ${order.customerInfo.phone}</p>
                    ${order.customerInfo.address ? `<p><strong>Address:</strong> ${order.customerInfo.address}</p>` : ''}
                    <p><strong>Order Type:</strong> ${order.deliveryType === 'delivery' ? 'Delivery' : 'Pickup'}</p>
                    <p><strong>Status:</strong> ${getStatusText(order.status)}</p>
                </div>
                
                <div class="items">
                    <h3>Order Items</h3>
                    ${order.items.map(item => `
                        <div class="item">
                            <span>${item.name} x ${item.quantity}</span>
                            <span>$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="total">
                    <div class="item">
                        <span>Total Amount:</span>
                        <span>$${order.total.toFixed(2)}</span>
                    </div>
                </div>
                
                <div style="margin-top: 30px; text-align: center; color: #666;">
                    <p>Thank you for dining with us!</p>
                    <p>Visit us again soon!</p>
                </div>
            </body>
            </html>
        `;
        
        printWindow.document.write(printContent);
        printWindow.document.close();
        printWindow.print();
    };

    const viewOrderDetails = (order) => {
        setSelectedOrder(order);
        setShowOrderDetails(true);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-500"></div>
                        <p className="ml-4 text-lg text-gray-600">Loading your orders...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (showOrderDetails && selectedOrder) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-8">
                            <button
                                onClick={() => setShowOrderDetails(false)}
                                className="flex items-center space-x-2 text-amber-600 hover:text-amber-700 transition-colors"
                            >
                                <FaArrowLeft />
                                <span>Back to Orders</span>
                            </button>
                            <h1 className="text-3xl font-bold text-gray-800">Order Details</h1>
                            <button
                                onClick={() => printOrder(selectedOrder)}
                                className="flex items-center space-x-2 bg-amber-500 text-white px-4 py-2 rounded-xl hover:bg-amber-600 transition-colors"
                            >
                                <FaPrint />
                                <span>Print</span>
                            </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Order Information */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Order Status */}
                                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                                    <div className="flex items-center justify-between mb-4">
                                        <h2 className="text-xl font-bold text-gray-800">Order Status</h2>
                                        <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(selectedOrder.status)}`}>
                                            {getStatusIcon(selectedOrder.status)}
                                            <span className="ml-2">{getStatusText(selectedOrder.status)}</span>
                                        </span>
                                    </div>
                                    
                                    {/* Status Timeline */}
                                    <div className="space-y-4">
                                        {['confirmed', 'preparing', selectedOrder.deliveryType === 'pickup' ? 'ready' : 'out_for_delivery', 'delivered'].map((status, index) => (
                                            <div key={status} className="flex items-center space-x-4">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                                    ['confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered'].indexOf(selectedOrder.status) >= index
                                                        ? 'bg-green-500 text-white'
                                                        : 'bg-gray-200 text-gray-500'
                                                }`}>
                                                    {getStatusIcon(status)}
                                                </div>
                                                <span className="font-medium">{getStatusText(status)}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Order Items */}
                                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                                    <h2 className="text-xl font-bold text-gray-800 mb-4">Order Items</h2>
                                    <div className="space-y-4">
                                        {selectedOrder.items.map((item, index) => (
                                            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                                <div className="flex items-center space-x-4">
                                                    <div className="w-12 h-12 bg-gradient-to-br from-amber-100 to-orange-100 rounded-lg flex items-center justify-center text-xl">
                                                        🍽️
                                                    </div>
                                                    <div>
                                                        <h4 className="font-semibold">{item.name}</h4>
                                                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="font-bold">${(item.price * item.quantity).toFixed(2)}</div>
                                                    <div className="text-sm text-gray-600">${item.price} each</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Customer Information */}
                                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                                    <h2 className="text-xl font-bold text-gray-800 mb-4">Customer Information</h2>
                                    <div className="space-y-3">
                                        <div className="flex items-center space-x-3">
                                            <FaReceipt className="text-amber-600" />
                                            <span><strong>Name:</strong> {selectedOrder.customerInfo.name}</span>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <FaPhone className="text-amber-600" />
                                            <span><strong>Phone:</strong> {selectedOrder.customerInfo.phone}</span>
                                        </div>
                                        {selectedOrder.customerInfo.address && (
                                            <div className="flex items-start space-x-3">
                                                <FaMapMarkerAlt className="text-amber-600 mt-1" />
                                                <span><strong>Address:</strong> {selectedOrder.customerInfo.address}</span>
                                            </div>
                                        )}
                                        <div className="flex items-center space-x-3">
                                            {selectedOrder.deliveryType === 'delivery' ? <FaTruck className="text-amber-600" /> : <FaStore className="text-amber-600" />}
                                            <span><strong>Order Type:</strong> {selectedOrder.deliveryType === 'delivery' ? 'Delivery' : 'Pickup'}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="space-y-6">
                                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h3>
                                    <div className="space-y-3">
                                        <div className="flex justify-between">
                                            <span>Order ID:</span>
                                            <span className="font-mono text-sm">{selectedOrder.id}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>Order Date:</span>
                                            <span>{formatDate(selectedOrder.orderDate)}</span>
                                        </div>
                                        {selectedOrder.estimatedTime && (
                                            <div className="flex justify-between">
                                                <span>Estimated Time:</span>
                                                <span>{formatDate(selectedOrder.estimatedTime)}</span>
                                            </div>
                                        )}
                                        {selectedOrder.deliveryTime && (
                                            <div className="flex justify-between">
                                                <span>Delivered At:</span>
                                                <span>{formatDate(selectedOrder.deliveryTime)}</span>
                                            </div>
                                        )}
                                        <div className="border-t pt-3">
                                            <div className="flex justify-between text-xl font-bold">
                                                <span>Total Amount:</span>
                                                <span className="text-amber-600">${selectedOrder.total.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {selectedOrder.status === 'delivered' && (
                                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                                        <h3 className="text-xl font-bold text-gray-800 mb-4">Your Review</h3>
                                        {selectedOrder.rating ? (
                                            <div>
                                                <div className="flex items-center space-x-1 mb-2">
                                                    {[...Array(5)].map((_, i) => (
                                                        <FaStar key={i} className={i < selectedOrder.rating ? 'text-yellow-400' : 'text-gray-300'} />
                                                    ))}
                                                </div>
                                                <p className="text-gray-700">{selectedOrder.review}</p>
                                            </div>
                                        ) : (
                                            <div>
                                                <p className="text-gray-600 mb-4">How was your experience?</p>
                                                <button className="bg-amber-500 text-white px-4 py-2 rounded-xl hover:bg-amber-600 transition-colors">
                                                    Leave a Review
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">Need Help?</h3>
                                    <div className="space-y-3">
                                        <button className="w-full flex items-center justify-center space-x-2 bg-amber-500 text-white py-3 rounded-xl hover:bg-amber-600 transition-colors">
                                            <FaPhone />
                                            <span>Call Restaurant</span>
                                        </button>
                                        <Link
                                            to="/contact"
                                            className="w-full flex items-center justify-center space-x-2 border-2 border-amber-500 text-amber-600 py-3 rounded-xl hover:bg-amber-50 transition-colors"
                                        >
                                            <span>Contact Support</span>
                                        </Link>
                                    </div>
                                </div>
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
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">Your Orders</h1>
                    <p className="text-xl text-gray-600">Track your orders and view order history</p>
                </div>

                {orders.length === 0 ? (
                    <div className="max-w-2xl mx-auto text-center">
                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-white/50">
                            <div className="text-8xl text-gray-300 mb-6">
                                <FaReceipt className="mx-auto" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">No Orders Yet</h2>
                            <p className="text-gray-600 mb-8 text-lg">
                                You haven't placed any orders yet. Start by exploring our delicious menu!
                            </p>
                            <Link
                                to="/menu"
                                className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-red-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-xl"
                            >
                                <MdRestaurant /> Browse Menu
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div className="max-w-4xl mx-auto space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">Order #{order.id}</h3>
                                        <p className="text-gray-600">{formatDate(order.orderDate)}</p>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                                            {getStatusIcon(order.status)}
                                            <span className="ml-2">{getStatusText(order.status)}</span>
                                        </span>
                                        <div className="flex items-center space-x-2">
                                            {order.deliveryType === 'delivery' ? (
                                                <MdDeliveryDining className="text-amber-600" />
                                            ) : (
                                                <FaStore className="text-amber-600" />
                                            )}
                                            <span className="text-sm text-gray-600 capitalize">{order.deliveryType}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-2">Items ({order.items.length})</h4>
                                        <div className="space-y-1">
                                            {order.items.slice(0, 2).map((item, index) => (
                                                <p key={index} className="text-sm text-gray-600">
                                                    {item.name} x {item.quantity}
                                                </p>
                                            ))}
                                            {order.items.length > 2 && (
                                                <p className="text-sm text-amber-600">
                                                    +{order.items.length - 2} more items
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-2">Customer</h4>
                                        <p className="text-sm text-gray-600">{order.customerInfo.name}</p>
                                        <p className="text-sm text-gray-600">{order.customerInfo.phone}</p>
                                    </div>
                                    
                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-2">Total</h4>
                                        <p className="text-2xl font-bold text-amber-600">${order.total.toFixed(2)}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                                    <div className="flex items-center space-x-4">
                                        {order.estimatedTime && (
                                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                                                <FaClock />
                                                <span>Est. {formatDate(order.estimatedTime)}</span>
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div className="flex items-center space-x-2">
                                        <button
                                            onClick={() => viewOrderDetails(order)}
                                            className="flex items-center space-x-2 text-amber-600 hover:text-amber-700 transition-colors"
                                        >
                                            <FaEye />
                                            <span>View Details</span>
                                        </button>
                                        <button
                                            onClick={() => printOrder(order)}
                                            className="flex items-center space-x-2 text-gray-600 hover:text-gray-700 transition-colors"
                                        >
                                            <FaPrint />
                                            <span>Print</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;