import React, { useState } from 'react';
import { ChevronDown, Building2, FileText, Users, AlertCircle, Shield, Clock, CheckCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Link } from 'react-router-dom';


export default function TermsAndConditions() {
    const [expandedSection, setExpandedSection] = useState(null);
    const [readProgress, setReadProgress] = useState(0);

    React.useEffect(() => {
        const handleScroll = () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight - windowHeight;
            const scrolled = window.scrollY;
            const progress = (scrolled / documentHeight) * 100;
            setReadProgress(progress);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const sections = [
        {
            id: 'about',
            title: 'About Landmarks Realty',
            icon: Building2,
            color: 'from-blue-500 to-cyan-500',
            content: `Landmarks Realty was established on 19 January 2022 as a real estate consulting and advisory firm. Our role is to guide homebuyers, investors, and property searchers with informed guidance on residential and commercial real estate. We focus on helping clients understand market dynamics, available options, and procedural aspects of property transactions. While we provide structured guidance and market insights, the final decision regarding any property purchase, sale, lease, or investment remains entirely with the client.`
        },
        {
            id: 'information',
            title: 'Nature of Information Shared',
            icon: FileText,
            color: 'from-purple-500 to-pink-500',
            content: `All property details, pricing information, project specifications, and market observations shared by Landmarks Realty are based on data available at the time from developers, property owners, public records, and market sources. Real estate is subject to frequent changes due to market conditions, regulatory updates, and developer revisions. For this reason, we do not guarantee the absolute accuracy or future validity of any information and encourage clients to independently verify important details before making commitments.`
        },
        {
            id: 'responsibilities',
            title: 'Client Responsibilities',
            icon: Users,
            color: 'from-green-500 to-emerald-500',
            content: `Effective consultation depends on accurate communication. Clients are expected to share complete and truthful information regarding their requirements, financial planning, preferences, and documentation. The guidance provided by Landmarks Realty is according to these inputs and prevailing market conditions. We are not responsible for outcomes resulting from incomplete, incorrect, or misleading information shared by the client at any stage of engagement.`
        },
        {
            id: 'third-party',
            title: 'Third-Party Involvement',
            icon: Users,
            color: 'from-orange-500 to-red-500',
            content: `As part of the consultation process, Landmarks Realty may assist in connecting clients with developers, property owners, banks, legal professionals, or other service providers. While we facilitate coordination, we do not control or manage the actions, commitments, approvals, construction progress, possession timelines, or representations made by third parties. Any agreement or transaction entered into with such parties is an independent decision taken by the client.`
        },
        {
            id: 'fees',
            title: 'Fees & Compensation',
            icon: FileText,
            color: 'from-yellow-500 to-orange-500',
            content: `Any consultancy charges, brokerage, or professional fees applicable to our services are communicated clearly before engagement. In certain cases, Landmarks Realty may receive compensation from developers or associated partners. This does not prevent us from sharing available project information or assisting clients with market understanding based on accessible data.`
        },
        {
            id: 'disclaimer',
            title: 'Important Disclaimer',
            icon: AlertCircle,
            color: 'from-red-500 to-rose-500',
            content: `Landmarks Realty acts solely as a real estate consulting and advisory firm and does not own, develop, sell, or directly transact in any property unless expressly stated in writing. All property-related information is shared based on details received from third parties and may change without prior notice. We do not guarantee accuracy or completeness of information and shall not be held responsible for discrepancies. The company does not provide legal, financial, taxation, or investment advice. Users are advised to seek independent professional guidance before making any property-related decision.`
        },
        {
            id: 'liability',
            title: 'Limitation of Liability',
            icon: Shield,
            color: 'from-indigo-500 to-purple-500',
            content: `Landmarks Realty shall not be held liable for any direct or indirect loss, financial impact, or outcome arising from property transactions, market fluctuations, regulatory changes, project delays, or actions taken by third parties. We do not guarantee investment returns, appreciation, possession timelines, or regulatory approvals.`
        },
        {
            id: 'updates',
            title: 'Updates & Modifications',
            icon: Clock,
            color: 'from-teal-500 to-cyan-500',
            content: `Landmarks Realty reserves the right to revise or update these Terms and Conditions at any time to reflect operational or regulatory changes. Continued use of our services after such updates indicates acceptance of the revised terms.`
        }
    ];

    const toggleSection = (id) => {
        setExpandedSection(expandedSection === id ? null : id);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            <Navbar />

            <div className="pt-20">
                {/* Header */}
                <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
                    <div className="absolute inset-0 bg-black opacity-10"></div>
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"></div>
                    </div>

                    <div className="relative max-w-6xl mx-auto px-6 py-16">
                        <div className="flex items-center justify-center mb-6">
                            <Building2 className="w-16 h-16 mr-4" />
                        </div>
                        <h1 className="text-5xl font-bold text-center mb-4">Terms & Conditions</h1>
                        <p className="text-xl text-center text-blue-100 max-w-3xl mx-auto">
                            Welcome to Landmarks Realty. Please review our terms to understand our services and your rights.
                        </p>
                        <div className="flex justify-center mt-8">
                            <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3 text-sm">
                                Established: January 19, 2022
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-5xl mx-auto px-6 py-12">
                    {/* Welcome Message */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100">
                        <div className="flex items-start">
                            <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mr-4">
                                <CheckCircle className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 mb-3">Agreement to Terms</h2>
                                <p className="text-gray-600 leading-relaxed">
                                    By accessing our website, communicating with our team, or engaging with us for any property-related consultation, you agree to the terms and conditions outlined below. These terms are written to create clarity, protect all parties involved, and establish a transparent professional relationship from the first interaction onward.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Expandable Sections */}
                    <div className="space-y-4">
                        {sections.map((section, index) => {
                            const Icon = section.icon;
                            const isExpanded = expandedSection === section.id;

                            return (
                                <div
                                    key={section.id}
                                    className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-xl"
                                    style={{
                                        animation: `slideIn 0.5s ease-out ${index * 0.1}s both`
                                    }}
                                >
                                    <button
                                        onClick={() => toggleSection(section.id)}
                                        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                                    >
                                        <div className="flex items-center flex-1">
                                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${section.color} flex items-center justify-center mr-4 transform transition-transform ${isExpanded ? 'scale-110' : ''}`}>
                                                <Icon className="w-6 h-6 text-white" />
                                            </div>
                                            <h3 className="text-lg font-semibold text-gray-800">{section.title}</h3>
                                        </div>
                                        <ChevronDown
                                            className={`w-5 h-5 text-gray-400 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                                        />
                                    </button>

                                    <div
                                        className={`overflow-hidden transition-all duration-300 ${isExpanded ? 'max-h-96' : 'max-h-0'}`}
                                    >
                                        <div className="px-6 pb-6 pt-2">
                                            <div className={`h-1 w-20 rounded-full bg-gradient-to-r ${section.color} mb-4`}></div>
                                            <p className="text-gray-600 leading-relaxed">{section.content}</p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Intellectual Property Section */}
                    <div className="mt-8 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl shadow-lg p-8 border border-amber-200">
                        <div className="flex items-start">
                            <Shield className="w-8 h-8 text-amber-600 mr-4 flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3">Intellectual Property & Content Usage</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    All content, written material, branding elements, visuals, and advisory documentation shared by Landmarks Realty are the property of the company. These materials are protected under applicable intellectual property laws and may not be reproduced, distributed, or used for commercial purposes without prior written permission.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className="mt-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 text-white text-center">
                        <h3 className="text-2xl font-bold mb-4">Questions or Clarifications?</h3>
                        <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                            If you have questions or require clarification regarding any aspect of these terms, we encourage you to connect with us directly. Our intent is to maintain transparency, clarity, and responsible advisory throughout every engagement.
                        </p>
                        <Link to="/contact">
                            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-colors shadow-lg">
                                Contact Us
                            </button>
                        </Link>
                    </div>

                </div>

                {/* Footer */}
                <Footer />

            </div>

            <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    );
}