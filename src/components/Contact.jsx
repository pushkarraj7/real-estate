import React, { useState, useEffect, useRef } from "react";
import {
    Mail,
    Phone,
    MapPin,
    Clock,
    Send,
    MessageSquare,
    User,
    Building,
    Calendar,
    CheckCircle,
} from "lucide-react";
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaWhatsapp,
    FaChevronDown,
} from "react-icons/fa";

import Navbar from "./Navbar";
import Footer from "./Footer";


export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        propertyType: "Buying",
        message: "",
        preferredTime: "Morning",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const options = ["Buying", "Selling", "Renting", "Investment"];

    const [isPropertyTypeOpen, setIsPropertyTypeOpen] = useState(false);
    const [isPreferredTimeOpen, setIsPreferredTimeOpen] = useState(false);

    const propertyTypeRef = useRef(null);
    const preferredTimeRef = useRef(null);

    const handleSelect = (field, value) => {
        setFormData({ ...formData, [field]: value });
        if (field === "propertyType") setIsPropertyTypeOpen(false);
        if (field === "preferredTime") setIsPreferredTimeOpen(false);
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                propertyTypeRef.current &&
                !propertyTypeRef.current.contains(event.target)
            ) {
                setIsPropertyTypeOpen(false);
            }
            if (
                preferredTimeRef.current &&
                !preferredTimeRef.current.contains(event.target)
            ) {
                setIsPreferredTimeOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        setIsVisible(true);
        window.scrollTo(0, 0);
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setFormData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                propertyType: "Buying",
                message: "",
                preferredTime: "Morning",
            });

            setTimeout(() => setIsSuccess(false), 5000);
        }, 2000);
    };

    const contactInfo = [
        {
            icon: Phone,
            title: "Call Us",
            details: ["+91 93192 19252", "Mon-Sat: 9AM-7PM"],
            link: "tel:+919319219252",
            color: "from-blue-500 to-blue-600",
        },
        {
            icon: Mail,
            title: "Email Us",
            details: ["Info@landmarksrealty.in", "Response within 24hrs"],
            link: "mailto:Info@landmarksrealty.in",
            color: "from-purple-500 to-purple-600",
        },
        {
            icon: MapPin,
            title: "Visit Office",
            details: ["G-35, First Floor, Sector 3", "Noida, UP - 201301"],
            link: "https://maps.google.com",
            color: "from-red-500 to-red-600",
        },
        {
            icon: Clock,
            title: "Working Hours",
            details: ["Mon-Sat: 9:00 AM - 7:00 PM", "Sunday: By Appointment"],
            link: null,
            color: "from-green-500 to-green-600",
        },
    ];

    const officeFeatures = [
        { icon: Building, text: "Professional Office Space" },
        { icon: User, text: "Expert Consultation Available" },
        { icon: Calendar, text: "Schedule Site Visits" },
        { icon: MessageSquare, text: "Multilingual Support" },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
            <Navbar />

            {/* HERO SECTION */}
            <section className="relative pt-32 pb-20 px-6 bg-gradient-to-br from-[#3B2B9A] via-[#5A47D8] to-[#7B68EE] overflow-hidden">
                {/* Animated Background Elements */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl animate-blob"></div>
                    <div className="absolute top-40 right-20 w-96 h-96 bg-pink-300 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
                    <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-blue-300 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
                </div>

                <div
                    className={`max-w-6xl mx-auto text-center relative z-10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                        }`}
                >
                    <div className="inline-block p-4 bg-white/20 backdrop-blur-lg rounded-2xl mb-6 shadow-xl">
                        <MessageSquare size={64} className="text-white mx-auto" />
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
                        Let's Start a{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300">
                            Conversation
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light">
                        Whether you're buying, selling, or investing, our expert team is
                        here to guide you every step of the way
                    </p>

                    {/* Quick Stats */}
                    <div className="flex flex-wrap justify-center gap-8 mt-12">
                        <div className="text-center">
                            <div className="text-4xl font-black text-white mb-2">24hrs</div>
                            <div className="text-white/80 text-sm">Response Time</div>
                        </div>
                        <div className="w-px h-16 bg-white/30"></div>
                        <div className="text-center">
                            <div className="text-4xl font-black text-white mb-2">1200+</div>
                            <div className="text-white/80 text-sm">Happy Clients</div>
                        </div>
                        <div className="w-px h-16 bg-white/30"></div>
                        <div className="text-center">
                            <div className="text-4xl font-black text-white mb-2">10+</div>
                            <div className="text-white/80 text-sm">Years Experience</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTACT INFO CARDS */}
            <section className="max-w-7xl mx-auto px-6 -mt-16 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {contactInfo.map((info, idx) => (
                        <div
                            key={idx}
                            className={`bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-100 ${isVisible
                                    ? "opacity-100 translate-y-0"
                                    : "opacity-0 translate-y-10"
                                }`}
                            style={{ transitionDelay: `${idx * 100}ms` }}
                        >
                            <div
                                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${info.color} text-white flex items-center justify-center mb-4 shadow-lg`}
                            >
                                <info.icon size={28} />
                            </div>
                            <h3 className="font-bold text-lg text-slate-800 mb-2">
                                {info.title}
                            </h3>
                            {info.details.map((detail, i) => (
                                <p key={i} className="text-slate-600 text-sm">
                                    {detail}
                                </p>
                            ))}
                            {info.link && (
                                <a
                                    href={info.link}
                                    className="inline-flex items-center gap-2 mt-4 text-[#3B2B9A] font-semibold text-sm hover:gap-3 transition-all"
                                >
                                    Get in touch →
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* MAIN CONTENT */}
            <section className="max-w-7xl mx-auto px-6 py-20 space-y-12">
                {/* FULL-WIDTH MAP */}
                <div className="w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 h-[450px]">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.1875825041113!2d77.31590931508072!3d28.61911298242825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5456ef36d9f%3A0x3b7191b1286a743c!2sSector%203%2C%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Landmarks Realty Office Location"
                    ></iframe>
                </div>

                {/* FORM + RIGHT SIDE */}
                <div className="grid lg:grid-cols-2 gap-12">
                    {/* LEFT - CONTACT FORM */}
                    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 border border-slate-100">
                        <h2 className="text-3xl font-black text-slate-800 mb-2">
                            Send us a Message
                        </h2>
                        <p className="text-slate-600 mb-8">
                            Fill out the form below and we'll get back to you within 24 hours
                        </p>

                        {isSuccess && (
                            <div className="mb-6 p-4 bg-green-50 border-l-4 border-green-500 rounded-r-xl flex items-center gap-3 animate-fade-in">
                                <CheckCircle className="text-green-600" size={24} />
                                <div>
                                    <p className="font-semibold text-green-800">
                                        Message Sent Successfully!
                                    </p>
                                    <p className="text-sm text-green-600">
                                        We'll contact you soon.
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="space-y-6">
                            {/* Form fields */}
                            {/* Full Name & Email */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="John Doe"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#3B2B9A] focus:ring-2 focus:ring-[#3B2B9A]/20 outline-none transition-all bg-slate-50 focus:bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="john@example.com"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#3B2B9A] focus:ring-2 focus:ring-[#3B2B9A]/20 outline-none transition-all bg-slate-50 focus:bg-white"
                                    />
                                </div>
                            </div>

                            {/* Phone & Property Type */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 98765 43210"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#3B2B9A] focus:ring-2 focus:ring-[#3B2B9A]/20 outline-none transition-all bg-slate-50 focus:bg-white"
                                    />
                                </div>
                                <div className="relative w-full" ref={propertyTypeRef}>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        I'm Interested In *
                                    </label>
                                    <div
                                        className="w-full bg-white rounded-xl border border-slate-300 shadow-sm px-4 py-3 cursor-pointer flex justify-between items-center focus-within:ring-2 focus-within:ring-[#3B2B9A]/30 transition-all"
                                        onClick={() => setIsPropertyTypeOpen(!isPropertyTypeOpen)}
                                    >
                                        <span
                                            className={
                                                formData.propertyType
                                                    ? "text-slate-800"
                                                    : "text-slate-400"
                                            }
                                        >
                                            {formData.propertyType || "Select an option"}
                                        </span>
                                        <FaChevronDown
                                            className={`w-5 h-5 text-slate-500 transition-transform ${isPropertyTypeOpen ? "rotate-180" : ""
                                                }`}
                                        />
                                    </div>
                                    {isPropertyTypeOpen && (
                                        <ul className="absolute z-50 mt-1 w-full bg-white rounded-xl border border-slate-300 shadow-lg max-h-60 overflow-auto">
                                            {options.map((option) => (
                                                <li
                                                    key={option}
                                                    className="px-4 py-3 cursor-pointer hover:bg-[#3B2B9A]/10 transition-colors"
                                                    onClick={() => handleSelect("propertyType", option)}
                                                >
                                                    {option}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>

                            {/* Subject & Preferred Time */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Subject
                                    </label>
                                    <input
                                        type="text"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="Property Inquiry"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#3B2B9A] focus:ring-2 focus:ring-[#3B2B9A]/20 outline-none transition-all bg-slate-50 focus:bg-white"
                                    />
                                </div>
                                <div className="relative w-full" ref={preferredTimeRef}>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Preferred Contact Time
                                    </label>
                                    <div
                                        className="w-full bg-white rounded-xl border border-slate-300 shadow-sm px-4 py-3 cursor-pointer flex justify-between items-center focus-within:ring-2 focus-within:ring-[#3B2B9A]/30 transition-all"
                                        onClick={() => setIsPreferredTimeOpen(!isPreferredTimeOpen)}
                                    >
                                        <span
                                            className={
                                                formData.preferredTime
                                                    ? "text-slate-800"
                                                    : "text-slate-400"
                                            }
                                        >
                                            {formData.preferredTime || "Select a time"}
                                        </span>
                                        <FaChevronDown
                                            className={`w-5 h-5 text-slate-500 transition-transform ${isPreferredTimeOpen ? "rotate-180" : ""
                                                }`}
                                        />
                                    </div>
                                    {isPreferredTimeOpen && (
                                        <ul className="absolute z-50 mt-1 w-full bg-white rounded-xl border border-slate-300 shadow-lg max-h-60 overflow-auto">
                                            {[
                                                "Morning (9AM-12PM)",
                                                "Afternoon (12PM-4PM)",
                                                "Evening (4PM-7PM)",
                                            ].map((time) => (
                                                <li
                                                    key={time}
                                                    className="px-4 py-3 cursor-pointer hover:bg-[#3B2B9A]/10 transition-colors"
                                                    onClick={() => handleSelect("preferredTime", time)}
                                                >
                                                    {time}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>

                            {/* Message */}
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-2">
                                    Your Message *
                                </label>
                                <textarea
                                    name="message"
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="Tell us about your requirements..."
                                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-[#3B2B9A] focus:ring-2 focus:ring-[#3B2B9A]/20 outline-none transition-all resize-none bg-slate-50 focus:bg-white"
                                ></textarea>
                            </div>

                            {/* Submit */}
                            <button
                                onClick={handleSubmit}
                                disabled={isSubmitting}
                                className="w-full py-4 bg-gradient-to-r from-[#3B2B9A] to-[#5A47D8] text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send size={20} />
                                        Send Message
                                    </>
                                )}
                            </button>

                            <p className="text-center text-sm text-slate-500">
                                By submitting, you agree to our{" "}
                                <a
                                    href="/privacy-policy"
                                    className="text-[#3B2B9A] hover:underline"
                                >
                                    Privacy Policy
                                </a>
                            </p>
                        </div>
                    </div>

                    {/* RIGHT - Office Features + Social Media */}
                    <div className="space-y-8">
                        {/* Office Features */}
                        <div className="bg-gradient-to-br from-[#3B2B9A] to-[#5A47D8] rounded-3xl p-8 text-white shadow-2xl">
                            <h3 className="text-2xl font-black mb-6">
                                Why Visit Our Office?
                            </h3>
                            <div className="space-y-4">
                                {officeFeatures.map((feature, idx) => (
                                    <div
                                        key={idx}
                                        className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-md rounded-xl hover:bg-white/20 transition-all"
                                    >
                                        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                                            <feature.icon size={24} />
                                        </div>
                                        <span className="font-semibold">{feature.text}</span>
                                    </div>
                                ))}
                            </div>

                            <button className="w-full mt-6 py-3 bg-white text-[#3B2B9A] rounded-xl font-bold hover:shadow-lg transition-all hover:scale-[1.02]">
                                Schedule a Visit
                            </button>
                        </div>
                        {/* Social Media */}
                        {/* <div className="bg-white rounded-3xl shadow-2xl p-8 border border-slate-100">
                            <h3 className="text-2xl font-black text-slate-800 mb-4">Connect With Us</h3>
                            <p className="text-slate-600 mb-6">Follow us on social media for latest updates and properties</p>

                            <div className="grid grid-cols-2 gap-4">
                            </div>
                        </div> */}
                        {/* Social Media */}{" "}
                        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-slate-100">
                            {" "}
                            <h3 className="text-2xl font-black text-slate-800 mb-4">
                                Connect With Us
                            </h3>{" "}
                            <p className="text-slate-600 mb-6">
                                Follow us on social media for latest updates and properties
                            </p>{" "}
                            <div className="grid grid-cols-2 gap-4">
                                {" "}
                                <a
                                    href="https://www.facebook.com/profile.php?id=61583681855346"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-all group"
                                >
                                    {" "}
                                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                        {" "}
                                        <FaFacebookF className="text-white" size={20} />{" "}
                                    </div>{" "}
                                    <div>
                                        {" "}
                                        <div className="font-bold text-slate-800">
                                            Facebook
                                        </div>{" "}
                                        <div className="text-xs text-slate-600">Follow us</div>{" "}
                                    </div>{" "}
                                </a>{" "}
                                <a
                                    href="https://www.instagram.com/landmarksrealty_?igsh=a3UzY2dwdHc3bzQ1"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 p-4 bg-pink-50 hover:bg-pink-100 rounded-xl transition-all group"
                                >
                                    {" "}
                                    <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                        {" "}
                                        <FaInstagram className="text-white" size={20} />{" "}
                                    </div>{" "}
                                    <div>
                                        {" "}
                                        <div className="font-bold text-slate-800">
                                            Instagram
                                        </div>{" "}
                                        <div className="text-xs text-slate-600">Follow us</div>{" "}
                                    </div>{" "}
                                </a>{" "}
                                <a
                                    href="https://www.linkedin.com/company/landsmarks-realty/?viewAsMember=true"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-all group"
                                >
                                    {" "}
                                    <div className="w-12 h-12 bg-blue-700 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                        {" "}
                                        <FaLinkedinIn className="text-white" size={20} />{" "}
                                    </div>{" "}
                                    <div>
                                        {" "}
                                        <div className="font-bold text-slate-800">
                                            LinkedIn
                                        </div>{" "}
                                        <div className="text-xs text-slate-600">Connect</div>{" "}
                                    </div>{" "}
                                </a>{" "}
                                <a
                                    href="https://wa.me/919319219252"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 p-4 bg-green-50 hover:bg-green-100 rounded-xl transition-all group"
                                >
                                    {" "}
                                    <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                                        {" "}
                                        <FaWhatsapp className="text-white" size={20} />{" "}
                                    </div>{" "}
                                    <div>
                                        {" "}
                                        <div className="font-bold text-slate-800">
                                            WhatsApp
                                        </div>{" "}
                                        <div className="text-xs text-slate-600">Chat now</div>{" "}
                                    </div>{" "}
                                </a>{" "}
                            </div>{" "}
                        </div>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <Footer />

            <style jsx>{`
                @keyframes blob {
                    0%, 100% { transform: translate(0, 0) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                }
                .animate-blob {
                    animation: blob 7s infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out;
                }
            `}</style>
        </div>
    );
}
