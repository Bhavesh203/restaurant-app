import { useState, useEffect } from 'react';

const AboutUs = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeTab, setActiveTab] = useState('story');

    useEffect(() => {
        setIsVisible(true);
        window.scrollTo(0, 0);
    }, []);

    const teamMembers = [
        {
            name: "Chef Marco Rodriguez",
            role: "Executive Chef",
            image: "👨‍🍳",
            description: "With 15 years of culinary excellence, Chef Marco brings authentic flavors from around the world to your table.",
            specialty: "Italian & Mediterranean Cuisine"
        },
        {
            name: "Sarah Johnson",
            role: "Restaurant Manager",
            image: "👩‍💼",
            description: "Sarah ensures every guest receives exceptional service and an unforgettable dining experience.",
            specialty: "Customer Experience"
        },
        {
            name: "David Chen",
            role: "Sous Chef",
            image: "👨‍🍳",
            description: "David's innovative approach to traditional recipes creates unique and memorable dishes.",
            specialty: "Asian Fusion"
        },
        {
            name: "Emma Williams",
            role: "Pastry Chef",
            image: "👩‍🍳",
            description: "Emma crafts exquisite desserts that are both visually stunning and deliciously satisfying.",
            specialty: "Desserts & Pastries"
        }
    ];

    const achievements = [
        { icon: "🏆", title: "Best Restaurant 2023", description: "City's Choice Award" },
        { icon: "⭐", title: "5-Star Rating", description: "Customer Reviews" },
        { icon: "🍽️", title: "50,000+", description: "Happy Customers" },
        { icon: "👨‍🍳", title: "Award-Winning", description: "Chef Team" }
    ];

    const values = [
        {
            icon: "🌱",
            title: "Fresh Ingredients",
            description: "We source only the finest, locally-grown ingredients to ensure every dish is fresh and flavorful."
        },
        {
            icon: "❤️",
            title: "Passion for Food",
            description: "Our love for culinary arts drives us to create exceptional dining experiences for every guest."
        },
        {
            icon: "🤝",
            title: "Community Focus",
            description: "We're proud to be part of this community and support local farmers and suppliers."
        },
        {
            icon: "✨",
            title: "Excellence",
            description: "We strive for perfection in every dish, every service, and every moment of your visit."
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white py-20 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 text-6xl animate-pulse">🍽️</div>
                    <div className="absolute top-20 right-20 text-4xl animate-bounce" style={{animationDelay: '1s'}}>🍕</div>
                    <div className="absolute bottom-20 left-20 text-5xl animate-pulse" style={{animationDelay: '2s'}}>🍔</div>
                    <div className="absolute bottom-10 right-10 text-3xl animate-bounce" style={{animationDelay: '0.5s'}}>🥗</div>
                </div>

                <div className={`container mx-auto px-4 text-center relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
                        About <span className="text-yellow-300">Delicious</span>
                    </h1>
                    <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto leading-relaxed">
                        Where culinary passion meets exceptional service to create unforgettable dining experiences
                    </p>
                    <div className="mt-8 flex justify-center">
                        <div className="w-32 h-1 bg-gradient-to-r from-yellow-300 to-white rounded-full"></div>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="container mx-auto px-4 py-8">
                <div className="flex justify-center mb-12">
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-lg border border-white/50">
                        {[
                            { id: 'story', label: 'Our Story', icon: '📖' },
                            { id: 'team', label: 'Our Team', icon: '👥' },
                            { id: 'values', label: 'Our Values', icon: '💎' }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                                    activeTab === tab.id
                                        ? 'bg-gradient-to-r from-amber-500 to-red-500 text-white shadow-lg transform scale-105'
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                <span className="text-xl">{tab.icon}</span>
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Our Story Tab */}
                {activeTab === 'story' && (
                    <div className="space-y-12 animate-fadeIn">
                        {/* Story Section */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                                <h2 className="text-4xl font-bold text-gray-800 mb-6 flex items-center">
                                    <span className="text-5xl mr-4">🏛️</span>
                                    Our Journey
                                </h2>
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    Founded in 2010, Delicious began as a small family restaurant with a big dream: to bring authentic, 
                                    high-quality cuisine to our community. What started as a humble 20-seat establishment has grown into 
                                    the city's most beloved dining destination.
                                </p>
                                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                    Our founder, Maria Rodriguez, immigrated from Italy with nothing but traditional family recipes and 
                                    an unwavering passion for food. Today, we continue to honor those traditions while embracing 
                                    innovation and creativity in every dish we serve.
                                </p>
                                <div className="flex items-center space-x-4">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-amber-600">13+</div>
                                        <div className="text-sm text-gray-600">Years of Excellence</div>
                                    </div>
                                    <div className="w-px h-12 bg-gray-300"></div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-amber-600">50K+</div>
                                        <div className="text-sm text-gray-600">Happy Customers</div>
                                    </div>
                                    <div className="w-px h-12 bg-gray-300"></div>
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-amber-600">100+</div>
                                        <div className="text-sm text-gray-600">Signature Dishes</div>
                                    </div>
                                </div>
                            </div>

                            <div className="relative">
                                <div className="bg-gradient-to-br from-amber-400 to-red-500 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                    <div className="bg-white rounded-2xl p-6 text-center">
                                        <div className="text-8xl mb-4">🍽️</div>
                                        <h3 className="text-2xl font-bold text-gray-800 mb-2">Fine Dining Experience</h3>
                                        <p className="text-gray-600">Where every meal is a celebration</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Achievements */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                            <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Achievements</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                {achievements.map((achievement, index) => (
                                    <div key={index} className="text-center p-6 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl hover:shadow-lg transition-all transform hover:scale-105">
                                        <div className="text-5xl mb-4">{achievement.icon}</div>
                                        <h4 className="text-xl font-bold text-gray-800 mb-2">{achievement.title}</h4>
                                        <p className="text-gray-600">{achievement.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Our Team Tab */}
                {activeTab === 'team' && (
                    <div className="animate-fadeIn">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Culinary Team</h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                Our passionate team of culinary experts brings years of experience and creativity to every dish
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {teamMembers.map((member, index) => (
                                <div key={index} className="group bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
                                    <div className="text-center">
                                        <div className="text-8xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                            {member.image}
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                                        <div className="bg-gradient-to-r from-amber-500 to-red-500 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
                                            {member.role}
                                        </div>
                                        <p className="text-gray-600 text-sm leading-relaxed mb-4">{member.description}</p>
                                        <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-xl p-3">
                                            <p className="text-amber-700 font-semibold text-sm">{member.specialty}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Our Values Tab */}
                {activeTab === 'values' && (
                    <div className="animate-fadeIn">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-gray-800 mb-4">What We Stand For</h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                Our core values guide everything we do, from sourcing ingredients to serving our guests
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                            {values.map((value, index) => (
                                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-300 group">
                                    <div className="flex items-start space-x-6">
                                        <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                                            {value.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-800 mb-3">{value.title}</h3>
                                            <p className="text-gray-600 leading-relaxed">{value.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Mission Statement */}
                        <div className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 rounded-3xl p-12 text-white text-center shadow-2xl">
                            <div className="text-6xl mb-6">🎯</div>
                            <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
                            <p className="text-xl leading-relaxed max-w-4xl mx-auto">
                                "To create extraordinary culinary experiences that bring people together, celebrate life's special moments, 
                                and nourish both body and soul through the artistry of exceptional food and genuine hospitality."
                            </p>
                            <div className="mt-8">
                                <div className="w-32 h-1 bg-white/50 mx-auto rounded-full"></div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Contact CTA Section */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h3 className="text-3xl font-bold mb-4">Ready to Experience Delicious?</h3>
                    <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                        Join us for an unforgettable dining experience where every meal is crafted with passion and served with love.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-gradient-to-r from-amber-500 to-red-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-xl">
                            📞 Make a Reservation
                        </button>
                        <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-gray-800 transition-all transform hover:scale-105">
                            📍 Visit Us Today
                        </button>
                    </div>
                </div>
            </div>

            {/* Custom CSS for animations */}
            <style jsx>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.6s ease-out;
                }
            `}</style>
        </div>
    );
};

export default AboutUs;