import logo from "../assets/logo.png";
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";


export default function Navbar() {
    const [mobileNav, setMobileNav] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Check if we're on the landing page
    const isLandingPage = location.pathname === "/";

    // Smooth scroll function for landing page sections
    const handleSectionClick = (e, sectionId) => {
        e.preventDefault();

        if (isLandingPage) {
            // If already on landing page, just scroll
            const element = document.querySelector(sectionId);
            if (element) {
                const offset = 90;
                const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        } else {
            // If on another page, navigate to landing page with hash
            navigate(`/${sectionId}`);
        }

        setMobileNav(false);
    };

    // Handle page navigation
    const handlePageClick = (path) => {
        navigate(path);
        setMobileNav(false);
    };

    return (
        <nav
            id="main-nav"
            className="fixed w-full z-50 top-0 left-0 transition-all duration-300 backdrop-blur-xl bg-white/80 shadow-md"
            aria-label="Main Navigation"
        >
            <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">

                {/* LEFT — LOGO */}
                <div className="flex items-center cursor-pointer" onClick={() => handlePageClick("/")}>
                    <img
                        src={logo}
                        alt="Landmarks Realty"
                        className="h-14 w-auto transition-all duration-300 hover:scale-[1.05]"
                    />
                </div>

                {/* CENTER — NAV LINKS */}
                <div className="hidden lg:flex items-center gap-10 text-[15px] font-semibold tracking-wide">
                    {isLandingPage ? (
                        // Show section links when on landing page
                        <>
                            <a href="#home" onClick={(e) => handleSectionClick(e, "#home")} className="hover:text-[#D83B29] transition duration-200">Home</a>
                            <a href="#about" onClick={(e) => handleSectionClick(e, "#about")} className="hover:text-[#D83B29] transition duration-200">About</a>
                            <a href="#properties" onClick={(e) => handleSectionClick(e, "#properties")} className="hover:text-[#D83B29] transition duration-200">Properties</a>
                            <a href="#services" onClick={(e) => handleSectionClick(e, "#services")} className="hover:text-[#D83B29] transition duration-200">Services</a>
                            <button onClick={() => handlePageClick("/blog")} className="hover:text-[#D83B29] transition duration-200">Blog</button>
                            <button onClick={() => handlePageClick("/privacy-policy")} className="hover:text-[#D83B29] transition duration-200">Privacy Policy</button>
                            <button onClick={() => handlePageClick("/terms-conditions")} className="hover:text-[#D83B29] transition duration-200">Terms & Conditions</button>
                        </>
                    ) : (
                        // Show page links when on other pages
                        <>
                            <button onClick={() => handlePageClick("/")} className="hover:text-[#D83B29] transition duration-200">Home</button>
                            <button onClick={() => handlePageClick("/blog")} className={`hover:text-[#D83B29] transition duration-200 ${location.pathname === "/blog" ? "text-[#D83B29]" : ""}`}>Blog</button>
                            <button onClick={() => handlePageClick("/privacy-policy")} className={`hover:text-[#D83B29] transition duration-200 ${location.pathname === "/privacy-policy" ? "text-[#D83B29]" : ""}`}>Privacy Policy</button>
                            <button onClick={() => handlePageClick("/terms-conditions")} className={`hover:text-[#D83B29] transition duration-200 ${location.pathname === "/terms-conditions" ? "text-[#D83B29]" : ""}`}>Terms & Conditions</button>

                        </>
                    )}
                </div>

                {/* RIGHT — CONTACT BUTTON */}
                <div className="hidden lg:flex">
                    <Link
                        to="/contact"
                        className="px-6 py-2 rounded-full bg-gradient-to-r from-[#8B1E1E] to-[#D83B29] text-white shadow-lg hover:brightness-110 transition-all duration-300"
                    >
                        Contact
                    </Link>
                </div>

                {/* MOBILE MENU BUTTON */}
                <div className="lg:hidden">
                    <button
                        onClick={() => setMobileNav(v => !v)}
                        aria-label="Toggle menu"
                        className="p-2 rounded-md border border-slate-300 bg-white shadow-sm"
                    >
                        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                            <path d="M4 7h16M4 12h16M4 17h16"
                                stroke="#1a1a1a"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </button>
                </div>

            </div>

            {/* Mobile Dropdown */}
            {mobileNav && (
                <div className="lg:hidden bg-white/95 border-t border-slate-200 shadow-inner">
                    <div className="px-6 py-5 flex flex-col gap-3 text-[17px] font-medium">
                        {isLandingPage ? (
                            // Show section links when on landing page
                            <>
                                <a href="#home" onClick={(e) => handleSectionClick(e, "#home")} className="py-2 border-b">Home</a>
                                <a href="#about" onClick={(e) => handleSectionClick(e, "#about")} className="py-2 border-b">About</a>
                                <a href="#properties" onClick={(e) => handleSectionClick(e, "#properties")} className="py-2 border-b">Properties</a>
                                <a href="#services" onClick={(e) => handleSectionClick(e, "#services")} className="py-2 border-b">Services</a>
                                <button onClick={() => handlePageClick("/blog")} className="py-2 border-b text-left">Blog</button>
                                <button onClick={() => handlePageClick("/privacy-policy")} className="py-2 border-b text-left">Privacy Policy</button>
                            </>
                        ) : (
                            // Show page links when on other pages
                            <>
                                <button onClick={() => handlePageClick("/")} className="py-2 border-b text-left">Home</button>
                                <button onClick={() => handlePageClick("/blog")} className="py-2 border-b text-left">Blog</button>
                                <button onClick={() => handlePageClick("/privacy-policy")} className="py-2 border-b text-left">Privacy Policy</button>
                            </>
                        )}

                        <Link
                            to="/contact"
                            // onClick={() => setMobileNav(false)}
                            className="mt-3 py-3 rounded-lg bg-[#D83B29] text-white shadow-md hover:bg-[#b92f20] transition text-center"
                        >
                            Contact
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}