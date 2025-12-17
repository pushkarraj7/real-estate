import React, { useEffect, useRef, useState, } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger, ScrollToPlugin } from "gsap/all";
import AOS from "aos";
import "aos/dist/aos.css";
import whitelogo from "../assets/white_logo.png";
import bg from "../assets/bg.png";
import profile from "../assets/profile.webp"
import { HiCheck, HiFlag, HiLightningBolt } from "react-icons/hi";
import { FaBuilding, FaHome, FaStore, FaTree, FaBriefcase, FaCrown, FaQuoteLeft, FaStar } from "react-icons/fa";
import { FaEye, FaBed, FaBath, FaRulerCombined, FaSwimmingPool } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import { LuArrowUpRight } from "react-icons/lu";
import { HiEye } from "react-icons/hi"; // Using react-icons, unique icon
import { FiArrowRight } from "react-icons/fi";

import Navbar from "./Navbar"
import Footer from "./Footer";


gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function LandingPage() {
    const heroRef = useRef(null);
    const logoRef = useRef(null);
    const [contactOpen, setContactOpen] = useState(false);

    const [interestOpen, setInterestOpen] = useState(false);
    const [interest, setInterest] = useState("I'm interested in");

    const location = useLocation();

    // Add this useEffect to handle hash navigation from other pages
    useEffect(() => {
        if (location.hash) {
            setTimeout(() => {
                const element = document.querySelector(location.hash);
                if (element) {
                    const offset = 90;
                    const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
            }, 100);
        }
    }, [location]);


    useEffect(() => {
        AOS.init({ duration: 800, once: true });

        // Contact modal auto-open after 2 seconds
        const t = setTimeout(() => setContactOpen(true), 2000);
        return () => clearTimeout(t);
    }, []);

    useEffect(() => {
        const el = heroRef.current;
        if (!el) return;

        // Parallax hero image and subtle floating animations
        gsap.to(el.querySelectorAll(".hero-float"), {
            yPercent: -8,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            stagger: 0.35,
            duration: 4,
        });

        // Hero background parallax on scroll
        gsap.to(el, {
            backgroundPosition: "50% 30%",
            ease: "none",
            scrollTrigger: {
                trigger: el,
                scrub: 0.6,
            },
        });

        // Stagger-in for featured property cards
        gsap.from(".property-card", {
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.12,
            scrollTrigger: {
                trigger: ".featured-section",
                start: "top 80%",
            },
        });

        // Small navbar color change on scroll
        const nav = document.getElementById("main-nav");
        ScrollTrigger.create({
            start: "top -80",
            onEnter: () => nav.classList.add("backdrop-blur-md", "bg-white/60", "shadow-sm"),
            onLeaveBack: () => nav.classList.remove("backdrop-blur-md", "bg-white/60", "shadow-sm"),
        });
    }, []);

    const properties = [
        {
            id: 1,
            title: "Modern Family Villa",
            location: "Bandra West, Mumbai",
            price: "₹ 6.5 Cr",
            image: "/assets/bg.png",
            beds: 4,
            baths: 3,
            area: 3200,
        },
        {
            id: 2,
            title: "Skyline Apartment",
            location: "Lower Parel, Mumbai",
            price: "₹ 2.1 Cr",
            image: "/assets/bg.png",
            beds: 2,
            baths: 2,
            area: 980,
        },
        {
            id: 3,
            title: "Seaside Luxury Villa",
            location: "Goa",
            price: "₹ 9.2 Cr",
            image: "/assets/bg.png",
            beds: 5,
            baths: 5,
            area: 5000,
        },
    ];

    const testimonials = [
        {
            id: 1,
            name: "Priya Rao",
            loc: "Mumbai",
            text: "Landmarks Realty found us our dream home — professional and transparent throughout.",
        },
        {
            id: 2,
            name: "Amit Shah",
            loc: "Pune",
            text: "Excellent service, fast responses and great negotiation support.",
        },
    ];

    function handleContactSubmit(e) {
        e.preventDefault();
        const fd = new FormData(e.target);
        // Replace with real submit flow
        alert(`Thanks ${fd.get("name")}! We'll contact you soon.`);
        setContactOpen(false);
        e.target.reset();
    }

    useEffect(() => {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener("click", function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute("href"));
                if (!target) return;

                const offset = 90;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;

                gsap.to(window, {
                    duration: 3.5,   // 🔥 Ultra-smooth slow scroll (increase to 3 or 4 for SUPER slow)
                    scrollTo: top,
                    ease: "power4.out", // 🔥 buttery smooth easing
                });
            });
        });
    }, []);

    return (
        <div className="min-h-screen font-sans text-slate-800 overflow-x-hidden">
            {/* NAVBAR */}
            <Navbar />

            {/* HERO */}
            <header
                id="home"
                ref={heroRef}
                className="relative h-[78vh] md:h-[90vh] bg-cover bg-center flex items-center"
                style={{
                    backgroundImage:
                        "linear-gradient(135deg, rgba(59,43,154,0.45), rgba(216,59,41,0.18)), url('/assets/hero.jpg')",
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/10 pointer-events-none"></div>

                <div className="mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-10">
                    <div className="w-full md:w-6/12 text-white">
                        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight drop-shadow-md">
                            Find Your{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B1E1E] to-[#D83B29]">
                                Perfect Property
                            </span>
                            <br /> With Landmarks Realty
                        </h1>

                        <p className="mt-4 text-lg md:text-lg max-w-xl opacity-90">
                            Premium properties, trusted advice. We guide you at every step — whether buying, selling, or renting.
                        </p>

                        <div className="mt-6 flex gap-3">

                            {/* Explore Properties Button — Shine + Lift */}
                            <a
                                href="#properties"
                                className="
            relative overflow-hidden group
            inline-flex items-center gap-2 px-6 py-3 
            rounded-full 
            text-white font-medium shadow-lg 
            bg-gradient-to-r from-[#3B2B9A] to-[#5A47D8]
            transition-all duration-300
            hover:shadow-2xl hover:-translate-y-1 hover:scale-[1.04]
        "
                            >
                                Explore Properties

                                <span
                                    className="
                absolute inset-0 bg-white/20 
                translate-x-[-120%]
                group-hover:translate-x-[120%]
                transition-all duration-700 ease-in-out
                skew-x-[45deg]
            "
                                ></span>
                            </a>


                            {/* Get Consultation Button — Glow + Lift */}
                            <button
                                onClick={() => setContactOpen(true)}
                                className="
            relative overflow-hidden group
            inline-flex items-center gap-2 px-6 py-3 
            rounded-full font-semibold
            border-2 border-[#3B2B9A]
            text-[#3B2B9A] 
            bg-white
            transition-all duration-300
            hover:bg-[#F5F4FF]
            hover:-translate-y-1 hover:scale-[1.04]
            hover:border-[#5A47D8]
            hover:shadow-xl
        "
                            >
                                Get Consultation

                                <span
                                    className="
                absolute inset-0 bg-[#3B2B9A]/10
                opacity-0
                group-hover:opacity-100
                transition-all duration-500 ease-in-out
            "
                                ></span>
                            </button>

                        </div>


                        {/* small features */}
                        <div className="mt-6 flex gap-4 flex-wrap">
                            <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">
                                Trusted Agents
                            </span>
                            <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">
                                Verified Listings
                            </span>
                            <span className="bg-white/10 text-white px-4 py-2 rounded-full text-sm">
                                Secure Process
                            </span>
                        </div>

                    </div>

                    <div className="w-full md:w-6/12 relative hero-float">
                        <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-white/5 p-1">
                            <img src={bg} alt="Showcase" className="w-full h-64 md:h-80 object-cover rounded-lg" />
                            <div className="p-4 bg-white/80 rounded-b-lg -mt-1">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-slate-800 font-semibold">Premium Sea View Apartment</h3>
                                        <p className="text-sm text-slate-600">From ₹ 3.9 Cr • 3 BHK • 1540 sq.ft</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-[#3B2B9A] font-bold">Featured</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* floating badges */}
                        <div className="absolute top-6 right-6 hidden md:block">
                            <div className="px-3 py-2 rounded-xl bg-white/90 shadow-md text-sm border border-slate-100">
                                Trusted by <strong>1200+</strong> clients
                            </div>
                        </div>
                    </div>

                </div>
            </header>

            {/* ABOUT */}
            <section id="about" className="mx-auto px-6 py-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* LEFT IMAGE */}
                    <div
                        data-aos="fade-right"
                        data-aos-duration="900"
                        className="relative"
                    >
                        <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-white/10 backdrop-blur-md p-1">
                            <img
                                src={bg}
                                alt="About"
                                className="rounded-2xl object-cover w-full h-96"
                            />
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute bottom-0 left-0 bg-gradient-to-r from-[#3B2B9A] to-[#5A47D8] text-white px-6 py-3 rounded-2xl shadow-lg">
                            <span className="font-semibold">10+ Years of Excellence</span>
                        </div>
                    </div>

                    {/* RIGHT CONTENT */}
                    <div data-aos="fade-left" data-aos-duration="900">
                        {/* <h2 className="text-4xl font-extrabold text-[#3B2B9A] leading-tight">
                            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#3B2B9A] to-[#5A47D8]">Landmarks Realty</span>
                        </h2> */}

                        {/* Heading */}
                        <h3
                            className="text-3xl font-bold text-[#3B2B9A] relative inline-block"
                            data-aos="fade-up"
                        >
                            About Landmarks Realty
                            <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-16 h-1 
                             bg-gradient-to-r from-[#3B2B9A] to-[#5A47D8] rounded-full"></span>
                        </h3>

                        <p className="mt-5 text-slate-700 leading-relaxed text-lg">
                            Landmarks Realty is a boutique real estate firm delivering high-end
                            residential and commercial property services across major Indian
                            metros. Our approach blends deep market knowledge, transparency,
                            and long-term client trust.
                        </p>

                        <div className="mt-8 flex items-start justify-start gap-10 flex-wrap">

                            {/* Feature List */}
                            <ul className="space-y-5 w-[300px]">

                                {/* 1 */}
                                <li className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D83B29] to-[#b92f20] 
            text-white grid place-items-center shadow-md">
                                        <HiCheck size={24} />
                                    </div>
                                    <div>
                                        <strong className="block text-lg">Trusted Advisors</strong>
                                        <span className="text-sm text-slate-600">Expert guidance at every step.</span>
                                    </div>
                                </li>

                                {/* 2 */}
                                <li className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3B2B9A] to-[#5A47D8] 
            text-white grid place-items-center shadow-md">
                                        <HiFlag size={24} />
                                    </div>
                                    <div>
                                        <strong className="block text-lg">Transparent Process</strong>
                                        <span className="text-sm text-slate-600">Clear pricing & documentation.</span>
                                    </div>
                                </li>

                                {/* 3 */}
                                <li className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6A34FF] to-[#3B2B9A] 
            text-white grid place-items-center shadow-md">
                                        <HiLightningBolt size={24} />
                                    </div>
                                    <div>
                                        <strong className="block text-lg">Fast & Secure Deals</strong>
                                        <span className="text-sm text-slate-600">Safe transactions & verified listings.</span>
                                    </div>
                                </li>

                            </ul>

                            {/* CTA Button */}
                            <div className="flex items-center self-center">
                                <a
                                    href="/about"
                                    className="
            relative overflow-hidden
            inline-flex items-center gap-2 group
            px-6 py-3 rounded-full
            border-2 border-[#3B2B9A]
            text-[#3B2B9A] font-semibold
            transition-all duration-300
        "
                                >
                                    {/* Background animation layer */}
                                    <span
                                        className="
        absolute inset-0 
        bg-gradient-to-r from-[#3B2B9A] to-[#5A47D8]
        -translate-x-full group-hover:translate-x-0
        transition-transform duration-500 ease-out
    "
                                    ></span>


                                    {/* Text + Icon (stays on top) */}
                                    <span className="relative z-10 flex items-center gap-2">
                                        <span className="group-hover:text-white transition-all duration-300">
                                            Know More
                                        </span>

                                        <FiArrowRight
                                            className="
                    text-lg
                    transition-all duration-300
                    group-hover:translate-x-1
                    group-hover:text-white
                "
                                        />
                                    </span>
                                </a>
                            </div>


                        </div>


                    </div>

                </div>
            </section>

            {/* FEATURED PROPERTIES */}
            <section id="properties" className="featured-section py-16 bg-slate-100">
                <div className="mx-auto px-6 lg:px-10">

                    {/* Header */}
                    <div className="flex items-center justify-between mb-10">
                        {/* <h2 className="text-3xl font-extrabold text-[#3B2B9A] tracking-tight">
                            Featured Listings
                        </h2> */}

                        {/* Heading */}
                        <h3
                            className="text-3xl font-bold text-[#3B2B9A] relative inline-block"
                            data-aos="fade-up"
                        >
                            Featured Listings
                            <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-16 h-1 
                             bg-gradient-to-r from-[#3B2B9A] to-[#5A47D8] rounded-full"></span>
                        </h3>


                        <button
                            className="
    relative overflow-hidden
    flex items-center gap-2 
    px-5 py-2 
    rounded-full 
    border border-[#D83B29] 
    text-[#D83B29] font-medium 
    transition-all duration-300
    group
  "
                        >
                            {/* Animated Gradient Background */}
                            <span
                                className="
      absolute inset-0 
      bg-gradient-to-r from-[#8B1E1E] to-[#D83B29]
      -translate-x-full 
      group-hover:translate-x-0
      transition-transform duration-500 ease-out
    "
                            ></span>

                            {/* Text */}
                            <span className="relative z-10 group-hover:text-white transition-all duration-300">
                                Request a viewing
                            </span>

                            {/* Icon */}
                            <span className="relative z-10 group-hover:text-white transition-all duration-300">
                                <HiEye className="inline-block w-5 h-5 mr-2" />
                            </span>

                        </button>

                    </div>

                    {/* Slider */}
                    <div className="snap-x snap-mandatory overflow-x-auto flex gap-8 py-4 no-scrollbar">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <article
                                key={i}
                                className="min-w-[340px] snap-center bg-white rounded-2xl shadow-lg overflow-hidden transition-all 
                               duration-300 hover:shadow-2xl hover:-translate-y-2"
                            >
                                {/* Image */}
                                <div className="relative h-52 group">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                                        style={{
                                            backgroundImage:
                                                "url('https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1200')",
                                        }}
                                    />

                                    {/* Glass Tag */}
                                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full backdrop-blur-md bg-white/40 
                                        text-[#3B2B9A] font-semibold text-sm shadow-sm">
                                        Premium
                                    </div>

                                    {/* View Button */}
                                    <button className="absolute bottom-4 right-4 p-2 bg-white/90 rounded-full shadow-lg
                                           hover:bg-white transition">
                                        <FaEye size={18} className="text-[#3B2B9A]" />
                                    </button>
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    <h3 className="font-semibold text-lg text-slate-800">
                                        Modern Villa in Goa
                                    </h3>

                                    <div className="mt-1 text-sm text-gray-600 flex gap-4 items-center">
                                        <span className="flex items-center gap-1">
                                            <FaBed /> 4
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FaBath /> 3
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <FaRulerCombined /> 3500 sqft
                                        </span>
                                    </div>

                                    <div className="mt-4 flex items-center justify-between">
                                        <div className="text-sm text-gray-500 flex items-center gap-2">
                                            <FaSwimmingPool /> Private Pool • Sea View
                                        </div>

                                        <div className="text-[#D83B29] font-bold text-lg">₹4.2 Cr</div>
                                    </div>

                                    <button
                                        className="
    mt-4 w-full py-2 rounded-xl relative overflow-hidden
    bg-gradient-to-r from-[#3B2B9A] to-[#5A47D8]
    backdrop-blur-md backdrop-saturate-150 
    border border-white/30 
    text-white font-medium shadow-lg
    hover:from-[#3B2B9A] hover:to-[#5A47D8]
    hover:opacity-100
    transition-all duration-300
    group
  "
                                    >
                                        Enquire Now

                                        {/* Animated Shine Overlay */}
                                        <span
                                            className="
      absolute inset-0 bg-white/20
      -translate-x-[120%] 
      group-hover:translate-x-[120%]
      transition-all duration-700 ease-in-out
      skew-x-[45deg]
    "
                                        ></span>
                                    </button>

                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* WHAT ARE YOU LOOKING FOR */}
            <section id="services" className="mx-auto px-6 py-14">
                {/* <h3
                    className="text-3xl font-bold text-[#3B2B9A] drop-shadow-sm"
                    data-aos="fade-up"
                >
                    What Are You Looking For?
                </h3> */}

                {/* Heading */}
                <h3
                    className="text-3xl font-bold text-[#3B2B9A] relative inline-block"
                    data-aos="fade-up"
                >
                    What Are You Looking For?
                    <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-16 h-1 
                             bg-gradient-to-r from-[#3B2B9A] to-[#5A47D8] rounded-full"></span>
                </h3>

                <p
                    className="text-slate-600 mt-3"
                    data-aos="fade-up"
                    data-aos-delay="100"
                >
                    Choose a category to begin your search
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-5 mt-10">
                    {[
                        { name: "Apartment", icon: <FaBuilding /> },
                        { name: "Villa", icon: <FaHome /> },
                        { name: "Commercial", icon: <FaStore /> },
                        { name: "Plot / Land", icon: <FaTree /> },
                        { name: "Office", icon: <FaBriefcase /> },
                        { name: "Luxury Homes", icon: <FaCrown /> },
                    ].map((item, i) => (
                        <div
                            key={item.name}
                            data-aos="zoom-in"
                            data-aos-delay={i * 100}
                            className="group bg-white/80 backdrop-blur-xl 
                           rounded-2xl p-5 border border-slate-200 
                           text-center shadow-md 
                           hover:shadow-xl hover:-translate-y-2 
                           transition-all duration-300"
                        >
                            <div
                                className="h-14 w-14 mx-auto mb-3 rounded-full 
                               bg-gradient-to-br from-[#3B2B9A] to-[#5A47D8]
                               text-white grid place-items-center text-xl
                               shadow-md group-hover:scale-110 
                               transition-all duration-300"
                            >
                                {item.icon}
                            </div>

                            <div className="font-semibold text-sm text-slate-700">
                                {item.name}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="py-16 bg-slate-100">
                <div className="max-w-6xl mx-auto px-6 text-center">

                    {/* Heading */}
                    <h3
                        className="text-3xl font-bold text-[#3B2B9A] relative inline-block"
                        data-aos="fade-up"
                    >
                        What Clients Say
                        <span className="absolute left-1/2 -bottom-2 -translate-x-1/2 w-16 h-1 
                             bg-gradient-to-r from-[#3B2B9A] to-[#5A47D8] rounded-full"></span>
                    </h3>

                    <p
                        className="text-slate-600 mt-3"
                        data-aos="fade-up"
                        data-aos-delay="80"
                    >
                        Real stories from our valued clients
                    </p>

                    {/* Testimonials Grid */}
                    <div className="mt-12 grid md:grid-cols-2 gap-8">
                        {testimonials.map((t, i) => (
                            <blockquote
                                key={t.id}
                                data-aos="fade-up"
                                data-aos-delay={i * 150}
                                className="
        relative group
        bg-white/20 backdrop-blur-xl border border-white/30
        rounded-3xl p-8 shadow-2xl
        hover:-translate-y-3 hover:scale-[1.02] hover:rotate-1
        transition-transform duration-500
        overflow-hidden
      "
                            >
                                {/* Decorative Quote Icon */}
                                <FaQuoteLeft
                                    className="
    absolute top-1 left-2 text-[#3B2B9A]/20 text-4xl
    group-hover:text-[#5A47D8]/30 transform rotate-6
    transition-all duration-500
  "
                                />


                                {/* Gradient Accent Line */}
                                <span className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-[#3B2B9A] to-[#5A47D8] rounded-l-2xl"></span>

                                {/* User Info */}
                                <div className="flex items-center gap-4 relative z-10">
                                    <img
                                        src={profile}
                                        alt={t.name}
                                        className="h-16 w-16 rounded-full shadow-md object-cover ring-2 ring-white"
                                    />
                                    <div className="text-left">
                                        <strong className="block text-lg text-slate-900">{t.name}</strong>
                                        <small className="text-slate-500">{t.loc}</small>
                                    </div>
                                </div>

                                {/* Testimonial Text */}
                                <p className="mt-5 text-slate-900 leading-relaxed italic relative z-10">
                                    “{t.text}”
                                </p>

                                {/* Stars */}
                                <div className="flex gap-1 mt-4 text-[#FFD700] relative z-10">
                                    {Array.from({ length: 5 }).map((_, s) => (
                                        <FaStar key={s} className="transform group-hover:scale-110 transition-all duration-300" />
                                    ))}
                                </div>
                            </blockquote>
                        ))}
                    </div>

                </div>
            </section>

            {/* FOOTER */}
            {/* <footer className="relative bg-[#2D1F87]/90 text-white overflow-hidden rounded-t-3xl">

                <div className="absolute inset-0 bg-gradient-to-b from-[#3B2B9A]/60 to-[#1C1360] pointer-events-none rounded-t-3xl"></div>

                <div className="relative mx-auto px-6 md:px-12 py-16 grid md:grid-cols-4 gap-10">

                    <div data-aos="fade-up" className="relative group hover:-translate-y-1 hover:scale-[1.02] transition-transform duration-300">
                        <img src={whitelogo} alt="logo" className="h-12" />
                        <p className="mt-4 text-sm text-white/80 leading-relaxed">
                            Redefining premium real estate with trust, transparency & excellence.
                        </p>

                        <div className="mt-5 flex gap-3 flex-wrap">
                            <span className="px-3 py-1 bg-white/10 rounded-full text-xs tracking-wide hover:bg-gradient-to-r hover:from-[#3B2B9A] hover:to-[#5A47D8] transition-all cursor-pointer">
                                RERA Approved
                            </span>
                            <span className="px-3 py-1 bg-white/10 rounded-full text-xs tracking-wide hover:bg-gradient-to-r hover:from-[#3B2B9A] hover:to-[#5A47D8] transition-all cursor-pointer">
                                ISO Certified
                            </span>
                        </div>
                    </div>

                    <div data-aos="fade-up" data-aos-delay="100" className="relative group hover:-translate-y-1 hover:scale-[1.02] transition-transform duration-300">
                        <h4 className="font-semibold text-lg mb-3">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            {["About", "Featured Properties", "Blog", "Contact"].map((item, i) => (
                                <li key={i}>
                                    <a
                                        href={`/${item.toLowerCase().replace(/ /g, "")}`}
                                        className="text-white/80 hover:text-white transition-all inline-flex items-center gap-2 group"
                                    >
                                        <span className="text-[#FFD700] group-hover:translate-x-1 transition-transform">›</span> {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div data-aos="fade-up" data-aos-delay="150" className="relative group hover:-translate-y-1 hover:scale-[1.02] transition-transform duration-300">
                        <h4 className="font-semibold text-lg mb-3">Contact Us</h4>
                        <p className="mt-4 text-sm text-white/80 leading-relaxed">
                            info@landmarksrealty.in <br />
                            +91 93192 19252 <br />
                            G-35, First Floor, Sector 3, Noida, Uttar Pradesh – 201301, India
                        </p>

                        <div className="mt-4 flex flex-col gap-2 text-sm">
                            <a href="#" className="hover:text-white text-white/80 transition">Customer Support</a>
                            <a href="#" className="hover:text-white text-white/80 transition">Book Consultation</a>
                        </div>
                    </div>

                    <div data-aos="fade-up" data-aos-delay="200" className="relative group hover:-translate-y-1 hover:scale-[1.02] transition-transform duration-300">
                        <h4 className="font-semibold text-lg mb-3">Stay Updated</h4>
                        <p className="mt-3 text-sm text-white/80">
                            Subscribe to get new property launches & exclusive offers.
                        </p>

                        <div className="mt-4 flex items-center bg-white/10 backdrop-blur-sm rounded-xl p-1 border border-white/20 transition-all focus-within:ring-2 focus-within:ring-[#3B2B9A]">
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="flex-1 bg-transparent text-sm px-3 py-2 outline-none placeholder-white/60"
                            />
                            <button className="px-4 py-2 bg-gradient-to-r from-[#3B2B9A] to-[#5A47D8] rounded-lg font-semibold text-sm text-white hover:opacity-90 transition-all">
                                Join
                            </button>
                        </div>

                        <div className="flex gap-3 mt-6">
                            {[
                                { icon: <FaFacebookF />, link: "https://www.facebook.com/profile.php?id=61583681855346" },
                                { icon: <FaInstagram />, link: "https://www.instagram.com/landmarksrealty_?igsh=a3UzY2dwdHc3bzQ1" },
                                { icon: <FaLinkedinIn />, link: "https://www.linkedin.com/company/landsmarks-realty/?viewAsMember=true" },
                            ].map((item, i) => (
                                <a
                                    key={i}
                                    href={item.link}
                                    className="p-3 bg-white/10 backdrop-blur-md rounded-xl text-lg hover:bg-gradient-to-r hover:from-[#3B2B9A] hover:to-[#5A47D8] transition-all transform hover:scale-110"
                                >
                                    {item.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="relative border-t border-white/20 py-4 text-center text-sm text-white/70">
                    © {new Date().getFullYear()} Landmarks Realty — All Rights Reserved.
                </div>
            </footer> */}
            <Footer />

            {/* CONTACT MODAL */}
            {contactOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 opacity-100 transition-opacity duration-300"
                        onClick={() => setContactOpen(false)}
                    ></div>

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <form
                            onSubmit={handleContactSubmit}
                            className="
                                w-full max-w-xl 
                                bg-white/80 backdrop-blur-xl
                                shadow-[0_8px_30px_rgba(0,0,0,0.2)]
                                rounded-3xl border border-white/40
                                p-8 relative
                                animate-[fadeInScale_0.35s_ease-out]
                            "
                        >
                            {/* Close Button */}
                            <button
                                type="button"
                                aria-label="Close"
                                onClick={() => setContactOpen(false)}
                                className="
                                    absolute -top-3 -right-3
                                    bg-white backdrop-blur 
                                    text-gray-700
                                    shadow-md hover:shadow-lg
                                    w-9 h-9 flex items-center justify-center
                                    rounded-full border border-gray-200
                                    transition-all duration-300
                                    hover:scale-110 hover:rotate-90
                                "
                            >
                                ✕
                            </button>


                            {/* Title */}
                            <h3 className="text-2xl font-extrabold text-[#2D1B7E] tracking-tight">
                                Request a Callback
                            </h3>
                            <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                                Share your details and our team will call you within one business day.
                            </p>

                            {/* Inputs */}
                            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    required
                                    name="name"
                                    placeholder="Full name"
                                    className="
                            px-4 py-3 rounded-xl border border-gray-300 
                            bg-white/70 focus:bg-white
                            shadow-sm focus:shadow-md 
                            outline-none focus:border-[#D83B29]
                            transition-all
                        "
                                />

                                <input
                                    required
                                    type="email"
                                    name="email"
                                    placeholder="Email address"
                                    className="
                            px-4 py-3 rounded-xl border border-gray-300 
                            bg-white/70 focus:bg-white
                            shadow-sm focus:shadow-md 
                            outline-none focus:border-[#D83B29]
                            transition-all
                        "
                                />

                                <input
                                    required
                                    name="phone"
                                    placeholder="Phone"
                                    className="
                            px-4 py-3 rounded-xl border border-gray-300 
                            bg-white/70 focus:bg-white
                            shadow-sm focus:shadow-md 
                            outline-none focus:border-[#D83B29]
                            transition-all
                        "
                                />

                                <div className="relative" onClick={(e) => e.stopPropagation()} >
                                    <button
                                        type="button"
                                        onClick={() => setInterestOpen(!interestOpen)}
                                        className="border rounded-xl px-4 py-3 w-full flex items-center justify-between bg-white shadow-sm hover:shadow-md transition-all"
                                    >
                                        <span className={interest === "I'm interested in" ? "text-slate-400" : "text-slate-700"}>
                                            {interest}
                                        </span>

                                        <svg className={`w-4 h-4 transition-transform ${interestOpen ? "rotate-180" : ""}`}
                                            fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {interestOpen && (
                                        <div className="absolute left-0 right-0 mt-1 bg-white border rounded-lg shadow-xl z-50 overflow-hidden animate-fadeIn">
                                            {["Buying", "Selling", "Renting"].map((item) => (
                                                <div
                                                    key={item}
                                                    className="px-4 py-2 hover:bg-[#D83B29]/10 cursor-pointer text-slate-700"
                                                    onClick={() => {
                                                        setInterest(item);
                                                        setInterestOpen(false);
                                                    }}
                                                >
                                                    {item}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    <input type="hidden" name="interest" value={interest} />
                                </div>
                            </div>

                            <textarea
                                name="message"
                                rows="4"
                                placeholder="Message (optional)"
                                className="
                        w-full mt-4 px-4 py-3 
                        rounded-xl border border-gray-300 
                        bg-white/70 focus:bg-white
                        shadow-sm focus:shadow-md 
                        outline-none focus:border-[#D83B29]
                        transition-all
                    "
                            ></textarea>

                            {/* Footer */}
                            <div className="mt-6 flex items-center justify-between">
                                <button
                                    type="submit"
                                    className="
        relative overflow-hidden group
        px-6 py-3 rounded-xl text-white font-semibold
        bg-gradient-to-r from-[#8B1E1E] to-[#D83B29]
        shadow-lg hover:shadow-xl
        hover:brightness-105 transition-all duration-300
    "
                                >
                                    Submit Request

                                    <span
                                        className="
            absolute inset-0 bg-white/20
            translate-x-[-120%]
            group-hover:translate-x-[120%]
            transition-all duration-700 ease-in-out
            skew-x-[45deg]
        "
                                    ></span>
                                </button>


                                <small className="text-gray-600">We respect your privacy.</small>
                            </div>
                        </form>
                    </div>

                    {/* Animation Keyframe */}
                    <style>
                        {`
                @keyframes fadeInScale {
                    0% { opacity: 0; transform: translateY(20px) scale(0.95); }
                    100% { opacity: 1; transform: translateY(0) scale(1); }
                }
            `}
                    </style>
                </>
            )}

        </div>
    );
}
