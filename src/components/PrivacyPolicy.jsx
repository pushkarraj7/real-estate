import React, { useState, useEffect } from 'react';
import { Shield, Lock, Eye, FileText, Mail, Phone, MapPin, ChevronDown, ChevronUp, Check } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

// Accordion Section Component
function AccordionSection({ icon: Icon, title, children, defaultOpen = false }) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div className="mb-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-8 py-6 flex items-center justify-between bg-gradient-to-r from-slate-50 to-white hover:from-slate-100 hover:to-slate-50 transition-all duration-300"
            >
                <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-[#8B1E1E] to-[#D83B29] text-white shadow-lg">
                        <Icon size={24} />
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800">{title}</h2>
                </div>
                {isOpen ? <ChevronUp className="text-[#D83B29]" size={28} /> : <ChevronDown className="text-slate-400" size={28} />}
            </button>

            <div className={`transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="px-8 py-6 text-slate-600 leading-relaxed space-y-4">
                    {children}
                </div>
            </div>
        </div>
    );
}

// Main Privacy Policy Component
export default function PrivacyPolicy() {
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const features = [
        { icon: Shield, text: "Your data is encrypted and secure" },
        { icon: Lock, text: "We never sell your information" },
        { icon: Eye, text: "Complete transparency in data usage" },
        { icon: Check, text: "GDPR & CCPA compliant" }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
            <Navbar />

            {/* Hero Section */}
            <div className="pt-32 pb-20 px-6 bg-gradient-to-br from-[#8B1E1E] via-[#D83B29] to-[#ff6b5a] relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                </div>

                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <div className="inline-block p-4 bg-white/20 backdrop-blur-lg rounded-2xl mb-6 shadow-xl">
                        <Shield size={64} className="text-white mx-auto" />
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                        Privacy Policy
                    </h1>
                    <p className="text-xl md:text-2xl text-white/90 font-light">
                        Your privacy is our priority. Learn how we protect your data.
                    </p>
                    <div className="mt-8 text-white/80 text-sm">
                        Last Updated: December 10, 2025
                    </div>
                </div>
            </div>

            {/* Trust Badges */}
            <div className="max-w-6xl mx-auto px-6 -mt-12 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-100"
                        >
                            <feature.icon className="text-[#D83B29] mb-3" size={32} />
                            <p className="text-slate-700 font-semibold text-sm">{feature.text}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-5xl mx-auto px-6 py-16">

                {/* Quick Summary Card */}
                <div className="mb-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 shadow-lg border border-blue-100">
                    <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                        <FileText className="text-blue-600" size={28} />
                        Quick Summary
                    </h2>
                    <p className="text-slate-600 leading-relaxed">
                        At Landmarks Realty, we collect only the information necessary to provide you with exceptional real estate services. We use industry-standard security measures to protect your data and will never sell your personal information to third parties. You have full control over your data and can request access, correction, or deletion at any time.
                    </p>
                </div>

                {/* Accordion Sections */}
                <AccordionSection icon={FileText} title="1. Information We Collect" defaultOpen={true}>
                    <p className="font-semibold text-slate-700 mb-3">We collect the following types of information:</p>

                    <div className="bg-slate-50 rounded-xl p-6 mb-4">
                        <h3 className="font-bold text-slate-800 mb-3">Personal Information:</h3>
                        <ul className="space-y-2 ml-6">
                            <li className="flex items-start gap-2">
                                <span className="text-[#D83B29] mt-1">•</span>
                                <span>Name, email address, phone number, and mailing address</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-[#D83B29] mt-1">•</span>
                                <span>Property preferences and search criteria</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-[#D83B29] mt-1">•</span>
                                <span>Financial information relevant to property transactions</span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-6">
                        <h3 className="font-bold text-slate-800 mb-3">Technical Information:</h3>
                        <ul className="space-y-2 ml-6">
                            <li className="flex items-start gap-2">
                                <span className="text-[#D83B29] mt-1">•</span>
                                <span>IP address, browser type, and device information</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-[#D83B29] mt-1">•</span>
                                <span>Cookies and usage data to improve your experience</span>
                            </li>
                        </ul>
                    </div>
                </AccordionSection>

                <AccordionSection icon={Eye} title="2. How We Use Your Information">
                    <p className="mb-4">We use your information to:</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-5 border border-slate-200">
                            <Check className="text-green-600 mb-2" size={20} />
                            <p className="font-semibold text-slate-800">Provide Services</p>
                            <p className="text-sm text-slate-600 mt-1">Connect you with properties and agents</p>
                        </div>
                        <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-5 border border-slate-200">
                            <Check className="text-green-600 mb-2" size={20} />
                            <p className="font-semibold text-slate-800">Communication</p>
                            <p className="text-sm text-slate-600 mt-1">Send updates and respond to inquiries</p>
                        </div>
                        <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-5 border border-slate-200">
                            <Check className="text-green-600 mb-2" size={20} />
                            <p className="font-semibold text-slate-800">Personalization</p>
                            <p className="text-sm text-slate-600 mt-1">Tailor recommendations to your needs</p>
                        </div>
                        <div className="bg-gradient-to-br from-slate-50 to-white rounded-xl p-5 border border-slate-200">
                            <Check className="text-green-600 mb-2" size={20} />
                            <p className="font-semibold text-slate-800">Security</p>
                            <p className="text-sm text-slate-600 mt-1">Prevent fraud and ensure safety</p>
                        </div>
                    </div>
                </AccordionSection>

                <AccordionSection icon={Lock} title="3. Data Security & Protection">
                    <p className="mb-4">Your security is our top priority. We implement comprehensive measures including:</p>

                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 mb-4 border border-green-200">
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <div className="mt-1 p-1 bg-green-600 rounded-full">
                                    <Check size={14} className="text-white" />
                                </div>
                                <span><strong>SSL Encryption:</strong> All data transmitted through our website is encrypted using industry-standard SSL technology</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1 p-1 bg-green-600 rounded-full">
                                    <Check size={14} className="text-white" />
                                </div>
                                <span><strong>Secure Servers:</strong> Your information is stored on secure servers with restricted access</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1 p-1 bg-green-600 rounded-full">
                                    <Check size={14} className="text-white" />
                                </div>
                                <span><strong>Regular Audits:</strong> We conduct regular security audits and updates to protect against vulnerabilities</span>
                            </li>
                        </ul>
                    </div>
                </AccordionSection>

                <AccordionSection icon={Shield} title="4. Your Privacy Rights">
                    <p className="mb-4">You have the right to:</p>

                    <div className="space-y-3">
                        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border-l-4 border-[#D83B29]">
                            <span className="font-bold text-[#D83B29]">→</span>
                            <div>
                                <p className="font-semibold text-slate-800">Access Your Data</p>
                                <p className="text-sm text-slate-600">Request a copy of all personal information we hold about you</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border-l-4 border-[#D83B29]">
                            <span className="font-bold text-[#D83B29]">→</span>
                            <div>
                                <p className="font-semibold text-slate-800">Correct Information</p>
                                <p className="text-sm text-slate-600">Update or correct any inaccurate personal data</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border-l-4 border-[#D83B29]">
                            <span className="font-bold text-[#D83B29]">→</span>
                            <div>
                                <p className="font-semibold text-slate-800">Delete Your Data</p>
                                <p className="text-sm text-slate-600">Request deletion of your personal information from our systems</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg border-l-4 border-[#D83B29]">
                            <span className="font-bold text-[#D83B29]">→</span>
                            <div>
                                <p className="font-semibold text-slate-800">Opt-Out of Marketing</p>
                                <p className="text-sm text-slate-600">Unsubscribe from promotional communications at any time</p>
                            </div>
                        </div>
                    </div>
                </AccordionSection>

                <AccordionSection icon={FileText} title="5. Cookies & Tracking">
                    <p className="mb-4">We use cookies to enhance your browsing experience. These include:</p>

                    <div className="grid gap-4">
                        <div className="bg-amber-50 rounded-xl p-5 border border-amber-200">
                            <h4 className="font-bold text-slate-800 mb-2">Essential Cookies</h4>
                            <p className="text-slate-600 text-sm">Required for the website to function properly. These cannot be disabled.</p>
                        </div>
                        <div className="bg-purple-50 rounded-xl p-5 border border-purple-200">
                            <h4 className="font-bold text-slate-800 mb-2">Analytics Cookies</h4>
                            <p className="text-slate-600 text-sm">Help us understand how visitors interact with our website to improve functionality.</p>
                        </div>
                        <div className="bg-pink-50 rounded-xl p-5 border border-pink-200">
                            <h4 className="font-bold text-slate-800 mb-2">Marketing Cookies</h4>
                            <p className="text-slate-600 text-sm">Used to deliver personalized advertisements relevant to your interests.</p>
                        </div>
                    </div>

                    <p className="mt-4 text-sm text-slate-600">You can manage cookie preferences through your browser settings.</p>
                </AccordionSection>

                <AccordionSection icon={Mail} title="6. Third-Party Sharing">
                    <p className="mb-4">We may share your information with:</p>

                    <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                        <div>
                            <h4 className="font-semibold text-slate-800 mb-2">Service Providers</h4>
                            <p className="text-slate-600 text-sm">Trusted partners who assist in operating our website and conducting business (e.g., payment processors, email services)</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-800 mb-2">Legal Requirements</h4>
                            <p className="text-slate-600 text-sm">When required by law or to protect our rights and safety</p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-800 mb-2">Business Transfers</h4>
                            <p className="text-slate-600 text-sm">In the event of a merger, acquisition, or sale of assets</p>
                        </div>
                    </div>

                    <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-xl">
                        <p className="text-red-800 font-semibold">We will NEVER sell your personal information to third parties for marketing purposes.</p>
                    </div>
                </AccordionSection>

                {/* Contact Section */}
                <div className="mt-12 bg-gradient-to-br from-[#8B1E1E] to-[#D83B29] rounded-2xl p-8 md:p-12 text-white shadow-2xl">
                    <h2 className="text-3xl font-bold mb-6 text-center">Questions About Your Privacy?</h2>
                    <p className="text-center mb-8 text-white/90 text-lg">We're here to help. Contact our privacy team anytime.</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300">
                            <Mail className="mx-auto mb-3" size={32} />
                            <p className="font-semibold mb-1">Email Us</p>
                            <p className="text-sm text-white/80">Info@landmarksrealty.in</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300">
                            <Phone className="mx-auto mb-3" size={32} />
                            <p className="font-semibold mb-1">Call Us</p>
                            <p className="text-sm text-white/80">+91 93192 19252</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-300">
                            <MapPin className="mx-auto mb-3" size={32} />
                            <p className="font-semibold mb-1">Visit Us</p>
                            <p className="text-sm text-white/80">G-35, First Floor, Sector 3, Noida, Uttar Pradesh – 201301, India</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <Footer />
        </div>
    );
}