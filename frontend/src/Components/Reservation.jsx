import { useState } from 'react';
import { 
    FaCalendarAlt, 
    FaClock, 
    FaUsers, 
    FaUtensils, 
    FaPhone, 
    FaEnvelope, 
    FaMapMarkerAlt,
    FaCheckCircle,
    FaInfoCircle,
    FaStar,
    FaWifi,
    FaParking,
    FaWheelchair,
    FaMusic,
    FaGift,
    FaHeart
} from 'react-icons/fa';
import { MdRestaurant, MdEventSeat, MdAccessTime, MdLocalOffer } from 'react-icons/md';

const Reservation = () => {
    const [formData, setFormData] = useState({
        date: '',
        time: '',
        guests: '2',
        name: '',
        email: '',
        phone: '',
        occasion: '',
        specialRequests: ''
    });

    const [step, setStep] = useState(1);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Reservation submitted:', formData);
        setStep(4); // Show confirmation
    };

    const timeSlots = [
        '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', 
        '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'
    ];

    const occasions = [
        'Birthday Celebration', 'Anniversary', 'Business Dinner', 
        'Date Night', 'Family Gathering', 'Special Occasion', 'Casual Dining'
    ];

    const tableTypes = [
        {
            name: 'Intimate Table for Two',
            description: 'Perfect for romantic dinners and date nights',
            icon: <FaHeart className="text-red-500" />,
            capacity: '2 guests',
            features: ['Window view', 'Candlelit ambiance', 'Privacy']
        },
        {
            name: 'Family Table',
            description: 'Spacious seating for family gatherings',
            icon: <FaUsers className="text-blue-500" />,
            capacity: '4-6 guests',
            features: ['Round table', 'Child-friendly', 'Extra space']
        },
        {
            name: 'Business Table',
            description: 'Professional setting for business meetings',
            icon: <MdRestaurant className="text-green-500" />,
            capacity: '4-8 guests',
            features: ['Quiet area', 'Power outlets', 'Professional ambiance']
        },
        {
            name: 'Chef\'s Table',
            description: 'Exclusive dining experience with kitchen view',
            icon: <FaUtensils className="text-amber-500" />,
            capacity: '6-8 guests',
            features: ['Kitchen view', 'Chef interaction', 'Premium experience']
        }
    ];

    const amenities = [
        { icon: <FaWifi />, name: 'Free WiFi', description: 'High-speed internet access' },
        { icon: <FaParking />, name: 'Valet Parking', description: 'Complimentary valet service' },
        { icon: <FaWheelchair />, name: 'Wheelchair Accessible', description: 'Full accessibility features' },
        { icon: <FaMusic />, name: 'Live Music', description: 'Weekend live performances' },
        { icon: <FaGift />, name: 'Private Events', description: 'Special occasion hosting' },
        { icon: <MdLocalOffer />, name: 'Special Offers', description: 'Member discounts available' }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-lg">
                        Make a Reservation
                    </h1>
                    <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto mb-8">
                        Reserve your table at Delicious and experience exceptional fine dining in an elegant atmosphere
                    </p>
                    <div className="flex justify-center items-center space-x-8 text-lg">
                        <div className="flex items-center space-x-2">
                            <FaPhone className="text-yellow-300" />
                            <span>(555) 123-4567</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <MdAccessTime className="text-yellow-300" />
                            <span>Open Daily 5PM - 11PM</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Reservation Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/50">
                            <div className="flex items-center justify-between mb-8">
                                <h2 className="text-3xl font-bold text-gray-800">Book Your Table</h2>
                                <div className="flex space-x-2">
                                    {[1, 2, 3].map((stepNum) => (
                                        <div
                                            key={stepNum}
                                            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                                                step >= stepNum
                                                    ? 'bg-gradient-to-r from-amber-500 to-red-500 text-white'
                                                    : 'bg-gray-200 text-gray-500'
                                            }`}
                                        >
                                            {stepNum}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {step === 1 && (
                                    <div className="space-y-6">
                                        <h3 className="text-xl font-semibold text-gray-800 mb-4">
                                            <FaCalendarAlt className="inline mr-2 text-amber-600" />
                                            Select Date & Time
                                        </h3>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Preferred Date
                                                </label>
                                                <input
                                                    type="date"
                                                    name="date"
                                                    value={formData.date}
                                                    onChange={handleInputChange}
                                                    min={new Date().toISOString().split('T')[0]}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                    required
                                                />
                                            </div>
                                            
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Number of Guests
                                                </label>
                                                <select
                                                    name="guests"
                                                    value={formData.guests}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                    required
                                                >
                                                    {[...Array(12)].map((_, i) => (
                                                        <option key={i + 1} value={i + 1}>
                                                            {i + 1} {i + 1 === 1 ? 'Guest' : 'Guests'}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Preferred Time
                                            </label>
                                            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                                                {timeSlots.map((time) => (
                                                    <button
                                                        key={time}
                                                        type="button"
                                                        onClick={() => setFormData({...formData, time})}
                                                        className={`p-3 rounded-xl border-2 transition-all ${
                                                            formData.time === time
                                                                ? 'border-amber-500 bg-amber-50 text-amber-700'
                                                                : 'border-gray-200 hover:border-amber-300'
                                                        }`}
                                                    >
                                                        <FaClock className="inline mr-1" />
                                                        {time}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => setStep(2)}
                                            disabled={!formData.date || !formData.time}
                                            className="w-full bg-gradient-to-r from-amber-500 to-red-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            Continue to Details
                                        </button>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="space-y-6">
                                        <h3 className="text-xl font-semibold text-gray-800 mb-4">
                                            <FaUsers className="inline mr-2 text-amber-600" />
                                            Your Information
                                        </h3>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Full Name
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
                                                    Email Address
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
                                                    Phone Number
                                                </label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                    required
                                                />
                                            </div>
                                            
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Special Occasion
                                                </label>
                                                <select
                                                    name="occasion"
                                                    value={formData.occasion}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                >
                                                    <option value="">Select occasion (optional)</option>
                                                    {occasions.map((occasion) => (
                                                        <option key={occasion} value={occasion}>
                                                            {occasion}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Special Requests or Dietary Requirements
                                            </label>
                                            <textarea
                                                name="specialRequests"
                                                value={formData.specialRequests}
                                                onChange={handleInputChange}
                                                rows="4"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                placeholder="Please let us know about any allergies, dietary restrictions, or special requests..."
                                            />
                                        </div>

                                        <div className="flex space-x-4">
                                            <button
                                                type="button"
                                                onClick={() => setStep(1)}
                                                className="flex-1 border-2 border-amber-500 text-amber-600 py-3 px-6 rounded-xl font-semibold hover:bg-amber-50 transition-all"
                                            >
                                                Back
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setStep(3)}
                                                disabled={!formData.name || !formData.email || !formData.phone}
                                                className="flex-1 bg-gradient-to-r from-amber-500 to-red-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-amber-600 hover:to-red-600 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                Review Reservation
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="space-y-6">
                                        <h3 className="text-xl font-semibold text-gray-800 mb-4">
                                            <FaCheckCircle className="inline mr-2 text-amber-600" />
                                            Review Your Reservation
                                        </h3>
                                        
                                        <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-6 border-2 border-amber-200">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <div>
                                                    <h4 className="font-semibold text-gray-800 mb-2">Reservation Details</h4>
                                                    <div className="space-y-2 text-gray-700">
                                                        <p><FaCalendarAlt className="inline mr-2" />{formData.date}</p>
                                                        <p><FaClock className="inline mr-2" />{formData.time}</p>
                                                        <p><FaUsers className="inline mr-2" />{formData.guests} guests</p>
                                                        {formData.occasion && <p><FaStar className="inline mr-2" />{formData.occasion}</p>}
                                                    </div>
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-gray-800 mb-2">Contact Information</h4>
                                                    <div className="space-y-2 text-gray-700">
                                                        <p><FaUsers className="inline mr-2" />{formData.name}</p>
                                                        <p><FaEnvelope className="inline mr-2" />{formData.email}</p>
                                                        <p><FaPhone className="inline mr-2" />{formData.phone}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            {formData.specialRequests && (
                                                <div className="mt-4 pt-4 border-t border-amber-300">
                                                    <h4 className="font-semibold text-gray-800 mb-2">Special Requests</h4>
                                                    <p className="text-gray-700">{formData.specialRequests}</p>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex space-x-4">
                                            <button
                                                type="button"
                                                onClick={() => setStep(2)}
                                                className="flex-1 border-2 border-amber-500 text-amber-600 py-3 px-6 rounded-xl font-semibold hover:bg-amber-50 transition-all"
                                            >
                                                Back to Edit
                                            </button>
                                            <button
                                                type="submit"
                                                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all transform hover:scale-105"
                                            >
                                                Confirm Reservation
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {step === 4 && (
                                    <div className="text-center space-y-6">
                                        <div className="text-6xl text-green-500 mb-4">
                                            <FaCheckCircle className="mx-auto" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-800">Reservation Confirmed!</h3>
                                        <p className="text-gray-600 text-lg">
                                            Thank you for choosing Delicious. We've sent a confirmation email to {formData.email}.
                                        </p>
                                        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                                            <p className="text-green-800">
                                                <FaInfoCircle className="inline mr-2" />
                                                Please arrive 15 minutes before your reservation time. We look forward to serving you!
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </form>
                        </div>
                    </div>

                    {/* Sidebar Information */}
                    <div className="space-y-8">
                        {/* Table Types */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">
                                <MdEventSeat className="inline mr-2 text-amber-600" />
                                Table Options
                            </h3>
                            <div className="space-y-4">
                                {tableTypes.map((table, index) => (
                                    <div key={index} className="border border-gray-200 rounded-xl p-4 hover:border-amber-300 transition-colors">
                                        <div className="flex items-start space-x-3">
                                            <div className="text-2xl">{table.icon}</div>
                                            <div>
                                                <h4 className="font-semibold text-gray-800">{table.name}</h4>
                                                <p className="text-sm text-gray-600 mb-2">{table.description}</p>
                                                <p className="text-xs text-amber-600 font-medium">{table.capacity}</p>
                                                <div className="flex flex-wrap gap-1 mt-2">
                                                    {table.features.map((feature, idx) => (
                                                        <span key={idx} className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full">
                                                            {feature}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Restaurant Amenities */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">
                                <FaStar className="inline mr-2 text-amber-600" />
                                Restaurant Amenities
                            </h3>
                            <div className="space-y-3">
                                {amenities.map((amenity, index) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <div className="text-amber-600 text-lg">{amenity.icon}</div>
                                        <div>
                                            <h4 className="font-medium text-gray-800">{amenity.name}</h4>
                                            <p className="text-sm text-gray-600">{amenity.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
                            <h3 className="text-xl font-bold text-gray-800 mb-4">
                                <FaPhone className="inline mr-2 text-amber-600" />
                                Need Help?
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <FaPhone className="text-amber-600" />
                                    <div>
                                        <p className="font-medium text-gray-800">(555) 123-4567</p>
                                        <p className="text-sm text-gray-600">Call for immediate assistance</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-3">
                                    <FaEnvelope className="text-amber-600" />
                                    <div>
                                        <p className="font-medium text-gray-800">reservations@delicious.com</p>
                                        <p className="text-sm text-gray-600">Email for special requests</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-3">
                                    <FaMapMarkerAlt className="text-amber-600 mt-1" />
                                    <div>
                                        <p className="font-medium text-gray-800">123 Gourmet Street</p>
                                        <p className="text-sm text-gray-600">Downtown, City 12345</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Reservation;