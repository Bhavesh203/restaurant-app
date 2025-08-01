const mongoose = require('mongoose');

const nutritionSchema = new mongoose.Schema({
    calories: {
        type: Number,
        min: 0
    },
    protein: {
        type: Number,
        min: 0
    },
    carbs: {
        type: Number,
        min: 0
    },
    fat: {
        type: Number,
        min: 0
    },
    fiber: {
        type: Number,
        min: 0
    },
    sugar: {
        type: Number,
        min: 0
    },
    sodium: {
        type: Number,
        min: 0
    }
}, { _id: false });

const reviewSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    userName: {
        type: String,
        required: true,
        trim: true
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    comment: {
        type: String,
        trim: true,
        maxlength: 500
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const variantSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    description: {
        type: String,
        trim: true
    }
}, { _id: false });

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100,
        index: true
    },
    description: {
        type: String,
        required: true,
        trim: true,
        maxlength: 500
    },
    shortDescription: {
        type: String,
        trim: true,
        maxlength: 150
    },
    price: {
        type: Number,
        required: true,
        min: 0,
        index: true
    },
    originalPrice: {
        type: Number,
        min: 0
    },
    category: {
        type: String,
        required: true,
        enum: ['appetizers', 'main-course', 'desserts', 'beverages', 'salads', 'soups', 'sides', 'specials'],
        index: true
    },
    subcategory: {
        type: String,
        trim: true
    },
    image: {
        type: String,
        required: true
    },
    images: [{
        type: String
    }],
    ingredients: [{
        type: String,
        trim: true
    }],
    allergens: [{
        type: String,
        enum: ['gluten', 'dairy', 'nuts', 'eggs', 'soy', 'shellfish', 'fish', 'sesame'],
        lowercase: true
    }],
    dietaryInfo: [{
        type: String,
        enum: ['vegetarian', 'vegan', 'gluten-free', 'dairy-free', 'keto', 'low-carb', 'high-protein', 'organic'],
        lowercase: true
    }],
    spiceLevel: {
        type: String,
        enum: ['mild', 'medium', 'hot', 'extra-hot'],
        default: 'mild'
    },
    preparationTime: {
        type: Number,
        min: 0,
        default: 15
    },
    servingSize: {
        type: String,
        default: '1 serving'
    },
    nutrition: nutritionSchema,
    variants: [variantSchema],
    isAvailable: {
        type: Boolean,
        default: true,
        index: true
    },
    isPopular: {
        type: Boolean,
        default: false,
        index: true
    },
    isFeatured: {
        type: Boolean,
        default: false,
        index: true
    },
    isNewItem: {
        type: Boolean,
        default: false,
        index: true
    },
    stock: {
        type: Number,
        min: 0,
        default: 100
    },
    soldCount: {
        type: Number,
        min: 0,
        default: 0
    },
    viewCount: {
        type: Number,
        min: 0,
        default: 0
    },
    reviews: [reviewSchema],
    tags: [{
        type: String,
        lowercase: true,
        trim: true
    }],
    chef: {
        type: String,
        trim: true
    },
    origin: {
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
productSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Virtual for average rating
productSchema.virtual('averageRating').get(function() {
    if (this.reviews.length === 0) return 0;
    const sum = this.reviews.reduce((acc, review) => acc + review.rating, 0);
    return Math.round((sum / this.reviews.length) * 10) / 10;
});

// Virtual for total reviews count
productSchema.virtual('reviewCount').get(function() {
    return this.reviews.length;
});

// Virtual for discount percentage
productSchema.virtual('discountPercentage').get(function() {
    if (!this.originalPrice || this.originalPrice <= this.price) return 0;
    return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
});

// Virtual for availability status
productSchema.virtual('availabilityStatus').get(function() {
    if (!this.isAvailable) return 'unavailable';
    if (this.stock === 0) return 'out_of_stock';
    if (this.stock <= 5) return 'low_stock';
    return 'in_stock';
});

// Virtual for price display
productSchema.virtual('priceDisplay').get(function() {
    return `₹${this.price.toFixed(2)}`;
});

// Virtual for original price display
productSchema.virtual('originalPriceDisplay').get(function() {
    return this.originalPrice ? `₹${this.originalPrice.toFixed(2)}` : null;
});

// Virtual for dietary badges
productSchema.virtual('dietaryBadges').get(function() {
    const badges = [];
    if (this.dietaryInfo.includes('vegetarian')) badges.push({ text: 'Veg', color: 'green' });
    if (this.dietaryInfo.includes('vegan')) badges.push({ text: 'Vegan', color: 'green' });
    if (this.dietaryInfo.includes('gluten-free')) badges.push({ text: 'GF', color: 'blue' });
    if (this.dietaryInfo.includes('keto')) badges.push({ text: 'Keto', color: 'purple' });
    if (this.spiceLevel !== 'mild') badges.push({ text: this.spiceLevel.toUpperCase(), color: 'red' });
    return badges;
});

// Ensure virtual fields are serialized
productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });

// Indexes for better query performance
productSchema.index({ name: 'text', description: 'text', tags: 'text' });
productSchema.index({ category: 1, isAvailable: 1 });
productSchema.index({ price: 1, category: 1 });
productSchema.index({ isPopular: 1, averageRating: -1 });
productSchema.index({ isFeatured: 1, createdAt: -1 });
productSchema.index({ createdAt: -1 });

// Method to add review
productSchema.methods.addReview = function(userId, userName, rating, comment) {
    // Check if user already reviewed this product
    const existingReview = this.reviews.find(review => review.userId.toString() === userId.toString());
    if (existingReview) {
        throw new Error('User has already reviewed this product');
    }

    this.reviews.push({
        userId,
        userName,
        rating,
        comment,
        createdAt: new Date()
    });

    return this.save();
};

// Method to update review
productSchema.methods.updateReview = function(userId, rating, comment) {
    const review = this.reviews.find(review => review.userId.toString() === userId.toString());
    if (!review) {
        throw new Error('Review not found');
    }

    review.rating = rating;
    review.comment = comment;

    return this.save();
};

// Method to delete review
productSchema.methods.deleteReview = function(userId) {
    const reviewIndex = this.reviews.findIndex(review => review.userId.toString() === userId.toString());
    if (reviewIndex === -1) {
        throw new Error('Review not found');
    }

    this.reviews.splice(reviewIndex, 1);
    return this.save();
};

// Method to increment view count
productSchema.methods.incrementViewCount = function() {
    this.viewCount += 1;
    return this.save();
};

// Method to increment sold count
productSchema.methods.incrementSoldCount = function(quantity = 1) {
    this.soldCount += quantity;
    if (this.stock > 0) {
        this.stock = Math.max(0, this.stock - quantity);
    }
    return this.save();
};

// Method to update stock
productSchema.methods.updateStock = function(newStock) {
    this.stock = Math.max(0, newStock);
    return this.save();
};

// Static method to get products by category
productSchema.statics.getByCategory = function(category, options = {}) {
    const { limit = 20, sort = '-createdAt', isAvailable = true } = options;
    
    const query = { category };
    if (isAvailable !== null) query.isAvailable = isAvailable;

    return this.find(query)
        .sort(sort)
        .limit(limit);
};

// Static method to get popular products
productSchema.statics.getPopular = function(limit = 10) {
    return this.find({ isPopular: true, isAvailable: true })
        .sort({ soldCount: -1, averageRating: -1 })
        .limit(limit);
};

// Static method to get featured products
productSchema.statics.getFeatured = function(limit = 6) {
    return this.find({ isFeatured: true, isAvailable: true })
        .sort({ createdAt: -1 })
        .limit(limit);
};

// Static method to get new items
productSchema.statics.getNewItems = function(limit = 8) {
    return this.find({ isNewItem: true, isAvailable: true })
        .sort({ createdAt: -1 })
        .limit(limit);
};

// Static method to search products
productSchema.statics.searchProducts = function(query, options = {}) {
    const {
        category,
        minPrice,
        maxPrice,
        dietaryInfo,
        spiceLevel,
        isAvailable = true,
        sortBy = 'relevance',
        page = 1,
        limit = 20
    } = options;

    const searchQuery = {
        $text: { $search: query }
    };

    if (category) searchQuery.category = category;
    if (isAvailable !== null) searchQuery.isAvailable = isAvailable;
    if (minPrice !== undefined) searchQuery.price = { $gte: minPrice };
    if (maxPrice !== undefined) {
        searchQuery.price = searchQuery.price || {};
        searchQuery.price.$lte = maxPrice;
    }
    if (dietaryInfo && dietaryInfo.length > 0) {
        searchQuery.dietaryInfo = { $in: dietaryInfo };
    }
    if (spiceLevel) searchQuery.spiceLevel = spiceLevel;

    let sortOption = {};
    switch (sortBy) {
        case 'price_low':
            sortOption = { price: 1 };
            break;
        case 'price_high':
            sortOption = { price: -1 };
            break;
        case 'rating':
            sortOption = { averageRating: -1 };
            break;
        case 'popular':
            sortOption = { soldCount: -1 };
            break;
        case 'newest':
            sortOption = { createdAt: -1 };
            break;
        default:
            sortOption = { score: { $meta: 'textScore' } };
    }

    return this.find(searchQuery, { score: { $meta: 'textScore' } })
        .sort(sortOption)
        .skip((page - 1) * limit)
        .limit(limit);
};

// Static method to get products with filters
productSchema.statics.getWithFilters = function(filters = {}) {
    const {
        category,
        minPrice,
        maxPrice,
        dietaryInfo,
        allergens,
        spiceLevel,
        isAvailable = true,
        isPopular,
        isFeatured,
        sortBy = 'createdAt',
        sortOrder = -1,
        page = 1,
        limit = 20
    } = filters;

    const query = {};

    if (category) query.category = category;
    if (isAvailable !== null) query.isAvailable = isAvailable;
    if (isPopular !== undefined) query.isPopular = isPopular;
    if (isFeatured !== undefined) query.isFeatured = isFeatured;
    
    if (minPrice !== undefined || maxPrice !== undefined) {
        query.price = {};
        if (minPrice !== undefined) query.price.$gte = minPrice;
        if (maxPrice !== undefined) query.price.$lte = maxPrice;
    }

    if (dietaryInfo && dietaryInfo.length > 0) {
        query.dietaryInfo = { $in: dietaryInfo };
    }

    if (allergens && allergens.length > 0) {
        query.allergens = { $nin: allergens };
    }

    if (spiceLevel) query.spiceLevel = spiceLevel;

    const sortOption = {};
    sortOption[sortBy] = sortOrder;

    return this.find(query)
        .sort(sortOption)
        .skip((page - 1) * limit)
        .limit(limit);
};

// Static method to get product statistics
productSchema.statics.getStats = async function() {
    const stats = await this.aggregate([
        {
            $group: {
                _id: null,
                totalProducts: { $sum: 1 },
                availableProducts: {
                    $sum: { $cond: [{ $eq: ['$isAvailable', true] }, 1, 0] }
                },
                averagePrice: { $avg: '$price' },
                totalSold: { $sum: '$soldCount' },
                totalViews: { $sum: '$viewCount' }
            }
        }
    ]);

    const categoryStats = await this.aggregate([
        {
            $group: {
                _id: '$category',
                count: { $sum: 1 },
                averagePrice: { $avg: '$price' },
                totalSold: { $sum: '$soldCount' }
            }
        },
        { $sort: { count: -1 } }
    ]);

    return {
        summary: stats[0] || {
            totalProducts: 0,
            availableProducts: 0,
            averagePrice: 0,
            totalSold: 0,
            totalViews: 0
        },
        categoryBreakdown: categoryStats
    };
};

const Product = mongoose.model('Product', productSchema);

module.exports = Product;