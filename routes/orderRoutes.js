const express = require('express');
const router = express.Router();
const Order = require('../models/orderModel');
const Cart = require('../models/cartModel');
const Product = require('../models/productModel');
const authMiddleware = require('../middleware/authMiddleware');

// Create new order
router.post('/', async (req, res) => {
    try {
        const {
            items,
            customerInfo,
            deliveryInfo,
            paymentMethod,
            subtotal,
            discountAmount,
            deliveryFee,
            tax,
            total,
            coupon
        } = req.body;

        // Validate required fields
        if (!items || items.length === 0) {
            return res.status(400).json({ message: 'Order must contain at least one item' });
        }

        if (!customerInfo || !customerInfo.firstName || !customerInfo.email || !customerInfo.phone) {
            return res.status(400).json({ message: 'Customer information is required' });
        }

        // Validate stock availability for all items
        for (const item of items) {
            const product = await Product.findById(item._id);
            if (!product) {
                return res.status(404).json({ message: `Product ${item.name} not found` });
            }
            if (product.stock < item.quantity) {
                return res.status(400).json({ 
                    message: `Insufficient stock for ${item.name}. Available: ${product.stock}` 
                });
            }
        }

        // Generate order ID
        const orderId = `ORD-${Date.now()}`;

        // Create order
        const order = new Order({
            orderId,
            userId: req.user.id,
            items: items.map(item => ({
                productId: item._id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image
            })),
            customerInfo: {
                firstName: customerInfo.firstName,
                lastName: customerInfo.lastName,
                email: customerInfo.email,
                phone: customerInfo.phone,
                address: customerInfo.address,
                city: customerInfo.city,
                zipCode: customerInfo.zipCode,
                specialInstructions: customerInfo.specialInstructions
            },
            deliveryInfo: {
                type: deliveryInfo.type,
                address: deliveryInfo.address,
                phone: deliveryInfo.phone,
                notes: deliveryInfo.notes
            },
            paymentInfo: {
                method: paymentMethod,
                status: 'completed' // In real app, this would be set after payment processing
            },
            pricing: {
                subtotal,
                discountAmount,
                deliveryFee,
                tax,
                total
            },
            coupon: coupon ? {
                code: coupon,
                discountAmount
            } : undefined,
            status: 'confirmed',
            estimatedDeliveryTime: new Date(Date.now() + (deliveryInfo.type === 'pickup' ? 20 * 60000 : 45 * 60000))
        });

        await order.save();

        // Update product stock
        for (const item of items) {
            await Product.findByIdAndUpdate(
                item._id,
                { $inc: { stock: -item.quantity } }
            );
        }

        // Clear user's cart
        await Cart.findOneAndUpdate(
            { userId: req.user.id },
            { items: [], coupon: undefined }
        );

        res.status(201).json({
            message: 'Order created successfully',
            orderId: order.orderId,
            order
        });

    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get user's orders
router.get('/', authMiddleware, async (req, res) => {
    try {
        const { page = 1, limit = 10, status } = req.query;
        
        const query = { userId: req.user.id };
        if (status) {
            query.status = status;
        }

        const orders = await Order.find(query)
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .populate('items.productId', 'name image category');

        const total = await Order.countDocuments(query);

        res.json({
            orders,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            total
        });

    } catch (error) {
        console.error('Error fetching orders:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get specific order
router.get('/:orderId', authMiddleware, async (req, res) => {
    try {
        const { orderId } = req.params;

        const order = await Order.findOne({ 
            orderId, 
            userId: req.user.id 
        }).populate('items.productId', 'name image category');

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);

    } catch (error) {
        console.error('Error fetching order:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update order status (for restaurant staff)
router.put('/:orderId/status', authMiddleware, async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        const validStatuses = ['confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled'];
        
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const order = await Order.findOneAndUpdate(
            { orderId },
            { 
                status,
                ...(status === 'delivered' && { deliveredAt: new Date() })
            },
            { new: true }
        );

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.json(order);

    } catch (error) {
        console.error('Error updating order status:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Cancel order
router.put('/:orderId/cancel', authMiddleware, async (req, res) => {
    try {
        const { orderId } = req.params;
        const { reason } = req.body;

        const order = await Order.findOne({ 
            orderId, 
            userId: req.user.id 
        });

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        // Only allow cancellation if order is not yet preparing
        if (['preparing', 'ready', 'out_for_delivery', 'delivered'].includes(order.status)) {
            return res.status(400).json({ 
                message: 'Order cannot be cancelled at this stage' 
            });
        }

        order.status = 'cancelled';
        order.cancellationReason = reason;
        order.cancelledAt = new Date();

        await order.save();

        // Restore product stock
        for (const item of order.items) {
            await Product.findByIdAndUpdate(
                item.productId,
                { $inc: { stock: item.quantity } }
            );
        }

        res.json(order);

    } catch (error) {
        console.error('Error cancelling order:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Add review to order
router.post('/:orderId/review', authMiddleware, async (req, res) => {
    try {
        const { orderId } = req.params;
        const { rating, comment } = req.body;

        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({ message: 'Rating must be between 1 and 5' });
        }

        const order = await Order.findOne({ 
            orderId, 
            userId: req.user.id 
        });

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (order.status !== 'delivered') {
            return res.status(400).json({ 
                message: 'Can only review delivered orders' 
            });
        }

        if (order.review) {
            return res.status(400).json({ 
                message: 'Order already reviewed' 
            });
        }

        order.review = {
            rating,
            comment,
            createdAt: new Date()
        };

        await order.save();

        res.json(order);

    } catch (error) {
        console.error('Error adding review:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get order statistics (for dashboard)
router.get('/stats/summary', authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;

        const stats = await Order.aggregate([
            { $match: { userId: userId } },
            {
                $group: {
                    _id: null,
                    totalOrders: { $sum: 1 },
                    totalSpent: { $sum: '$pricing.total' },
                    averageOrderValue: { $avg: '$pricing.total' },
                    completedOrders: {
                        $sum: { $cond: [{ $eq: ['$status', 'delivered'] }, 1, 0] }
                    }
                }
            }
        ]);

        const recentOrders = await Order.find({ userId })
            .sort({ createdAt: -1 })
            .limit(5)
            .select('orderId status pricing.total createdAt');

        const statusCounts = await Order.aggregate([
            { $match: { userId: userId } },
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 }
                }
            }
        ]);

        res.json({
            summary: stats[0] || {
                totalOrders: 0,
                totalSpent: 0,
                averageOrderValue: 0,
                completedOrders: 0
            },
            recentOrders,
            statusCounts
        });

    } catch (error) {
        console.error('Error fetching order stats:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Reorder (create new order from existing order)
router.post('/:orderId/reorder', authMiddleware, async (req, res) => {
    try {
        const { orderId } = req.params;

        const originalOrder = await Order.findOne({ 
            orderId, 
            userId: req.user.id 
        }).populate('items.productId');

        if (!originalOrder) {
            return res.status(404).json({ message: 'Original order not found' });
        }

        // Check if all items are still available
        const unavailableItems = [];
        for (const item of originalOrder.items) {
            const product = await Product.findById(item.productId);
            if (!product || product.stock < item.quantity) {
                unavailableItems.push(item.name);
            }
        }

        if (unavailableItems.length > 0) {
            return res.status(400).json({ 
                message: `Some items are no longer available: ${unavailableItems.join(', ')}` 
            });
        }

        // Add items to cart
        let cart = await Cart.findOne({ userId: req.user.id });
        if (!cart) {
            cart = new Cart({ userId: req.user.id, items: [] });
        }

        for (const item of originalOrder.items) {
            const existingItemIndex = cart.items.findIndex(
                cartItem => cartItem.productId.toString() === item.productId._id.toString()
            );

            if (existingItemIndex > -1) {
                cart.items[existingItemIndex].quantity += item.quantity;
            } else {
                cart.items.push({
                    productId: item.productId._id,
                    quantity: item.quantity,
                    price: item.price
                });
            }
        }

        await cart.save();
        await cart.populate('items.productId');

        res.json({
            message: 'Items added to cart successfully',
            cart
        });

    } catch (error) {
        console.error('Error reordering:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;