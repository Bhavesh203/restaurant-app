const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 1,
        default: 1
    },
    price: {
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
    discount: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    freeDelivery: {
        type: Boolean,
        default: false
    }
}, { _id: false });

const cartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    items: [cartItemSchema],
    coupon: couponSchema,
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update the updatedAt field before saving
cartSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Virtual for cart subtotal
cartSchema.virtual('subtotal').get(function() {
    return this.items.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);
});

// Virtual for discount amount
cartSchema.virtual('discountAmount').get(function() {
    if (!this.coupon) return 0;
    return (this.subtotal * this.coupon.discount) / 100;
});

// Virtual for delivery fee
cartSchema.virtual('deliveryFee').get(function() {
    if (this.coupon && this.coupon.freeDelivery) return 0;
    return 5.99; // Default delivery fee
});

// Virtual for tax amount (8%)
cartSchema.virtual('tax').get(function() {
    return (this.subtotal - this.discountAmount) * 0.08;
});

// Virtual for total amount
cartSchema.virtual('total').get(function() {
    return this.subtotal - this.discountAmount + this.deliveryFee + this.tax;
});

// Virtual for item count
cartSchema.virtual('itemCount').get(function() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
});

// Ensure virtual fields are serialized
cartSchema.set('toJSON', { virtuals: true });
cartSchema.set('toObject', { virtuals: true });

// Index for faster queries
cartSchema.index({ userId: 1 });
cartSchema.index({ updatedAt: 1 });

// Method to add item to cart
cartSchema.methods.addItem = function(productId, quantity, price) {
    const existingItemIndex = this.items.findIndex(
        item => item.productId.toString() === productId.toString()
    );

    if (existingItemIndex > -1) {
        this.items[existingItemIndex].quantity += quantity;
    } else {
        this.items.push({ productId, quantity, price });
    }

    return this.save();
};

// Method to update item quantity
cartSchema.methods.updateItemQuantity = function(productId, quantity) {
    if (quantity <= 0) {
        this.items = this.items.filter(
            item => item.productId.toString() !== productId.toString()
        );
    } else {
        const itemIndex = this.items.findIndex(
            item => item.productId.toString() === productId.toString()
        );
        
        if (itemIndex > -1) {
            this.items[itemIndex].quantity = quantity;
        }
    }

    return this.save();
};

// Method to remove item from cart
cartSchema.methods.removeItem = function(productId) {
    this.items = this.items.filter(
        item => item.productId.toString() !== productId.toString()
    );

    return this.save();
};

// Method to clear cart
cartSchema.methods.clear = function() {
    this.items = [];
    this.coupon = undefined;
    return this.save();
};

// Method to apply coupon
cartSchema.methods.applyCoupon = function(couponData) {
    this.coupon = couponData;
    return this.save();
};

// Method to remove coupon
cartSchema.methods.removeCoupon = function() {
    this.coupon = undefined;
    return this.save();
};

// Static method to find or create cart for user
cartSchema.statics.findOrCreateForUser = async function(userId) {
    let cart = await this.findOne({ userId }).populate('items.productId');
    
    if (!cart) {
        cart = new this({ userId, items: [] });
        await cart.save();
        await cart.populate('items.productId');
    }
    
    return cart;
};

// Static method to get cart with populated items
cartSchema.statics.getPopulatedCart = function(userId) {
    return this.findOne({ userId }).populate({
        path: 'items.productId',
        select: 'name price image category stock description'
    });
};

const Cart = mongoose.model('Cart', cartSchema);

module.exports = Cart;