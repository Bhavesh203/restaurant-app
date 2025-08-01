import { useState } from 'react';
import { 
    FaPhone, 
    FaEnvelope, 
    FaMapMarkerAlt,
    FaClock,
    FaFacebook,
    FaTwitter,
    FaInstagram,
    FaLinkedin,
    FaYoutube,
    FaPaperPlane,
    FaUser,
    FaComments,
    FaQuestionCircle,
    FaUtensils,
    FaCalendarAlt,
    FaGift,
    FaNewspaper,
    FaHandshake,
    FaBriefcase,
    FaAward,
    FaHeart,
    FaStar
} from 'react-icons/fa';
import { 
    MdLocationOn, 
    MdEmail, 
    MdPhone, 
    MdAccessTime,
    MdDirections,
    MdLocalParking,
    MdRestaurant,
    MdEvent,
    MdFeedback,
    MdSupport
} from 'react-icons/md';
import { IoRestaurant, IoTime, IoLocation } from 'react-icons/io5';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        inquiryType: 'general'
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Contact form submitted:', formData);
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    const contactMethods = [
        {
            icon: <FaPhone className="text-2xl" />,
            title: 'Phone',
            primary: '(555) 123-4567',
            secondary: 'Reservations & General Inquiries',
            description: 'Call us for immediate assistance with reservations, menu questions, or general inquiries.',
            hours: 'Available: Daily 10AM - 11PM'
        },
        {
            icon: <FaEnvelope className="text-2xl" />,
            title: 'Email',
            primary: 'info@delicious.com',
            secondary: 'General Information',
            description: 'Send us an email for detailed inquiries, feedback, or business partnerships.',
            hours: 'Response time: Within 24 hours'
        },
        {
            icon: <FaMapMarkerAlt className="text-2xl" />,
            title: 'Visit Us',
            primary: '123 Gourmet Street',
            secondary: 'Downtown, City 12345',
            description: 'Located in the heart of downtown with easy access to public transportation.',
            hours: 'Open: Daily 5PM - 11PM'
        }
    ];

    const departments = [
        {
            name: 'Reservations',
            icon: <FaCalendarAlt />,
            phone: '(555) 123-4567',
            email: 'reservations@delicious.com',
            description: 'Table bookings, special occasions, group dining'
        },
        {
            name: 'Private Events',
            icon: <FaGift />,
            phone: '(555) 123-4568',
            email: 'events@delicious.com',
            description: 'Wedding receptions, corporate events, private parties'
        },
        {
            name: 'Catering Services',
            icon: <FaUtensils />,
            phone: '(555) 123-4569',
            email: 'catering@delicious.com',
            description: 'Off-site catering, corporate lunch, special events'
        },
        {
            name: 'Media & Press',
            icon: <FaNewspaper />,
            phone: '(555) 123-4570',
            email: 'press@delicious.com',
            description: 'Press inquiries, media partnerships, interviews'
        },
        {
            name: 'Business Partnerships',
            icon: <FaHandshake />,
            phone: '(555) 123-4571',
            email: 'partnerships@delicious.com',
            description: 'Supplier partnerships, business collaborations'
        },
        {
            name: 'Careers',
            icon: <FaBriefcase />,
            phone: '(555) 123-4572',
            email: 'careers@delicious.com',
            description: 'Job applications, internships, career opportunities'
        }
    ];

    const operatingHours = [
        { day: 'Monday - Thursday', hours: '5:00 PM - 10:00 PM', status: 'Regular Hours' },
        { day: 'Friday - Saturday', hours: '5:00 PM - 11:00 PM', status: 'Extended Hours' },
        { day: 'Sunday', hours: '4:00 PM - 9:00 PM', status: 'Early Close' }
    ];

    const socialMedia = [
        { platform: 'Facebook', icon: <FaFacebook />, handle: '@DeliciousRestaurant', followers: '25K', color: 'text-blue-600' },
        { platform: 'Instagram', icon: <FaInstagram />, handle: '@delicious_dining', followers: '45K', color: 'text-pink-600' },
        { platform: 'Twitter', icon: <FaTwitter />, handle: '@DeliciousDining', followers: '15K', color: 'text-blue-400' },
        { platform: 'LinkedIn', icon: <FaLinkedin />, handle: 'Delicious Restaurant', followers: '8K', color: 'text-blue-700' },
        { platform: 'YouTube', icon: <FaYoutube />, handle: 'Delicious Kitchen', followers: '12K', color: 'text-red-600' }
    ];

    const faqCategories = [
        {
            category: 'Reservations',
            icon: <FaCalendarAlt />,
            questions: [
                'How far in advance can I make a reservation?',
                'Can I modify or cancel my reservation?',
                'Do you accept walk-ins?',
                'Is there a dress code?'
            ]
        },
        {
            category: 'Menu & Dining',
            icon: <IoRestaurant />,
            questions: [
                'Do you accommodate dietary restrictions?',
                'Can I see the wine list?',
                'Do you offer vegetarian/vegan options?',
                'Are children welcome?'
            ]
        },
        {
            category: 'Events & Catering',
            icon: <MdEvent />,
            questions: [
                'Do you host private events?',
                'What catering services do you offer?',
                'Can you accommodate large groups?',
                'Do you provide event planning services?'
            ]
        }
    ];

    const inquiryTypes = [
        { value: 'general', label: 'General Inquiry', icon: <FaQuestionCircle /> },
        { value: 'reservation', label: 'Reservation', icon: <FaCalendarAlt /> },
        { value: 'event', label: 'Private Event', icon: <FaGift /> },
        { value: 'catering', label: 'Catering', icon: <FaUtensils /> },
        { value: 'feedback', label: 'Feedback', icon: <MdFeedback /> },
        { value: 'career', label: 'Career', icon: <FaBriefcase /> }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
                        Contact Us
                    </h1>
                    <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8">
                        We'd love to hear from you. Get in touch with our team for reservations, inquiries, or just to say hello.
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-8 text-lg">
                        <div className="flex items-center space-x-2">
                            <MdPhone className="text-yellow-300" />
                            <span>(555) 123-4567</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <MdEmail className="text-yellow-300" />
                            <span>info@delicious.com</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <MdLocationOn className="text-yellow-300" />
                            <span>123 Gourmet Street</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12">
                {/* Contact Methods */}
                <section className="mb-16">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">
                            Get in <span className="bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">Touch</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Choose the best way to reach us. We're here to help with all your dining needs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {contactMethods.map((method, index) => (
                            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 text-center">
                                <div className="text-amber-600 mb-4 flex justify-center">
                                    {method.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{method.title}</h3>
                                <p className="text-lg font-semibold text-gray-800 mb-1">{method.primary}</p>
                                <p className="text-amber-600 font-medium mb-3">{method.secondary}</p>
                                <p className="text-gray-600 text-sm mb-3">{method.description}</p>
                                <p className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full inline-block">
                                    {method.hours}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                        <h2 className="text-3xl font-bold text-gray-800 mb-6">
                            <FaPaperPlane className="inline mr-3 text-amber-600" />
                            Send us a Message
                        </h2>

                        {isSubmitted && (
                            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
                                <p className="text-green-800 flex items-center">
                                    <FaStar className="mr-2" />
                                    Thank you for your message! We'll get back to you within 24 hours.
                                </p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Inquiry Type
                                </label>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                    {inquiryTypes.map((type) => (
                                        <button
                                            key={type.value}
                                            type="button"
                                            onClick={() => setFormData({...formData, inquiryType: type.value})}
                                            className={`p-3 rounded-xl border-2 transition-all text-sm ${
                                                formData.inquiryType === type.value
                                                    ? 'border-amber-500 bg-amber-50 text-amber-700'
                                                    : 'border-gray-200 hover:border-amber-300'
                                            }`}
                                        >
                                            <div className="flex flex-col items-center space-y-1">
                                                {type.icon}
                                                <span>{type.label}</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <FaUser className="inline mr-1" /> Full Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <FaEnvelope className="inline mr-1" /> Email Address
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <FaPhone className="inline mr-1" /> Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                    />
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <FaComments className="inline mr-1" /> Subject
                                    </label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Message
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows="6"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                    placeholder="Please provide details about your inquiry..."
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-amber-500 to-red-500 text-white py-4 px-6 rounded-xl font-semibold hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg"
                            >
                                <FaPaperPlane className="inline mr-2" />
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Information Sidebar */}
                    <div className="space-y-8">
                        {/* Operating Hours */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">
                                <MdAccessTime className="inline mr-2 text-amber-600" />
                                Operating Hours
                            </h3>
                            <div className="space-y-3">
                                {operatingHours.map((schedule, index) => (
                                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                                        <div>
                                            <p className="font-medium text-gray-800">{schedule.day}</p>
                                            <p className="text-sm text-amber-600">{schedule.status}</p>
                                        </div>
                                        <p className="font-semibold text-gray-700">{schedule.hours}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 p-3 bg-amber-50 rounded-xl">
                                <p className="text-sm text-amber-800">
                                    <FaClock className="inline mr-1" />
                                    Kitchen closes 30 minutes before restaurant closing time
                                </p>
                            </div>
                        </div>

                        {/* Department Contacts */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">
                                <MdSupport className="inline mr-2 text-amber-600" />
                                Department Contacts
                            </h3>
                            <div className="space-y-4">
                                {departments.slice(0, 3).map((dept, index) => (
                                    <div key={index} className="border border-gray-200 rounded-xl p-4">
                                        <div className="flex items-start space-x-3">
                                            <div className="text-amber-600 text-lg">{dept.icon}</div>
                                            <div className="flex-1">
                                                <h4 className="font-semibold text-gray-800">{dept.name}</h4>
                                                <p className="text-sm text-gray-600 mb-2">{dept.description}</p>
                                                <div className="space-y-1">
                                                    <p className="text-xs text-gray-500">
                                                        <FaPhone className="inline mr-1" /> {dept.phone}
                                                    </p>
                                                    <p className="text-xs text-gray-500">
                                                        <FaEnvelope className="inline mr-1" /> {dept.email}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">
                                <FaHeart className="inline mr-2 text-amber-600" />
                                Follow Us
                            </h3>
                            <div className="space-y-3">
                                {socialMedia.map((social, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-xl hover:border-amber-300 transition-colors">
                                        <div className="flex items-center space-x-3">
                                            <div className={`text-xl ${social.color}`}>{social.icon}</div>
                                            <div>
                                                <p className="font-medium text-gray-800">{social.platform}</p>
                                                <p className="text-sm text-gray-600">{social.handle}</p>
                                            </div>
                                        </div>
                                        <span className="text-sm text-amber-600 font-medium">{social.followers}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <section className="mt-16">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-gray-800 mb-4">
                            Frequently Asked <span className="bg-gradient-to-r from-amber-600 to-red-600 bg-clip-text text-transparent">Questions</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Find quick answers to common questions about dining with us.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {faqCategories.map((category, index) => (
                            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                                <div className="flex items-center space-x-3 mb-4">
                                    <div className="text-amber-600 text-xl">{category.icon}</div>
                                    <h3 className="text-xl font-bold text-gray-800">{category.category}</h3>
                                </div>
                                <div className="space-y-3">
                                    {category.questions.map((question, qIndex) => (
                                        <div key={qIndex} className="p-3 bg-gray-50 rounded-xl hover:bg-amber-50 transition-colors cursor-pointer">
                                            <p className="text-sm text-gray-700 hover:text-amber-700">
                                                <FaQuestionCircle className="inline mr-2 text-amber-500" />
                                                {question}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Location & Directions */}
                <section className="mt-16">
                    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                            <MdLocationOn className="inline mr-3 text-amber-600" />
                            Visit Our Restaurant
                        </h2>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-xl font-semibold text-gray-800 mb-4">Location Details</h3>
                                <div className="space-y-4">
                                    <div className="flex items-start space-x-3">
                                        <IoLocation className="text-amber-600 text-xl mt-1" />
                                        <div>
                                            <p className="font-medium text-gray-800">123 Gourmet Street</p>
                                            <p className="text-gray-600">Downtown District, City 12345</p>
                                            <p className="text-sm text-gray-500">Located in the heart of downtown</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-start space-x-3">
                                        <MdLocalParking className="text-amber-600 text-xl mt-1" />
                                        <div>
                                            <p className="font-medium text-gray-800">Parking Available</p>
                                            <p className="text-gray-600">Complimentary valet parking</p>
                                            <p className="text-sm text-gray-500">Street parking also available</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-start space-x-3">
                                        <MdDirections className="text-amber-600 text-xl mt-1" />
                                        <div>
                                            <p className="font-medium text-gray-800">Public Transportation</p>
                                            <p className="text-gray-600">Metro Station: Downtown Central (2 blocks)</p>
                                            <p className="text-sm text-gray-500">Bus routes: 15, 22, 45</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl p-6 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-6xl text-amber-600 mb-4">
                                        <MdLocationOn />
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-800 mb-2">Interactive Map</h4>
                                    <p className="text-gray-600 mb-4">Get directions to our restaurant</p>
                                    <button className="bg-gradient-to-r from-amber-500 to-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:from-amber-600 hover:to-red-600 transition-all">
                                        <MdDirections className="inline mr-2" />
                                        Get Directions
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Contact;