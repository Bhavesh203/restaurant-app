const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    },
    image: {
        type: String
    }
}, { _id: false });

const customerInfoSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    address: {
        type: String,
        trim: true
    },
    city: {
        type: String,
        trim: true
    },
    zipCode: {
        type: String,
        trim: true
    },
    specialInstructions: {
        type: String,
        trim: true
    }
}, { _id: false });

const deliveryInfoSchema = new mongoose.Schema({
    type: {
        type: String,
        enum: ['pickup', 'delivery'],
        required: true,
        default: 'pickup'
    },
    address: {
        type: String,
        trim: true
    },
    phone: {
        type: String,
        trim: true
    },
    notes: {
        type: String,
        trim: true
    }
}, { _id: false });

const paymentInfoSchema = new mongoose.Schema({
    method: {
        type: String,
        enum: ['card', 'paypal', 'apple', 'google', 'cash'],
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed', 'refunded'],
        default: 'pending'
    },
    transactionId: {
        type: String
    },
    paymentDate: {
        type: Date
    }
}, { _id: false });

const pricingSchema = new mongoose.Schema({
    subtotal: {
        type: Number,
        required: true,
        min: 0
    },
    discountAmount: {
        type: Number,
        default: 0,
        min: 0
    },
    deliveryFee: {
        type: Number,
        default: 0,
        min: 0
    },
    tax: {
        type: Number,
        required: true,
        min: 0
    },
    total: {
        type: Number,
        required: true,
        min: 0
    }
}, { _id: false });

const couponSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        uppercase: true
    },
    discountAmount: {
        type: Number,
        required: true,
        min: 0
    }
}, { _id: false });

const reviewSchema = new mongoose.Schema({
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, { _id: false });

const orderSchema = new mongoose.Schema({
    orderId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    items: [orderItemSchema],
    customerInfo: customerInfoSchema,
    deliveryInfo: deliveryInfoSchema,
    paymentInfo: paymentInfoSchema,
    pricing: pricingSchema,
    coupon: couponSchema,
    status: {
        type: String,
        enum: ['confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled'],
        default: 'confirmed',
        index: true
    },
    estimatedDeliveryTime: {
        type: Date
    },
    deliveredAt: {
        type: Date
    },
    cancelledAt: {
        type: Date
    },
    cancellationReason: {
        type: String,
        trim: true
    },
    review: reviewSchema,
    notes: {
        type: String,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        index: true
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt field before saving
orderSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Virtual for full customer name
orderSchema.virtual('customerInfo.fullName').get(function() {
    return `${this.customerInfo.firstName} ${this.customerInfo.lastName}`;
});

// Virtual for order age in minutes
orderSchema.virtual('ageInMinutes').get(function() {
    return Math.floor((Date.now() - this.createdAt) / (1000 * 60));
});

// Virtual for estimated delivery time remaining
orderSchema.virtual('timeRemaining').get(function() {
    if (!this.estimatedDeliveryTime) return null;
    const remaining = this.estimatedDeliveryTime - Date.now();
    return remaining > 0 ? Math.floor(remaining / (1000 * 60)) : 0;
});

// Virtual for order total items count
orderSchema.virtual('totalItems').get(function() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
});

// Virtual for order status display
orderSchema.virtual('statusDisplay').get(function() {
    const statusMap = {
        'confirmed': 'Order Confirmed',
        'preparing': 'Preparing Your Order',
        'ready': 'Ready for Pickup',
        'out_for_delivery': 'Out for Delivery',
        'delivered': 'Delivered',
        'cancelled': 'Cancelled'
    };
    return statusMap[this.status] || this.status;
});

// Ensure virtual fields are serialized
orderSchema.set('toJSON', { virtuals: true });
orderSchema.set('toObject', { virtuals: true });

// Indexes for better query performance
orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ 'customerInfo.email': 1 });
orderSchema.index({ 'customerInfo.phone': 1 });
orderSchema.index({ estimatedDeliveryTime: 1 });

// Method to update order status
orderSchema.methods.updateStatus = function(newStatus, notes = '') {
    const validTransitions = {
        'confirmed': ['preparing', 'cancelled'],
        'preparing': ['ready', 'out_for_delivery', 'cancelled'],
        'ready': ['out_for_delivery', 'delivered', 'cancelled'],
        'out_for_delivery': ['delivered', 'cancelled'],
        'delivered': [],
        'cancelled': []
    };

    if (!validTransitions[this.status].includes(newStatus)) {
        throw new Error(`Cannot transition from ${this.status} to ${newStatus}`);
    }

    this.status = newStatus;
    if (notes) this.notes = notes;

    if (newStatus === 'delivered') {
        this.deliveredAt = new Date();
    } else if (newStatus === 'cancelled') {
        this.cancelledAt = new Date();
    }

    return this.save();
};

// Method to add review
orderSchema.methods.addReview = function(rating, comment) {
    if (this.status !== 'delivered') {
        throw new Error('Can only review delivered orders');
    }

    if (this.review) {
        throw new Error('Order already reviewed');
    }

    this.review = {
        rating,
        comment,
        createdAt: new Date()
    };

    return this.save();
};

// Method to cancel order
orderSchema.methods.cancel = function(reason) {
    if (['preparing', 'ready', 'out_for_delivery', 'delivered'].includes(this.status)) {
        throw new Error('Order cannot be cancelled at this stage');
    }

    this.status = 'cancelled';
    this.cancellationReason = reason;
    this.cancelledAt = new Date();

    return this.save();
};

// Static method to generate order ID
orderSchema.statics.generateOrderId = function() {
    return `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

// Static method to get orders by status
orderSchema.statics.getOrdersByStatus = function(status, limit = 50) {
    return this.find({ status })
        .sort({ createdAt: -1 })
        .limit(limit)
        .populate('items.productId', 'name image category');
};

// Static method to get user's recent orders
orderSchema.statics.getUserRecentOrders = function(userId, limit = 10) {
    return this.find({ userId })
        .sort({ createdAt: -1 })
        .limit(limit)
        .populate('items.productId', 'name image category');
};

// Static method to get orders by date range
orderSchema.statics.getOrdersByDateRange = function(startDate, endDate) {
    return this.find({
        createdAt: {
            $gte: startDate,
            $lte: endDate
        }
    }).sort({ createdAt: -1 });
};

// Static method to get order statistics
orderSchema.statics.getOrderStats = async function(userId = null) {
    const matchStage = userId ? { userId: new mongoose.Types.ObjectId(userId) } : {};
    
    const stats = await this.aggregate([
        { $match: matchStage },
        {
            $group: {
                _id: null,
                totalOrders: { $sum: 1 },
                totalRevenue: { $sum: '$pricing.total' },
                averageOrderValue: { $avg: '$pricing.total' },
                completedOrders: {
                    $sum: { $cond: [{ $eq: ['$status', 'delivered'] }, 1, 0] }
                },
                cancelledOrders: {
                    $sum: { $cond: [{ $eq: ['$status', 'cancelled'] }, 1, 0] }
                }
            }
        }
    ]);

    const statusBreakdown = await this.aggregate([
        { $match: matchStage },
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        }
    ]);

    return {
        summary: stats[0] || {
            totalOrders: 0,
            totalRevenue: 0,
            averageOrderValue: 0,
            completedOrders: 0,
            cancelledOrders: 0
        },
        statusBreakdown
    };
};

// Static method to search orders
orderSchema.statics.searchOrders = function(query, options = {}) {
    const {
        userId,
        status,
        startDate,
        endDate,
        customerEmail,
        customerPhone,
        page = 1,
        limit = 20
    } = options;

    const searchQuery = {};

    if (userId) searchQuery.userId = userId;
    if (status) searchQuery.status = status;
    if (customerEmail) searchQuery['customerInfo.email'] = new RegExp(customerEmail, 'i');
    if (customerPhone) searchQuery['customerInfo.phone'] = new RegExp(customerPhone, 'i');
    
    if (startDate || endDate) {
        searchQuery.createdAt = {};
        if (startDate) searchQuery.createdAt.$gte = new Date(startDate);
        if (endDate) searchQuery.createdAt.$lte = new Date(endDate);
    }

    if (query) {
        searchQuery.$or = [
            { orderId: new RegExp(query, 'i') },
            { 'customerInfo.firstName': new RegExp(query, 'i') },
            { 'customerInfo.lastName': new RegExp(query, 'i') },
            { 'customerInfo.email': new RegExp(query, 'i') },
            { 'customerInfo.phone': new RegExp(query, 'i') }
        ];
    }

    return this.find(searchQuery)
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip((page - 1) * limit)
        .populate('items.productId', 'name image category');
};

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;