const express = require('express');
const router = express.Router();
const Cart = require('../models/cartModel');
const Product = require('../models/productModel');
const authMiddleware = require('../middleware/authMiddleware');

// Get user's cart
router.get('/', authMiddleware, async (req, res) => {
    try {
        let cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');
        
        if (!cart) {
            cart = new Cart({ userId: req.user.id, items: [] });
            await cart.save();
        }

        res.json(cart);
    } catch (error) {
        console.error('Error fetching cart:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Add item to cart
router.post('/add', authMiddleware, async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;

        // Validate product exists
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // Check stock availability
        if (product.stock < quantity) {
            return res.status(400).json({ message: 'Insufficient stock' });
        }

        let cart = await Cart.findOne({ userId: req.user.id });
        
        if (!cart) {
            cart = new Cart({ userId: req.user.id, items: [] });
        }

        // Check if item already exists in cart
        const existingItemIndex = cart.items.findIndex(
            item => item.productId.toString() === productId
        );

        if (existingItemIndex > -1) {
            // Update quantity
            const newQuantity = cart.items[existingItemIndex].quantity + quantity;
            
            if (newQuantity > product.stock) {
                return res.status(400).json({ message: 'Insufficient stock' });
            }
            
            cart.items[existingItemIndex].quantity = newQuantity;
        } else {
            // Add new item
            cart.items.push({
                productId,
                quantity,
                price: product.price
            });
        }

        await cart.save();
        await cart.populate('items.productId');

        res.json(cart);
    } catch (error) {
        console.error('Error adding to cart:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Update item quantity in cart
router.put('/update', authMiddleware, async (req, res) => {
    try {
        const { productId, quantity } = req.body;

        if (quantity < 0) {
            return res.status(400).json({ message: 'Quantity cannot be negative' });
        }

        const cart = await Cart.findOne({ userId: req.user.id });
        
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        if (quantity === 0) {
            // Remove item from cart
            cart.items = cart.items.filter(
                item => item.productId.toString() !== productId
            );
        } else {
            // Update quantity
            const itemIndex = cart.items.findIndex(
                item => item.productId.toString() === productId
            );

            if (itemIndex === -1) {
                return res.status(404).json({ message: 'Item not found in cart' });
            }

            // Check stock availability
            const product = await Product.findById(productId);
            if (quantity > product.stock) {
                return res.status(400).json({ message: 'Insufficient stock' });
            }

            cart.items[itemIndex].quantity = quantity;
        }

        await cart.save();
        await cart.populate('items.productId');

        res.json(cart);
    } catch (error) {
        console.error('Error updating cart:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Remove item from cart
router.delete('/remove/:productId', authMiddleware, async (req, res) => {
    try {
        const { productId } = req.params;

        const cart = await Cart.findOne({ userId: req.user.id });
        
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        cart.items = cart.items.filter(
            item => item.productId.toString() !== productId
        );

        await cart.save();
        await cart.populate('items.productId');

        res.json(cart);
    } catch (error) {
        console.error('Error removing from cart:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Clear cart
router.delete('/clear', authMiddleware, async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user.id });
        
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        cart.items = [];
        await cart.save();

        res.json(cart);
    } catch (error) {
        console.error('Error clearing cart:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Apply coupon
router.post('/apply-coupon', authMiddleware, async (req, res) => {
    try {
        const { couponCode } = req.body;
        
        // Mock coupon validation - in real app, you'd have a Coupon model
        const validCoupons = {
            'WELCOME10': { discount: 10, minOrder: 0 },
            'SAVE20': { discount: 20, minOrder: 50 },
            'FREESHIP': { discount: 0, freeDelivery: true, minOrder: 0 },
            'STUDENT15': { discount: 15, minOrder: 0 }
        };

        const coupon = validCoupons[couponCode.toUpperCase()];
        
        if (!coupon) {
            return res.status(400).json({ message: 'Invalid coupon code' });
        }

        const cart = await Cart.findOne({ userId: req.user.id }).populate('items.productId');
        
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        // Calculate subtotal
        const subtotal = cart.items.reduce((total, item) => {
            return total + (item.price * item.quantity);
        }, 0);

        if (subtotal < coupon.minOrder) {
            return res.status(400).json({ 
                message: `Minimum order of $${coupon.minOrder} required for this coupon` 
            });
        }

        cart.coupon = {
            code: couponCode.toUpperCase(),
            discount: coupon.discount,
            freeDelivery: coupon.freeDelivery || false
        };

        await cart.save();

        res.json(cart);
    } catch (error) {
        console.error('Error applying coupon:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Remove coupon
router.delete('/remove-coupon', authMiddleware, async (req, res) => {
    try {
        const cart = await Cart.findOne({ userId: req.user.id });
        
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        cart.coupon = undefined;
        await cart.save();
        await cart.populate('items.productId');

        res.json(cart);
    } catch (error) {
        console.error('Error removing coupon:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;