import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import {
    FaUtensils,
    FaUserTie,
    // FaPartyHorn,
    FaWineGlass,
    FaUsers,
    FaSeedling,
    FaBolt,
    FaStar,
    FaHeart,
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
    FaClock,
    FaGift,
    FaCalendarAlt,
    FaAward,
    FaNewspaper,
    FaHandshake,
    FaBriefcase,
    FaQuoteLeft,
    FaQuoteRight
} from 'react-icons/fa';
import {
    MdRestaurant,
    MdAccessTime,
    MdLocalOffer,
    MdEvent,
    MdEmail,
    MdPhone,
    MdLocationOn
} from 'react-icons/md';
import { IoRestaurant, IoTime } from 'react-icons/io5';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Home = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
    const [featuredDishes, setFeaturedDishes] = useState([]);

    useEffect(() => {
        setIsVisible(true);
        
        // Mock featured dishes data
        setFeaturedDishes([
            {
                id: 1,
                name: "Grilled Salmon",
                price: 24.99,
                image: "🍣",
                description: "Fresh Atlantic salmon with herbs",
                rating: 4.9
            },
            {
                id: 2,
                name: "Beef Wellington",
                price: 32.99,
                image: "🥩",
                description: "Classic beef wrapped in pastry",
                rating: 4.8
            },
            {
                id: 3,
                name: "Truffle Pasta",
                price: 28.99,
                image: "🍝",
                description: "Handmade pasta with truffle sauce",
                rating: 4.9
            }
        ]);

        // Auto-rotate testimonials
        const testimonialInterval = setInterval(() => {
            setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
        }, 5000);

        return () => {
            clearInterval(testimonialInterval);
        };
    }, []);

    const bannerSlides = [
        {
            id: 1,
            title: "Welcome to Delicious",
            subtitle: "Fine Dining Experience",
            description: "Where culinary artistry meets exceptional service",
            icon: <FaUtensils />,
            bgGradient: "from-amber-600 via-orange-600 to-red-600",
            showButtons: true
        },
        {
            id: 2,
            title: "Chef's Special Menu",
            subtitle: "Seasonal Delights",
            description: "Discover our latest seasonal creations crafted with passion",
            icon: <FaUserTie />,
            bgGradient: "from-green-600 via-teal-600 to-blue-600",
            showButtons: false
        },
        {
            id: 3,
            title: "Private Events",
            subtitle: "Celebrate in Style",
            description: "Perfect venue for your special occasions and celebrations",
            // icon: <FaPartyHorn />,
            bgGradient: "from-purple-600 via-pink-600 to-red-600",
            showButtons: false
        },
        {
            id: 4,
            title: "Wine & Dine",
            subtitle: "Premium Selection",
            description: "Curated wines to complement your perfect meal",
            icon: <FaWineGlass />,
            bgGradient: "from-red-700 via-red-600 to-orange-600",
            showButtons: false
        }
    ];

    const testimonials = [
        {
            name: "Sarah Johnson",
            text: "The most amazing dining experience! Every dish was perfectly crafted and the service was exceptional.",
            rating: 5,
            avatar: "👩‍🦰"
        },
        {
            name: "Michael Chen",
            text: "Delicious has become our go-to restaurant for special occasions. The atmosphere and food are unmatched.",
            rating: 5,
            avatar: "👨‍💼"
        },
        {
            name: "Emma Davis",
            text: "From appetizers to desserts, everything exceeded our expectations. Highly recommended!",
            rating: 5,
            avatar: "👩‍🎨"
        }
    ];

    const features = [
        {
            icon: <FaUserTie className="text-6xl" />,
            title: "Expert Chefs",
            description: "Our world-class chefs bring years of culinary expertise to every dish"
        },
        {
            icon: <FaSeedling className="text-6xl" />,
            title: "Fresh Ingredients",
            description: "We source only the finest, locally-grown ingredients for maximum flavor"
        },
        {
            icon: <FaUtensils className="text-6xl" />,
            title: "Fine Dining",
            description: "Experience elegant dining in our beautifully designed restaurant"
        },
        {
            icon: <FaBolt className="text-6xl" />,
            title: "Fast Service",
            description: "Enjoy prompt, professional service without compromising quality"
        }
    ];

    const stats = [
        { number: "10K+", label: "Happy Customers" },
        { number: "500+", label: "Dishes Served Daily" },
        { number: "15+", label: "Expert Chefs" },
        { number: "4.9", label: "Average Rating" }
    ];

    const specialOffers = [
        {
            title: "Happy Hour",
            time: "4PM - 6PM",
            discount: "25% OFF",
            description: "All appetizers and drinks",
            icon: <FaWineGlass className="text-6xl" />
        },
        {
            title: "Weekend Brunch",
            time: "Sat & Sun 10AM - 2PM",
            discount: "Special Menu",
            description: "Exclusive brunch selections",
            icon: <MdRestaurant className="text-6xl" />
        },
        {
            title: "Date Night",
            time: "Every Friday",
            discount: "Free Dessert",
            description: "For couples dining together",
            icon: <FaHeart className="text-6xl" />
        }
    ];

    const menuCategories = [
        { name: "Appetizers", icon: <MdRestaurant className="text-5xl" />, count: "12 dishes" },
        { name: "Main Course", icon: <FaUtensils className="text-5xl" />, count: "18 dishes" },
        { name: "Seafood", icon: <IoRestaurant className="text-5xl" />, count: "8 dishes" },
        { name: "Vegetarian", icon: <FaSeedling className="text-5xl" />, count: "10 dishes" },
        { name: "Desserts", icon: <FaGift className="text-5xl" />, count: "6 dishes" },
        { name: "Beverages", icon: <FaWineGlass className="text-5xl" />, count: "15 options" }
    ];

    const events = [
        {
            title: "Wine Tasting Evening",
            date: "Every Thursday",
            time: "7:00 PM",
            price: "$45 per person",
            description: "Explore premium wines with expert sommelier guidance"
        },
        {
            title: "Chef's Table Experience",
            date: "Weekends",
            time: "6:00 PM",
            price: "$85 per person",
            description: "Interactive dining with our head chef"
        },
        {
            title: "Live Jazz Night",
            date: "Every Saturday",
            time: "8:00 PM",
            price: "No cover charge",
            description: "Enjoy dinner with live jazz performances"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
            {/* Banner Slider Section with Swiper */}
            <section className="relative h-screen overflow-hidden">
                <Swiper
                    modules={[Navigation, Pagination, Autoplay, EffectFade]}
                    spaceBetween={0}
                    slidesPerView={1}
                    navigation={{
                        nextEl: '.swiper-button-next-custom',
                        prevEl: '.swiper-button-prev-custom',
                    }}
                    pagination={{
                        el: '.swiper-pagination-custom',
                        clickable: true,
                        bulletClass: 'swiper-pagination-bullet-custom',
                        bulletActiveClass: 'swiper-pagination-bullet-active-custom',
                    }}
                    autoplay={{
                        delay: 4000,
                        disableOnInteraction: false,
                    }}
                    effect="fade"
                    fadeEffect={{
                        crossFade: true
                    }}
                    loop={true}
                    className="h-full"
                >
                    {bannerSlides.map((slide, index) => (
                        <SwiperSlide key={slide.id}>
                            <div className={`h-full bg-gradient-to-r ${slide.bgGradient} flex items-center justify-center relative overflow-hidden`}>
                                {/* Background Pattern */}
                                <div className="absolute inset-0 opacity-10">
                                    <div className="absolute top-20 left-20 text-8xl animate-pulse">
                                        <FaUtensils />
                                    </div>
                                    <div className="absolute top-40 right-32 text-6xl animate-bounce" style={{animationDelay: '1s'}}>
                                        <MdRestaurant />
                                    </div>
                                    <div className="absolute bottom-40 left-32 text-7xl animate-pulse" style={{animationDelay: '2s'}}>
                                        <IoRestaurant />
                                    </div>
                                    <div className="absolute bottom-20 right-20 text-5xl animate-bounce" style={{animationDelay: '0.5s'}}>
                                        <FaSeedling />
                                    </div>
                                </div>

                                <div className="container mx-auto px-4 text-center text-white relative z-10">
                                    <div className="text-9xl mb-8 animate-bounce" style={{animationDuration: '2s'}}>
                                        {slide.icon}
                                    </div>
                                    <h1 className="text-6xl md:text-8xl font-black mb-6 drop-shadow-lg">
                                        {slide.title}
                                    </h1>
                                    <p className="text-2xl md:text-3xl mb-4 font-light opacity-90">
                                        {slide.subtitle}
                                    </p>
                                    <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed opacity-80">
                                        {slide.description}
                                    </p>
                                    
                                    {slide.showButtons && (
                                        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                                            <Link
                                                to="/menu"
                                                className="group bg-white/20 backdrop-blur-sm text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/30 transition-all duration-300 transform hover:scale-110 shadow-2xl border border-white/30"
                                            >
                                                <span className="flex items-center gap-3">
                                                    <FaUtensils /> View Our Menu
                                                </span>
                                            </Link>
                                            <Link
                                                to="/reservation"
                                                className="group border-2 border-white/50 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
                                            >
                                                <span className="flex items-center gap-3">
                                                    <FaPhone /> Make Reservation
                                                </span>
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Custom Navigation Buttons */}
                <div className="swiper-button-prev-custom absolute left-8 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-4 rounded-full hover:bg-white/30 transition-all z-20 cursor-pointer text-2xl font-bold">
                    <FaChevronLeft />
                </div>
                <div className="swiper-button-next-custom absolute right-8 top-1/2 transform -translate-y-1/2 bg-white/20 backdrop-blur-sm text-white p-4 rounded-full hover:bg-white/30 transition-all z-20 cursor-pointer text-2xl font-bold">
                    <FaChevronRight />
                </div>

                {/* Custom Pagination */}
                <div className="swiper-pagination-custom absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20"></div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white/80 backdrop-blur-sm">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">
                                    {stat.number}
                                </div>
                                <div className="text-gray-600 font-medium text-lg">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                            Why Choose <span className="bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">Delicious?</span>
                        </h2>
                        <div className="w-32 h-1 bg-gradient-to-r from-amber-500 to-red-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            We're committed to providing an exceptional dining experience through quality, service, and innovation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="group bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-center">
                                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-4">{feature.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Menu Categories Section */}
            <section className="py-20 bg-white/50 backdrop-blur-sm">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                            Explore Our <span className="bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">Menu</span>
                        </h2>
                        <div className="w-32 h-1 bg-gradient-to-r from-amber-500 to-red-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            From appetizers to desserts, discover our carefully curated selection of dishes.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {menuCategories.map((category, index) => (
                            <Link
                                key={index}
                                to="/menu"
                                className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-center"
                            >
                                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                    {category.icon}
                                </div>
                                <h3 className="text-lg font-bold text-gray-800 mb-2">{category.name}</h3>
                                <p className="text-sm text-gray-600">{category.count}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Dishes Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                            Featured <span className="bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">Dishes</span>
                        </h2>
                        <div className="w-32 h-1 bg-gradient-to-r from-amber-500 to-red-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Discover our chef's signature creations, crafted with passion and the finest ingredients.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {featuredDishes.map((dish, index) => (
                            <div key={dish.id} className="group bg-white/80 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
                                <div className="relative p-8 text-center bg-gradient-to-br from-amber-100 to-orange-100">
                                    <div className="text-8xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                        {dish.image}
                                    </div>
                                    <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                                        ⭐ {dish.rating}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-2">{dish.name}</h3>
                                    <p className="text-gray-600 mb-4">{dish.description}</p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">
                                            ${dish.price}
                                        </span>
                                        <button className="bg-gradient-to-r from-amber-500 to-red-500 text-white px-6 py-2 rounded-xl font-semibold hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105">
                                            Order Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center">
                        <Link
                            to="/menu"
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 to-red-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-xl"
                        >
                            🍽️ View Full Menu
                        </Link>
                    </div>
                </div>
            </section>

            {/* Special Offers Section */}
            <section className="py-20 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 text-6xl animate-pulse">🎉</div>
                    <div className="absolute top-20 right-20 text-4xl animate-bounce">💰</div>
                    <div className="absolute bottom-20 left-20 text-5xl animate-pulse">🍸</div>
                    <div className="absolute bottom-10 right-10 text-3xl animate-bounce">⏰</div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            Special <span className="text-yellow-300">Offers</span>
                        </h2>
                        <div className="w-32 h-1 bg-yellow-300 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl opacity-90 max-w-3xl mx-auto">
                            Don't miss out on our exclusive deals and special dining experiences.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {specialOffers.map((offer, index) => (
                            <div key={index} className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 border border-white/30 hover:bg-white/30 transition-all duration-300 transform hover:scale-105 text-center">
                                <div className="text-6xl mb-6">{offer.icon}</div>
                                <h3 className="text-2xl font-bold mb-2">{offer.title}</h3>
                                <div className="text-yellow-300 font-bold text-xl mb-2">{offer.discount}</div>
                                <p className="text-lg opacity-90 mb-2">{offer.time}</p>
                                <p className="opacity-80">{offer.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Events Section */}
            <section className="py-20 bg-white/50 backdrop-blur-sm">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                            Upcoming <span className="bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">Events</span>
                        </h2>
                        <div className="w-32 h-1 bg-gradient-to-r from-amber-500 to-red-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Join us for special events and unique dining experiences throughout the week.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {events.map((event, index) => (
                            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                                <h3 className="text-2xl font-bold text-gray-800 mb-4">{event.title}</h3>
                                <div className="space-y-2 mb-6">
                                    <div className="flex items-center gap-2">
                                        <span className="text-amber-600">📅</span>
                                        <span className="text-gray-700">{event.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-amber-600">⏰</span>
                                        <span className="text-gray-700">{event.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-amber-600">💰</span>
                                        <span className="text-gray-700 font-semibold">{event.price}</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 mb-6">{event.description}</p>
                                <button className="w-full bg-gradient-to-r from-amber-500 to-red-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105">
                                    Book Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-20 bg-gradient-to-r from-gray-800 to-gray-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 text-6xl animate-pulse">⭐</div>
                    <div className="absolute top-20 right-20 text-4xl animate-bounce">💬</div>
                    <div className="absolute bottom-20 left-20 text-5xl animate-pulse">❤️</div>
                    <div className="absolute bottom-10 right-10 text-3xl animate-bounce">👥</div>
                </div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        What Our <span className="text-amber-400">Customers</span> Say
                    </h2>
                    <div className="w-32 h-1 bg-amber-400 mx-auto rounded-full mb-16"></div>

                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-12 border border-white/20">
                            <div className="text-8xl mb-6">{testimonials[currentTestimonial].avatar}</div>
                            <div className="flex justify-center mb-6">
                                {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                                    <span key={i} className="text-3xl text-amber-400">⭐</span>
                                ))}
                            </div>
                            <blockquote className="text-2xl md:text-3xl font-light italic mb-8 leading-relaxed">
                                "{testimonials[currentTestimonial].text}"
                            </blockquote>
                            <cite className="text-xl font-semibold text-amber-400">
                                — {testimonials[currentTestimonial].name}
                            </cite>
                        </div>

                        {/* Testimonial Indicators */}
                        <div className="flex justify-center mt-8 space-x-3">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentTestimonial(index)}
                                    className={`w-3 h-3 rounded-full transition-all ${
                                        index === currentTestimonial ? 'bg-amber-400 scale-125' : 'bg-white/50 hover:bg-white/70'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                            Restaurant <span className="bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">Gallery</span>
                        </h2>
                        <div className="w-32 h-1 bg-gradient-to-r from-amber-500 to-red-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Take a visual journey through our elegant dining spaces and exquisite culinary creations.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { image: "🏛️", title: "Elegant Interior", description: "Sophisticated dining atmosphere" },
                            { image: "🍽️", title: "Fine Dining Setup", description: "Perfect table arrangements" },
                            { image: "👨‍🍳", title: "Open Kitchen", description: "Watch our chefs in action" },
                            { image: "🍷", title: "Wine Collection", description: "Premium wine selection" },
                            { image: "🌅", title: "Terrace Dining", description: "Outdoor dining experience" },
                            { image: "🎭", title: "Private Events", description: "Special occasion venues" },
                            { image: "🕯️", title: "Romantic Setting", description: "Intimate dining spaces" },
                            { image: "🎵", title: "Live Entertainment", description: "Musical performances" }
                        ].map((item, index) => (
                            <div key={index} className="group bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                                <div className="relative h-48 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                                    <div className="text-6xl group-hover:scale-110 transition-transform duration-300">
                                        {item.image}
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </div>
                                <div className="p-4">
                                    <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                                    <p className="text-gray-600 text-sm">{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Chef's Recommendations Section */}
            <section className="py-20 bg-white/50 backdrop-blur-sm">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                            Chef's <span className="bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">Recommendations</span>
                        </h2>
                        <div className="w-32 h-1 bg-gradient-to-r from-amber-500 to-red-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Our head chef personally recommends these exceptional dishes for an unforgettable dining experience.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            {[
                                {
                                    name: "Signature Lobster Thermidor",
                                    price: "$48",
                                    description: "Fresh Maine lobster with cognac cream sauce, served with truffle risotto",
                                    chef: "Chef Marco's favorite",
                                    icon: "🦞"
                                },
                                {
                                    name: "Wagyu Beef Tenderloin",
                                    price: "$65",
                                    description: "Premium A5 Wagyu with roasted vegetables and red wine reduction",
                                    chef: "Most popular choice",
                                    icon: "🥩"
                                },
                                {
                                    name: "Chocolate Soufflé",
                                    price: "$18",
                                    description: "Warm chocolate soufflé with vanilla bean ice cream and berry coulis",
                                    chef: "Perfect finale",
                                    icon: "🍫"
                                }
                            ].map((dish, index) => (
                                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 hover:shadow-xl transition-all duration-300">
                                    <div className="flex items-start space-x-4">
                                        <div className="text-4xl">{dish.icon}</div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="text-xl font-bold text-gray-800">{dish.name}</h3>
                                                <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">
                                                    {dish.price}
                                                </span>
                                            </div>
                                            <p className="text-gray-600 mb-2">{dish.description}</p>
                                            <div className="inline-block bg-gradient-to-r from-amber-100 to-orange-100 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold">
                                                👨‍🍳 {dish.chef}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="relative">
                            <div className="bg-gradient-to-br from-amber-400 to-red-500 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                                <div className="bg-white rounded-2xl p-8 text-center">
                                    <div className="text-8xl mb-6">👨‍🍳</div>
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Chef Marco Rodriguez</h3>
                                    <p className="text-gray-600 mb-6">
                                        "Each dish tells a story of passion, tradition, and innovation. These are my personal favorites that showcase our culinary philosophy."
                                    </p>
                                    <div className="flex justify-center space-x-1 mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className="text-2xl text-amber-400">⭐</span>
                                        ))}
                                    </div>
                                    <p className="text-sm text-gray-500">Michelin Star Chef</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Reservation Process Section */}
            <section className="py-20 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            Easy <span className="text-amber-400">Reservation</span> Process
                        </h2>
                        <div className="w-32 h-1 bg-amber-400 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl opacity-90 max-w-3xl mx-auto">
                            Book your table in just three simple steps and enjoy a seamless dining experience.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {[
                            {
                                step: "01",
                                title: "Choose Date & Time",
                                description: "Select your preferred dining date and time from our available slots",
                                icon: "📅"
                            },
                            {
                                step: "02",
                                title: "Select Table & Guests",
                                description: "Choose your table preference and specify the number of guests",
                                icon: "🪑"
                            },
                            {
                                step: "03",
                                title: "Confirm Reservation",
                                description: "Provide your details and receive instant confirmation via email",
                                icon: "✅"
                            }
                        ].map((item, index) => (
                            <div key={index} className="text-center group">
                                <div className="relative mb-6">
                                    <div className="w-20 h-20 bg-gradient-to-r from-amber-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                                        <span className="text-3xl">{item.icon}</span>
                                    </div>
                                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-gray-800 rounded-full flex items-center justify-center font-bold text-sm">
                                        {item.step}
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                                <p className="text-gray-300 leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center">
                        <button className="bg-gradient-to-r from-amber-500 to-red-500 text-white px-12 py-4 rounded-2xl font-bold text-xl hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-2xl">
                            🍽️ Make Reservation Now
                        </button>
                    </div>
                </div>
            </section>

            {/* Awards & Recognition Section */}
            <section className="py-20 bg-white/50 backdrop-blur-sm">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
                            Awards & <span className="bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">Recognition</span>
                        </h2>
                        <div className="w-32 h-1 bg-gradient-to-r from-amber-500 to-red-500 mx-auto rounded-full mb-6"></div>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Our commitment to excellence has been recognized by prestigious culinary institutions worldwide.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                award: "Michelin Star",
                                year: "2023",
                                description: "Excellence in Fine Dining",
                                icon: "⭐"
                            },
                            {
                                award: "Best Restaurant",
                                year: "2023",
                                description: "City's Choice Award",
                                icon: "🏆"
                            },
                            {
                                award: "Wine Spectator",
                                year: "2022",
                                description: "Award of Excellence",
                                icon: "🍷"
                            },
                            {
                                award: "James Beard",
                                year: "2022",
                                description: "Outstanding Service",
                                icon: "🎖️"
                            }
                        ].map((award, index) => (
                            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-center">
                                <div className="text-6xl mb-4">{award.icon}</div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{award.award}</h3>
                                <div className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent mb-2">
                                    {award.year}
                                </div>
                                <p className="text-gray-600">{award.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Subscription Section */}
            <section className="py-20 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 text-6xl animate-pulse">📧</div>
                    <div className="absolute top-20 right-20 text-4xl animate-bounce">🎉</div>
                    <div className="absolute bottom-20 left-20 text-5xl animate-pulse">📰</div>
                    <div className="absolute bottom-10 right-10 text-3xl animate-bounce">✨</div>
                </div>

                <div className="container mx-auto px-4 text-center relative z-10">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Stay Updated with <span className="text-yellow-300">Delicious</span>
                        </h2>
                        <p className="text-xl opacity-90 mb-8">
                            Subscribe to our newsletter and be the first to know about new menu items, special events, and exclusive offers.
                        </p>

                        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 border border-white/30 mb-8">
                            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="flex-1 px-6 py-3 rounded-xl bg-white/90 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-300"
                                />
                                <button className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-800 px-8 py-3 rounded-xl font-bold hover:from-yellow-500 hover:to-orange-500 transition-all transform hover:scale-105">
                                    Subscribe
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { icon: "🍽️", title: "New Menu Items", description: "Be first to try our latest creations" },
                                { icon: "🎊", title: "Special Events", description: "Exclusive invitations to wine tastings" },
                                { icon: "💰", title: "Member Discounts", description: "Special offers for subscribers only" }
                            ].map((benefit, index) => (
                                <div key={index} className="text-center">
                                    <div className="text-4xl mb-3">{benefit.icon}</div>
                                    <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                                    <p className="text-sm opacity-80">{benefit.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Ready for an <span className="text-yellow-300">Unforgettable</span> Experience?
                    </h2>
                    <p className="text-xl opacity-90 mb-12 max-w-3xl mx-auto">
                        Join thousands of satisfied customers who have made Delicious their favorite dining destination. 
                        Book your table today and taste the difference.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
                        <button className="bg-white/20 backdrop-blur-sm text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/30 transition-all transform hover:scale-105 shadow-2xl flex items-center gap-3 border border-white/30">
                            📞 Reserve Your Table
                        </button>
                        <button className="border-2 border-white/50 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white/20 transition-all transform hover:scale-105 flex items-center gap-3">
                            📍 Find Our Location
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="text-center">
                            <div className="text-4xl mb-3">📍</div>
                            <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
                            <p className="opacity-80">123 Gourmet Street<br />Downtown, City 12345</p>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl mb-3">📞</div>
                            <h3 className="text-xl font-semibold mb-2">Call Us</h3>
                            <p className="opacity-80">(555) 123-4567<br />Open Daily 5PM - 11PM</p>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl mb-3">✉️</div>
                            <h3 className="text-xl font-semibold mb-2">Email Us</h3>
                            <p className="opacity-80">info@delicious.com<br />reservations@delicious.com</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Custom Swiper Styles */}
            <style jsx global>{`
                .swiper-pagination-bullet-custom {
                    width: 16px;
                    height: 16px;
                    background: rgba(255, 255, 255, 0.5);
                    border-radius: 50%;
                    transition: all 0.3s ease;
                    cursor: pointer;
                }
                
                .swiper-pagination-bullet-active-custom {
                    background: white;
                    transform: scale(1.25);
                    box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
                }
                
                .swiper-pagination-bullet-custom:hover {
                    background: rgba(255, 255, 255, 0.7);
                }
            `}</style>
        </div>
    );
};

export default Home;
                        