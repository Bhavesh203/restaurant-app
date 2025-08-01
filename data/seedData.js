const sampleProducts = [
    {
        id: 1,
        name: "Margherita Pizza",
        description: "Classic Italian pizza with fresh tomatoes, mozzarella cheese, and basil leaves on a crispy thin crust.",
        shortDescription: "Classic pizza with tomatoes, mozzarella, and basil",
        price: 299,
        originalPrice: 349,
        category: "main-course",
        subcategory: "pizza",
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600&h=600&fit=crop"
        ],
        ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella cheese", "Fresh basil", "Olive oil"],
        allergens: ["gluten", "dairy"],
        dietaryInfo: ["vegetarian"],
        spiceLevel: "mild",
        preparationTime: 20,
        servingSize: "1 pizza (8 slices)",
        nutrition: {
            calories: 280,
            protein: 12,
            carbs: 35,
            fat: 10,
            fiber: 2,
            sugar: 4,
            sodium: 590
        },
        variants: [
            { name: "Regular", price: 299, description: "8 inch pizza" },
            { name: "Large", price: 449, description: "12 inch pizza" }
        ],
        isAvailable: true,
        isPopular: true,
        isFeatured: true,
        isNewItem: false,
        stock: 25,
        soldCount: 156,
        viewCount: 1240,
        tags: ["pizza", "italian", "cheese", "vegetarian"],
        chef: "Marco Rossi",
        origin: "Italy"
    },
    {
        id: 2,
        name: "Chicken Tikka Masala",
        description: "Tender chicken pieces marinated in yogurt and spices, cooked in a rich, creamy tomato-based curry sauce.",
        shortDescription: "Creamy chicken curry with aromatic spices",
        price: 399,
        originalPrice: 449,
        category: "main-course",
        subcategory: "curry",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=600&h=600&fit=crop"
        ],
        ingredients: ["Chicken breast", "Yogurt", "Tomatoes", "Cream", "Garam masala", "Ginger", "Garlic", "Onions"],
        allergens: ["dairy"],
        dietaryInfo: ["high-protein"],
        spiceLevel: "medium",
        preparationTime: 35,
        servingSize: "1 portion with rice",
        nutrition: {
            calories: 420,
            protein: 32,
            carbs: 18,
            fat: 24,
            fiber: 3,
            sugar: 12,
            sodium: 780
        },
        variants: [
            { name: "Regular", price: 399, description: "Single portion" },
            { name: "Family Pack", price: 699, description: "Serves 2-3 people" }
        ],
        isAvailable: true,
        isPopular: true,
        isFeatured: false,
        isNewItem: false,
        stock: 18,
        soldCount: 203,
        viewCount: 1580,
        tags: ["chicken", "curry", "indian", "spicy", "protein"],
        chef: "Rajesh Kumar",
        origin: "India"
    },
    {
        id: 3,
        name: "Caesar Salad",
        description: "Fresh romaine lettuce tossed with parmesan cheese, croutons, and our signature Caesar dressing.",
        shortDescription: "Classic salad with romaine, parmesan, and Caesar dressing",
        price: 249,
        category: "salads",
        subcategory: "green-salad",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=600&fit=crop"
        ],
        ingredients: ["Romaine lettuce", "Parmesan cheese", "Croutons", "Caesar dressing", "Lemon", "Black pepper"],
        allergens: ["dairy", "gluten"],
        dietaryInfo: ["vegetarian", "low-carb"],
        spiceLevel: "mild",
        preparationTime: 10,
        servingSize: "1 large bowl",
        nutrition: {
            calories: 180,
            protein: 8,
            carbs: 12,
            fat: 12,
            fiber: 4,
            sugar: 3,
            sodium: 420
        },
        variants: [
            { name: "Regular", price: 249, description: "Standard portion" },
            { name: "With Grilled Chicken", price: 349, description: "Add grilled chicken breast" }
        ],
        isAvailable: true,
        isPopular: false,
        isFeatured: false,
        isNewItem: false,
        stock: 30,
        soldCount: 89,
        viewCount: 650,
        tags: ["salad", "healthy", "vegetarian", "fresh"],
        chef: "Emily Johnson",
        origin: "Mediterranean"
    },
    {
        id: 4,
        name: "Chocolate Lava Cake",
        description: "Decadent chocolate cake with a molten chocolate center, served warm with vanilla ice cream.",
        shortDescription: "Warm chocolate cake with molten center and ice cream",
        price: 199,
        category: "desserts",
        subcategory: "cake",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&h=600&fit=crop"
        ],
        ingredients: ["Dark chocolate", "Butter", "Eggs", "Sugar", "Flour", "Vanilla ice cream"],
        allergens: ["eggs", "dairy", "gluten"],
        dietaryInfo: [],
        spiceLevel: "mild",
        preparationTime: 25,
        servingSize: "1 individual cake",
        nutrition: {
            calories: 380,
            protein: 6,
            carbs: 45,
            fat: 20,
            fiber: 3,
            sugar: 35,
            sodium: 180
        },
        variants: [
            { name: "Regular", price: 199, description: "Single serving" },
            { name: "Double Chocolate", price: 249, description: "Extra chocolate sauce" }
        ],
        isAvailable: true,
        isPopular: true,
        isFeatured: true,
        isNewItem: false,
        stock: 15,
        soldCount: 124,
        viewCount: 890,
        tags: ["dessert", "chocolate", "cake", "warm", "sweet"],
        chef: "Sarah Williams",
        origin: "French"
    },
    {
        id: 5,
        name: "Mango Lassi",
        description: "Refreshing traditional Indian yogurt drink blended with sweet mangoes and a hint of cardamom.",
        shortDescription: "Creamy mango yogurt drink with cardamom",
        price: 149,
        category: "beverages",
        subcategory: "smoothie",
        image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?w=600&h=600&fit=crop"
        ],
        ingredients: ["Fresh mango", "Yogurt", "Milk", "Sugar", "Cardamom", "Ice"],
        allergens: ["dairy"],
        dietaryInfo: ["vegetarian", "high-protein"],
        spiceLevel: "mild",
        preparationTime: 5,
        servingSize: "1 large glass (300ml)",
        nutrition: {
            calories: 160,
            protein: 6,
            carbs: 28,
            fat: 3,
            fiber: 2,
            sugar: 26,
            sodium: 80
        },
        variants: [
            { name: "Regular", price: 149, description: "Standard sweetness" },
            { name: "Sugar-free", price: 149, description: "With natural sweeteners" }
        ],
        isAvailable: true,
        isPopular: false,
        isFeatured: false,
        isNewItem: true,
        stock: 40,
        soldCount: 67,
        viewCount: 420,
        tags: ["beverage", "mango", "yogurt", "indian", "refreshing"],
        chef: "Priya Sharma",
        origin: "India"
    },
    {
        id: 6,
        name: "Grilled Salmon",
        description: "Fresh Atlantic salmon fillet grilled to perfection, served with lemon herb butter and seasonal vegetables.",
        shortDescription: "Grilled salmon with lemon herb butter and vegetables",
        price: 599,
        originalPrice: 649,
        category: "main-course",
        subcategory: "seafood",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&h=600&fit=crop"
        ],
        ingredients: ["Atlantic salmon", "Lemon", "Herbs", "Butter", "Seasonal vegetables", "Olive oil"],
        allergens: ["fish", "dairy"],
        dietaryInfo: ["high-protein", "keto", "low-carb"],
        spiceLevel: "mild",
        preparationTime: 20,
        servingSize: "200g fillet with sides",
        nutrition: {
            calories: 350,
            protein: 40,
            carbs: 8,
            fat: 18,
            fiber: 3,
            sugar: 4,
            sodium: 320
        },
        variants: [
            { name: "Regular", price: 599, description: "200g fillet" },
            { name: "Large", price: 749, description: "300g fillet" }
        ],
        isAvailable: true,
        isPopular: true,
        isFeatured: true,
        isNewItem: false,
        stock: 12,
        soldCount: 98,
        viewCount: 780,
        tags: ["salmon", "seafood", "grilled", "healthy", "protein"],
        chef: "James Anderson",
        origin: "Nordic"
    },
    {
        id: 7,
        name: "Vegetable Spring Rolls",
        description: "Crispy golden spring rolls filled with fresh vegetables and served with sweet and sour dipping sauce.",
        shortDescription: "Crispy vegetable spring rolls with dipping sauce",
        price: 179,
        category: "appetizers",
        subcategory: "fried",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96a?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1563379091339-03246963d96a?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600&h=600&fit=crop"
        ],
        ingredients: ["Spring roll wrapper", "Cabbage", "Carrots", "Bean sprouts", "Mushrooms", "Soy sauce"],
        allergens: ["gluten", "soy"],
        dietaryInfo: ["vegetarian", "vegan"],
        spiceLevel: "mild",
        preparationTime: 15,
        servingSize: "6 pieces",
        nutrition: {
            calories: 220,
            protein: 4,
            carbs: 32,
            fat: 8,
            fiber: 4,
            sugar: 6,
            sodium: 480
        },
        variants: [
            { name: "Regular (6 pcs)", price: 179, description: "6 spring rolls" },
            { name: "Large (10 pcs)", price: 279, description: "10 spring rolls" }
        ],
        isAvailable: true,
        isPopular: false,
        isFeatured: false,
        isNewItem: false,
        stock: 35,
        soldCount: 145,
        viewCount: 520,
        tags: ["appetizer", "vegetarian", "crispy", "asian", "vegan"],
        chef: "Li Wei",
        origin: "Chinese"
    },
    {
        id: 8,
        name: "Mushroom Risotto",
        description: "Creamy Arborio rice cooked with mixed mushrooms, white wine, and finished with parmesan cheese.",
        shortDescription: "Creamy mushroom risotto with parmesan",
        price: 349,
        category: "main-course",
        subcategory: "rice",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&h=600&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&h=600&fit=crop",
            "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&h=600&fit=crop"
        ],
        ingredients: ["Arborio rice", "Mixed mushrooms", "White wine", "Parmesan cheese", "Onions", "Vegetable stock"],
        allergens: ["dairy"],
        dietaryInfo: ["vegetarian"],
        spiceLevel: "mild",
        preparationTime: 30,
        servingSize: "1 generous portion",
        nutrition: {
            calories: 320,
            protein: 12,
            carbs: 48,
            fat: 10,
            fiber: 3,
            sugar: 4,
            sodium: 620
        },
        variants: [
            { name: "Regular", price: 349, description: "Standard portion" },
            { name: "With Truffle Oil", price: 449, description: "Enhanced with truffle oil" }
        ],
        isAvailable: true,
        isPopular: false,
        isFeatured: false,
        isNewItem: true,
        stock: 20,
        soldCount: 76,
        viewCount: 340,
        tags: ["risotto", "mushroom", "italian", "vegetarian", "creamy"],
        chef: "Giuseppe Bianchi",
        origin: "Italian"
    }
];

const sampleCoupons = [
    {
        code: "WELCOME10",
        discountType: "percentage",
        discountValue: 10,
        minOrderAmount: 200,
        maxDiscountAmount: 100,
        description: "Welcome offer - 10% off on orders above ₹200",
        isActive: true,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        usageLimit: 1000,
        usedCount: 0
    },
    {
        code: "SAVE50",
        discountType: "fixed",
        discountValue: 50,
        minOrderAmount: 300,
        maxDiscountAmount: 50,
        description: "Flat ₹50 off on orders above ₹300",
        isActive: true,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // 15 days
        usageLimit: 500,
        usedCount: 0
    },
    {
        code: "FIRSTORDER",
        discountType: "percentage",
        discountValue: 20,
        minOrderAmount: 150,
        maxDiscountAmount: 150,
        description: "First order special - 20% off",
        isActive: true,
        validFrom: new Date(),
        validUntil: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days
        usageLimit: 100,
        usedCount: 0
    }
];

module.exports = {
    sampleProducts,
    sampleCoupons
};