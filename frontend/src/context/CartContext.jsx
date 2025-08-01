import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TO_CART':
            const existingItem = state.items.find(item => item._id === action.payload._id);
            if (existingItem) {
                return {
                    ...state,
                    items: state.items.map(item =>
                        item._id === action.payload._id
                            ? { ...item, quantity: item.quantity + action.payload.quantity }
                            : item
                    )
                };
            }
            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }]
            };

        case 'REMOVE_FROM_CART':
            return {
                ...state,
                items: state.items.filter(item => item._id !== action.payload)
            };

        case 'UPDATE_QUANTITY':
            return {
                ...state,
                items: state.items.map(item =>
                    item._id === action.payload.id
                        ? { ...item, quantity: action.payload.quantity }
                        : item
                ).filter(item => item.quantity > 0)
            };

        case 'CLEAR_CART':
            return {
                ...state,
                items: []
            };

        case 'APPLY_COUPON':
            return {
                ...state,
                coupon: action.payload,
                discount: action.payload.discount
            };

        case 'REMOVE_COUPON':
            return {
                ...state,
                coupon: null,
                discount: 0
            };

        case 'SET_DELIVERY_INFO':
            return {
                ...state,
                deliveryInfo: action.payload
            };

        case 'LOAD_CART':
            return {
                ...state,
                ...action.payload
            };

        default:
            return state;
    }
};

const initialState = {
    items: [],
    coupon: null,
    discount: 0,
    deliveryInfo: {
        type: 'pickup', // 'pickup' or 'delivery'
        address: '',
        phone: '',
        notes: ''
    }
};



export const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem('restaurantCart');
        if (savedCart) {
            try {
                const cartData = JSON.parse(savedCart);
                dispatch({ type: 'LOAD_CART', payload: cartData });
            } catch (error) {
                console.error('Error loading cart from localStorage:', error);
            }
        }
    }, []);

    // Save cart to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('restaurantCart', JSON.stringify(state));
    }, [state]);

    const addToCart = (product, quantity = 1) => {
        dispatch({
            type: 'ADD_TO_CART',
            payload: { ...product, quantity }
        });
    };

    const removeFromCart = (productId) => {
        dispatch({
            type: 'REMOVE_FROM_CART',
            payload: productId
        });
    };

    const updateQuantity = (productId, quantity) => {
        dispatch({
            type: 'UPDATE_QUANTITY',
            payload: { id: productId, quantity }
        });
    };

    const isInCart = (productId) => {
        return state.items.some(item => item._id === productId);
    };

    const getCartItemQuantity = (productId) => {
        const item = state.items.find(item => item._id === productId);
        return item ? item.quantity : 0;
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    const applyCoupon = (coupon) => {
        dispatch({
            type: 'APPLY_COUPON',
            payload: coupon
        });
    };

    const removeCoupon = () => {
        dispatch({ type: 'REMOVE_COUPON' });
    };

    const setDeliveryInfo = (info) => {
        dispatch({
            type: 'SET_DELIVERY_INFO',
            payload: info
        });
    };

    // Calculate totals
    const subtotal = state.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    const discountAmount = (subtotal * state.discount) / 100;
    const deliveryFee = state.deliveryInfo.type === 'delivery' ? 5.99 : 0;
    const tax = (subtotal - discountAmount) * 0.08; // 8% tax
    const total = subtotal - discountAmount + deliveryFee + tax;
    const itemCount = state.items.reduce((count, item) => count + item.quantity, 0);

    const value = {
        ...state,
        addToCart,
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
        isInCart,
        getCartItemQuantity
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export default CartContext;