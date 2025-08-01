import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const PageNotFound = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [floatingItems, setFloatingItems] = useState([]);

    useEffect(() => {
        setIsVisible(true);
        // Create floating food items
        const items = ['🍕', '🍔', '🍝', '🥗', '🍰', '🍣', '🌮', '🍜', '🥘', '🍖'];
        const floating = items.map((item, index) => ({
            emoji: item,
            id: index,
            left: Math.random() * 100,
            animationDelay: Math.random() * 5,
            duration: 3 + Math.random() * 4
        }));
        setFloatingItems(floating);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 relative overflow-hidden">
            {/* Floating Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {floatingItems.map((item) => (
                    <div
                        key={item.id}
                        className="absolute text-2xl opacity-20 animate-pulse"
                        style={{
                            left: `${item.left}%`,
                            animationDelay: `${item.animationDelay}s`,
                            animationDuration: `${item.duration}s`,
                            top: `${Math.random() * 100}%`
                        }}
                    >
                        {item.emoji}
                    </div>
                ))}
            </div>

            {/* Decorative Circles */}
            <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-amber-200 to-orange-200 rounded-full opacity-30 animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-r from-red-200 to-pink-200 rounded-full opacity-20 animate-bounce" style={{animationDuration: '3s'}}></div>
            <div className="absolute top-1/2 left-1/4 w-20 h-20 bg-gradient-to-r from-yellow-200 to-amber-200 rounded-full opacity-25 animate-ping" style={{animationDuration: '2s'}}></div>

            <div className={`min-h-screen flex items-center justify-center px-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    {/* Main 404 Content with Glass Effect */}
                    <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl border border-white/30 mb-8">
                        {/* Animated Chef Hat */}
                        <div className="relative mb-8">
                            <div className="text-8xl md:text-9xl animate-bounce mb-4" style={{animationDuration: '2s'}}>
                                👨‍🍳
                            </div>
                            <div className="absolute -top-2 -right-2 text-3xl animate-spin" style={{animationDuration: '3s'}}>
                                ✨
                            </div>
                        </div>
                        
                        {/* 404 Text with Enhanced Styling */}
                        <div className="relative mb-6">
                            <h1 className="text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-red-500 mb-4 animate-pulse">
                                404
                            </h1>
                            <div className="absolute inset-0 text-8xl md:text-9xl font-black text-amber-200 opacity-20 blur-sm">
                                404
                            </div>
                        </div>
                        
                        {/* Main Message with Typewriter Effect */}
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4 leading-tight">
                            <span className="bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">
                                Oops! This dish is not on our menu
                            </span>
                        </h2>
                        
                        {/* Subtitle with Animation */}
                        <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
                            It looks like the page you're looking for has been moved to another table or doesn't exist in our restaurant. 
                            <span className="block mt-2 text-amber-600 font-semibold">Let our chef guide you back to deliciousness!</span>
                        </p>

                        {/* Enhanced Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
                            <Link 
                                to="/" 
                                className="group bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:from-amber-600 hover:via-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-110 hover:rotate-1 shadow-2xl hover:shadow-amber-500/50 relative overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    🏠 Back to Menu
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </Link>
                            
                            <button 
                                onClick={() => window.history.back()} 
                                className="group border-3 border-amber-500 text-amber-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:-rotate-1 shadow-xl hover:shadow-amber-500/30 relative overflow-hidden"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    ← Go Back
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Animated Food Carousel */}
                    <div className="flex justify-center items-center space-x-4 md:space-x-8 mb-8 bg-white/10 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                        {['🍕', '🍔', '🍝', '🥗', '🍰', '🍣', '🌮'].map((emoji, index) => (
                            <span 
                                key={index}
                                className="text-4xl md:text-5xl hover:scale-125 transition-transform duration-300 cursor-pointer animate-bounce hover:animate-spin" 
                                style={{
                                    animationDelay: `${index * 0.2}s`,
                                    animationDuration: '2s'
                                }}
                            >
                                {emoji}
                            </span>
                        ))}
                    </div>

                    {/* Enhanced Help Section */}
                    <div className="bg-gradient-to-r from-white/30 to-white/20 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/40 mb-8">
                        <div className="flex items-center justify-center mb-4">
                            <span className="text-4xl animate-pulse">🔍</span>
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                            Can't find what you're looking for?
                        </h3>
                        <p className="text-gray-700 mb-6 text-lg">
                            Our master chef recommends exploring our signature dishes or getting in touch with our friendly staff.
                        </p>
                        
                        {/* Interactive Tags */}
                        <div className="flex flex-wrap justify-center gap-4">
                            {[
                                { icon: '🍽️', text: 'View Menu', color: 'from-amber-400 to-orange-400' },
                                { icon: '📞', text: 'Contact Us', color: 'from-red-400 to-pink-400' },
                                { icon: '📍', text: 'Find Location', color: 'from-green-400 to-emerald-400' },
                                { icon: '⭐', text: 'Top Rated', color: 'from-purple-400 to-indigo-400' }
                            ].map((tag, index) => (
                                <span 
                                    key={index}
                                    className={`bg-gradient-to-r ${tag.color} text-white px-6 py-3 rounded-full font-semibold text-sm md:text-base shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer hover:rotate-3`}
                                >
                                    {tag.icon} {tag.text}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Elegant Quote Section */}
                    <div className="relative">
                        <div className="text-6xl text-amber-300 opacity-50 absolute -top-4 -left-4">"</div>
                        <blockquote className="text-xl md:text-2xl text-gray-600 italic font-light bg-white/10 backdrop-blur-sm rounded-xl p-6 border-l-4 border-amber-500">
                            Good food is the foundation of genuine happiness
                            <footer className="text-amber-600 font-semibold mt-2 not-italic">
                                — Auguste Escoffier
                            </footer>
                        </blockquote>
                        <div className="text-6xl text-amber-300 opacity-50 absolute -bottom-4 -right-4 rotate-180">"</div>
                    </div>
                </div>
            </div>

            {/* Custom CSS for additional animations */}
            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(5deg); }
                }
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};

export default PageNotFound;