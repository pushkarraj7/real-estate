import React, { useEffect, useState } from "react";
import {
  Search,
  TrendingUp,
  Calendar,
  User,
  ArrowRight,
  Bell,
  Bookmark,
  Share2,
  Eye,
} from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";


export default function Blog() {
  const [active, setActive] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [email, setEmail] = useState("");
  const [hoveredCard, setHoveredCard] = useState(null);
  const [bookmarked, setBookmarked] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const posts = [
    {
      id: "how-to-buy",
      title: "How to Buy Property in 2025: A Practical Guide",
      date: "2025-11-01",
      author: "Landmarks Realty",
      excerpt:
        "A step-by-step guide on inspecting, negotiating and closing your dream home.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800",
      slug: "how-to-buy",
      category: "Guides",
      readTime: "8 min read",
      views: "2.4k",
    },
    {
      id: "investment-hotspots",
      title: "Top Investment Hotspots in India",
      date: "2025-09-20",
      author: "Landmarks Realty",
      excerpt:
        "Cities and micro-markets to watch for solid capital appreciation.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800",
      slug: "investment-hotspots",
      category: "Investing",
      readTime: "6 min read",
      views: "3.1k",
    },
    {
      id: "home-loan-guide",
      title: "Understanding Home Loans & Better Interest Rates",
      date: "2025-08-14",
      author: "Landmarks Realty",
      excerpt: "How to pick the right loan and improve eligibility.",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
      slug: "home-loan-guide",
      category: "Finance",
      readTime: "10 min read",
      views: "1.8k",
    },
  ];

  const categories = ["All", "Guides", "Investing", "Finance"];

  const filtered = posts.filter((p) => {
    const matchesCategory = active === "All" || p.category === active;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleBookmark = (id) => {
    setBookmarked((prev) =>
      prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
    );
  };

  const handleSubscribe = () => {
    if (email) {
      alert("Thanks for subscribing! 🎉");
      setEmail("");
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* NAVBAR */}
      <Navbar />

      {/* ANIMATED HEADER */}
      <header className="relative h-[100vh] overflow-hidden">
        {/* Animated background with particles */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900">
          {/* Animated gradient blobs */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-0 -left-20 w-[600px] h-[600px] bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
            <div className="absolute top-0 -right-20 w-[600px] h-[600px] bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-20 left-1/2 w-[600px] h-[600px] bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
            <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-6000"></div>
          </div>

          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-float"></div>
            <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-white/20 rounded-full animate-float animation-delay-1000"></div>
            <div className="absolute bottom-1/3 left-1/3 w-2.5 h-2.5 bg-white/25 rounded-full animate-float animation-delay-2000"></div>
            <div className="absolute top-2/3 right-1/3 w-1 h-1 bg-white/30 rounded-full animate-float animation-delay-3000"></div>
            <div className="absolute bottom-1/4 left-2/3 w-2 h-2 bg-white/20 rounded-full animate-float animation-delay-4000"></div>
            <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-white/25 rounded-full animate-float animation-delay-5000"></div>
          </div>

          {/* Grid overlay */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41IiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>

          {/* Radial gradient overlay */}
          <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/40"></div>
        </div>

        {/* Content */}
        <div
          className={`relative z-10 h-full flex flex-col items-center justify-center px-6 text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          {/* Animated badge */}
          <div
            className={`inline-flex items-center mt-6 gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-8 group hover:bg-white/15 transition-all duration-300 cursor-default ${isVisible ? "animate-fade-in-scale" : "opacity-0 scale-95"
              }`}
          >
            <div className="relative">
              <TrendingUp className="w-4 h-4 text-yellow-300 animate-pulse-glow" />
              <div className="absolute inset-0 bg-yellow-300 blur-md opacity-50 animate-pulse"></div>
            </div>
            <span className="text-white/95 text-sm font-medium tracking-wide">
              Real Estate Insights & Market Intelligence
            </span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>

          {/* Main heading with staggered animation */}
          <div className="mb-8">
            <h1
              className={`text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.1] transition-all duration-1000 delay-200 ${isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
                }`}
            >
              <span className="inline-block hover:scale-105 transition-transform duration-300">
                Discover
              </span>{" "}
              <span className="inline-block hover:scale-105 transition-transform duration-300">
                Your
              </span>
            </h1>
            <h1
              className={`text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.1] mt-2 transition-all duration-1000 delay-400 ${isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
                }`}
            >
              <span className="inline-block bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent animate-gradient-shift bg-[length:200%_auto] hover:scale-105 transition-transform duration-300">
                Dream Property
              </span>
            </h1>
          </div>

          {/* Subtitle with fade in */}
          <p
            className={`text-xl md:text-2xl text-white/90 max-w-3xl mb-10 leading-relaxed font-light transition-all duration-1000 delay-600 ${isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
              }`}
          >
            Expert insights, market trends, and practical guides to help you
            make <span className="text-yellow-300 font-semibold">informed</span>{" "}
            real estate decisions
          </p>

          {/* Enhanced Search Bar */}
          <div
            className={`w-full max-w-3xl relative group transition-all duration-1000 delay-800 ${isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
              }`}
          >
            {/* Glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>

            <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border-2 border-white/50 overflow-hidden hover:border-purple-300 transition-all duration-300">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative flex items-center">
                <div className="pl-6 pr-4">
                  <Search className="w-6 h-6 text-slate-400 group-hover:text-purple-600 transition-all duration-300 group-hover:scale-110" />
                </div>

                <input
                  type="text"
                  placeholder="Search articles, guides, market insights..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 py-6 pr-4 bg-transparent text-slate-700 placeholder:text-slate-400 outline-none text-lg"
                />

                <div className="flex items-center gap-3 pr-6">
                  <kbd className="hidden sm:inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-slate-500 bg-slate-100 border border-slate-200 rounded-lg shadow-sm group-hover:border-purple-300 group-hover:text-purple-600 transition-all">
                    <span>⌘</span>
                    <span>K</span>
                  </kbd>
                  <button className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 opacity-0 group-hover:opacity-100">
                    Search
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <div
            className={`flex flex-wrap items-center justify-center gap-8 mt-2 transition-all duration-1000 delay-1000 ${isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
              }`}
          >
            <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group cursor-default">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">250+ Articles</span>
            </div>
            <div className="w-px h-4 bg-white/20"></div>
            <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group cursor-default">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse animation-delay-1000"></div>
              <span className="text-sm font-medium">10K+ Readers</span>
            </div>
            <div className="w-px h-4 bg-white/20"></div>
            <div className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group cursor-default">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-2000"></div>
              <span className="text-sm font-medium">Updated Daily</span>
            </div>
          </div>
        </div>

        {/* Enhanced scroll indicator */}
        <div className="absolute bottom-0 lg:bottom-0 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-3 animate-bounce-slow cursor-pointer group">
          <span className="text-white/60 text-xs font-medium uppercase tracking-wider group-hover:text-white transition-colors">
            Scroll to explore
          </span>
          <div className="w-7 h-11 border-2 border-white/40 rounded-full flex items-start justify-center p-2 group-hover:border-white/80 transition-all">
            <div className="w-1.5 h-3 bg-white/70 rounded-full animate-scroll-down"></div>
          </div>
        </div>

        {/* Floating shapes for depth */}
        <div className="absolute top-20 right-20 w-20 h-20 border-2 border-white/10 rounded-2xl rotate-12 animate-float-slow hidden lg:block"></div>
        <div className="absolute bottom-32 left-20 w-16 h-16 border-2 border-white/10 rounded-full animate-float-slow animation-delay-2000 hidden lg:block"></div>
        <div className="absolute top-1/2 right-32 w-12 h-12 border-2 border-white/10 rounded-lg -rotate-12 animate-float-slow animation-delay-4000 hidden lg:block"></div>
      </header>

      <style jsx>{`
  @keyframes blob {
    0%, 100% { 
      transform: translate(0, 0) scale(1); 
    }
    33% { 
      transform: translate(40px, -60px) scale(1.15); 
    }
    66% { 
      transform: translate(-30px, 30px) scale(0.95); 
    }
  }

  @keyframes float {
    0%, 100% { 
      transform: translateY(0px) translateX(0px); 
      opacity: 0.3;
    }
    50% { 
      transform: translateY(-30px) translateX(20px); 
      opacity: 0.8;
    }
  }

  @keyframes float-slow {
    0%, 100% { 
      transform: translateY(0px) rotate(0deg); 
    }
    50% { 
      transform: translateY(-20px) rotate(5deg); 
    }
  }

  @keyframes fade-in-scale {
    0% {
      opacity: 0;
      transform: scale(0.9);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes pulse-glow {
    0%, 100% { 
      opacity: 1; 
      filter: brightness(1);
    }
    50% { 
      opacity: 0.8; 
      filter: brightness(1.3);
    }
  }

  @keyframes gradient-shift {
    0% { 
      background-position: 0% 50%; 
    }
    50% { 
      background-position: 100% 50%; 
    }
    100% { 
      background-position: 0% 50%; 
    }
  }

  @keyframes scroll-down {
    0% {
      transform: translateY(0);
      opacity: 0;
    }
    50% {
      opacity: 1;
    }
    100% {
      transform: translateY(12px);
      opacity: 0;
    }
  }

  @keyframes bounce-slow {
    0%, 100% {
      transform: translateX(-50%) translateY(0);
    }
    50% {
      transform: translateX(-50%) translateY(-10px);
    }
  }

  .animate-blob {
    animation: blob 9s infinite;
  }

  .animate-float {
    animation: float 8s ease-in-out infinite;
  }

  .animate-float-slow {
    animation: float-slow 10s ease-in-out infinite;
  }

  .animate-fade-in-scale {
    animation: fade-in-scale 0.6s ease-out;
  }

  .animate-pulse-glow {
    animation: pulse-glow 2s ease-in-out infinite;
  }

  .animate-gradient-shift {
    animation: gradient-shift 6s ease infinite;
  }

  .animate-scroll-down {
    animation: scroll-down 2s ease-in-out infinite;
  }

  .animate-bounce-slow {
    animation: bounce-slow 3s ease-in-out infinite;
  }

  .animation-delay-1000 {
    animation-delay: 1s;
  }

  .animation-delay-2000 {
    animation-delay: 2s;
  }

  .animation-delay-3000 {
    animation-delay: 3s;
  }

  .animation-delay-4000 {
    animation-delay: 4s;
  }

  .animation-delay-5000 {
    animation-delay: 5s;
  }

  .animation-delay-6000 {
    animation-delay: 6s;
  }

  .bg-gradient-radial {
    background: radial-gradient(circle at center, var(--tw-gradient-stops));
  }
`}</style>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-6 relative z-20 pt-12">
        {/* Category Pills */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-12 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`
        px-6 py-3 rounded-full font-semibold whitespace-nowrap
        transition-all duration-300 transform hover:scale-105
        ${active === cat
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50"
                  : "bg-white/80 backdrop-blur-xl text-slate-700 hover:bg-white shadow-md"
                }
      `}
            >
              {cat}
            </button>
          ))}
        </div>


        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filtered.map((post, i) => (
            <article
              key={post.id}
              onMouseEnter={() => setHoveredCard(post.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`
                group relative bg-white rounded-3xl overflow-hidden
                shadow-xl hover:shadow-2xl
                transition-all duration-500 transform
                ${hoveredCard === post.id ? "scale-105 -translate-y-2" : ""}
                ${isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
                }
              `}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className={`w-full h-full object-cover transition-transform duration-700 ${hoveredCard === post.id ? "scale-110" : "scale-100"
                    }`}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-full text-xs font-bold text-purple-600">
                    {post.category}
                  </span>
                </div>

                {/* Bookmark Button */}
                <button
                  onClick={() => toggleBookmark(post.id)}
                  className="absolute top-4 right-4 p-2.5 bg-white/95 backdrop-blur-md rounded-full hover:bg-white transition-all transform hover:scale-110"
                >
                  <Bookmark
                    className={`w-4 h-4 ${bookmarked.includes(post.id)
                        ? "fill-purple-600 text-purple-600"
                        : "text-slate-600"
                      }`}
                  />
                </button>

                {/* Stats on hover */}
                <div
                  className={`absolute bottom-4 left-4 right-4 flex gap-3 transition-all duration-300 ${hoveredCard === post.id
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                    }`}
                >
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-full">
                    <Eye className="w-3.5 h-3.5 text-purple-600" />
                    <span className="text-xs font-semibold text-slate-700">
                      {post.views}
                    </span>
                  </div>
                  <div className="px-3 py-1.5 bg-white/95 backdrop-blur-md rounded-full text-xs font-semibold text-slate-700">
                    {post.readTime}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" />
                    {post.author}
                  </div>
                </div>

                <h3 className="font-bold text-xl text-slate-800 mb-3 line-clamp-2 group-hover:text-purple-600 transition">
                  {post.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <a
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-2 text-purple-600 font-semibold hover:gap-3 transition-all group/link"
                  >
                    Read Article
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </a>

                  <button className="p-2 hover:bg-slate-100 rounded-lg transition">
                    <Share2 className="w-4 h-4 text-slate-400 hover:text-purple-600 transition" />
                  </button>
                </div>
              </div>

              {/* Shine effect on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none`}
              ></div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-2 mb-16">
          <button className="px-5 py-2.5 bg-white rounded-xl shadow-md hover:shadow-lg transition font-semibold text-slate-700 hover:bg-slate-50">
            Previous
          </button>
          <button className="px-4 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl shadow-md font-semibold">
            1
          </button>
          <button className="px-4 py-2.5 bg-white rounded-xl shadow-md hover:shadow-lg transition font-semibold text-slate-700 hover:bg-slate-50">
            2
          </button>
          <button className="px-4 py-2.5 bg-white rounded-xl shadow-md hover:shadow-lg transition font-semibold text-slate-700 hover:bg-slate-50">
            3
          </button>
          <button className="px-5 py-2.5 bg-white rounded-xl shadow-md hover:shadow-lg transition font-semibold text-slate-700 hover:bg-slate-50">
            Next
          </button>
        </div>
      </main>

      {/* NEWSLETTER SECTION */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 rounded-3xl blur-xl opacity-20"></div>
          <div className="relative bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 rounded-3xl p-12 text-center text-white shadow-2xl overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-xl rounded-2xl mb-6">
                <Bell className="w-8 h-8" />
              </div>

              <h2 className="text-4xl font-black mb-4">Never Miss an Update</h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Join 10,000+ property enthusiasts getting weekly insights on
                market trends, investment opportunities, and expert tips
              </p>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 rounded-xl bg-white/95 backdrop-blur-xl text-slate-700 placeholder:text-slate-400 outline-none focus:ring-4 focus:ring-white/50 transition shadow-lg"
                />
                <button
                  onClick={handleSubscribe}
                  className="px-8 py-4 bg-white text-purple-600 rounded-xl font-bold hover:bg-slate-50 transition shadow-lg transform hover:scale-105"
                >
                  Subscribe
                </button>
              </div>

              <p className="text-white/60 text-sm mt-4">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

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
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
