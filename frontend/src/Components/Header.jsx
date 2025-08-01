
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaUtensils, FaShoppingCart, FaCalendarAlt, FaPhone, FaClipboardList } from "react-icons/fa";
import { MdRestaurant } from "react-icons/md";
import { useCart } from "../context/CartContext";

// Header Component
const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
                        <div className="bg-gradient-to-r from-amber-500 to-red-500 text-white p-2 rounded-lg">
                            <FaUtensils className="text-2xl" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-800">Delicious</h1>
                            <p className="text-sm text-gray-600">Fine Dining</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        <Link
                            to="/"
                            className={`font-medium transition-colors ${
                                isActive('/') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                            }`}
                        >
                            Home
                        </Link>
                        <Link
                            to="/menu"
                            className={`font-medium transition-colors ${
                                isActive('/menu') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                            }`}
                        >
                            Menu
                        </Link>
                        <Link
                            to="/about"
                            className={`font-medium transition-colors ${
                                isActive('/about') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                            }`}
                        >
                            About
                        </Link>
                        <Link
                            to="/reservation"
                            className={`font-medium transition-colors ${
                                isActive('/reservation') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                            }`}
                        >
                            Reservations
                        </Link>
                        <Link
                            to="/contact"
                            className={`font-medium transition-colors ${
                                isActive('/contact') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                            }`}
                        >
                            Contact
                        </Link>
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center space-x-4">
                        <Link
                            to="/orders"
                            className={`text-gray-700 hover:text-amber-600 transition-colors ${
                                isActive('/orders') ? 'text-amber-600' : ''
                            }`}
                            title="My Orders"
                        >
                            <FaClipboardList className="w-6 h-6" />
                        </Link>
                        <Link
                            to="/cart"
                            className={`relative text-gray-700 hover:text-amber-600 transition-colors ${
                                isActive('/cart') ? 'text-amber-600' : ''
                            }`}
                            title="Shopping Cart"
                        >
                            <FaShoppingCart className="w-6 h-6" />
                            {useCart().totalItems > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                                    {useCart().totalItems}
                                </span>
                            )}
                        </Link>
                        <Link
                            to="/reservation"
                            className="bg-gradient-to-r from-amber-500 to-red-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-amber-600 hover:to-red-600 transition-all flex items-center space-x-2"
                        >
                            <FaCalendarAlt className="w-4 h-4" />
                            <span>Book Table</span>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={toggleMenu}
                        className="md:hidden text-gray-700 hover:text-amber-600 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden pb-4 border-t border-gray-200">
                        <nav className="flex flex-col space-y-4 pt-4">
                            <Link
                                to="/"
                                className={`font-medium transition-colors ${
                                    isActive('/') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                                }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Home
                            </Link>
                            <Link
                                to="/menu"
                                className={`font-medium transition-colors ${
                                    isActive('/menu') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                                }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Menu
                            </Link>
                            <Link
                                to="/about"
                                className={`font-medium transition-colors ${
                                    isActive('/about') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                                }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                About
                            </Link>
                            <Link
                                to="/reservation"
                                className={`font-medium transition-colors ${
                                    isActive('/reservation') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                                }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Reservations
                            </Link>
                            <Link
                                to="/contact"
                                className={`font-medium transition-colors ${
                                    isActive('/contact') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                                }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Contact
                            </Link>
                            <Link
                                to="/cart"
                                className={`font-medium transition-colors flex items-center space-x-2 ${
                                    isActive('/cart') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                                }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <FaShoppingCart className="w-4 h-4" />
                                <span>Cart</span>
                                {useCart().totalItems > 0 && (
                                    <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                                        {useCart().totalItems}
                                    </span>
                                )}
                            </Link>
                            <Link
                                to="/orders"
                                className={`font-medium transition-colors flex items-center space-x-2 ${
                                    isActive('/orders') ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
                                }`}
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <FaClipboardList className="w-4 h-4" />
                                <span>My Orders</span>
                            </Link>
                            <Link
                                to="/reservation"
                                className="bg-gradient-to-r from-amber-500 to-red-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-amber-600 hover:to-red-600 transition-all w-full flex items-center justify-center space-x-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <FaCalendarAlt className="w-4 h-4" />
                                <span>Book Table</span>
                            </Link>
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;