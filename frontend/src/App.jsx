import React, { useState, useEffect } from "react";
import {
  Search,
  Menu,
  X,
  BookOpen,
  FileText,
  Download,
  Star,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  ShoppingBag,
  Filter,
  Lock,
  Github,
  Twitter,
  Linkedin,
  AlertCircle,
  Loader2,
  ChevronLeft,
  Zap,
  Sparkles,
  LayoutGrid,
  ListFilter,
  GraduationCap,
  PlayCircle,
  ShieldCheck,
  Mail,
} from "lucide-react";

// --- 0. GLOBAL STYLES & FONTS ---
// Injecting professional font 'Plus Jakarta Sans' for that modern EdTech feel
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
    
    :root {
      --font-sans: 'Plus Jakarta Sans', sans-serif;
    }
    
    body {
      font-family: var(--font-sans);
      background-color: #F8FAFC; /* Slate 50 */
    }

    .glass-panel {
      background: rgba(255, 255, 255, 0.7);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.5);
    }
    
    .glass-nav {
      background: rgba(255, 255, 255, 0.85);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(226, 232, 240, 0.6);
    }

    .text-gradient {
      background: linear-gradient(135deg, #0F172A 0%, #334155 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    .text-gradient-blue {
      background: linear-gradient(135deg, #2563EB 0%, #4F46E5 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  `}</style>
);

// --- 1. MOCK DATA SERVICE ---

const MOCK_DB = {
  user: {
    id: "u1",
    name: "Alex Johnson",
    email: "alex@student.edu",
    avatar: "AJ",
    isPro: false,
  },
  subjects: [
    { id: "DSA", label: "Data Structures", color: "purple" },
    { id: "OS", label: "Operating Systems", color: "blue" },
    { id: "CN", label: "Computer Networks", color: "cyan" },
    { id: "DBMS", label: "Database Mgmt", color: "emerald" },
    { id: "AI", label: "Artificial Intel", color: "rose" },
    { id: "Web", label: "Web Technologies", color: "orange" },
  ],
  resources: [
    {
      id: 101,
      title: "Data Structures: Complete Handwritten Notes",
      subject: "DSA",
      type: "note",
      downloads: "4.2k",
      rating: 4.9,
      unit: "All Units",
      isPremium: false,
      date: "2024-02-15",
      price: 0,
      author: "Top Ranker '23",
      desc: "Comprehensive handwritten notes covering Arrays, Linked Lists, Trees, Graphs, and Hashing algorithms with time complexity analysis.",
    },
    {
      id: 102,
      title: "OS: Process Synchronization (Unit 3)",
      subject: "OS",
      type: "note",
      downloads: "1.8k",
      rating: 4.7,
      unit: "Unit 3",
      isPremium: false,
      date: "2024-02-10",
      price: 0,
      author: "Prof. Smith",
      desc: "Deep dive into Semaphores, Mutex, and Deadlock handling mechanisms.",
    },
    {
      id: 103,
      title: "SPPU 2024 End-Sem Question Paper Soln",
      subject: "All",
      type: "pyq",
      downloads: "10k+",
      rating: 5.0,
      unit: "2024 Pattern",
      isPremium: true,
      date: "2024-03-01",
      price: 4.99,
      author: "Exam Cell",
      desc: "Verified step-by-step solutions for the latest end-semester examination.",
    },
    {
      id: 104,
      title: "CN: IP Addressing & Subnetting Guide",
      subject: "CN",
      type: "note",
      downloads: "950",
      rating: 4.8,
      unit: "Unit 4",
      isPremium: false,
      date: "2024-01-20",
      price: 0,
      author: "NetAcad",
      desc: "Visual guide to IPv4, IPv6, and Classless Inter-Domain Routing (CIDR).",
    },
    {
      id: 105,
      title: "React.js Complete Revision Cheat Sheet",
      subject: "Web",
      type: "premium",
      downloads: "2.1k",
      rating: 4.9,
      unit: "Full Syllabus",
      isPremium: true,
      date: "2024-02-28",
      price: 9.99,
      author: "Frontend Masters",
      desc: "Single page cheat sheet for Hooks, Redux, and Context API.",
    },
    {
      id: 106,
      title: "DBMS: SQL Queries Lab Manual",
      subject: "DBMS",
      type: "practical",
      downloads: "3.4k",
      rating: 4.6,
      unit: "Lab 1-5",
      isPremium: false,
      date: "2024-01-15",
      price: 0,
      author: "Lab Assistant",
      desc: "50+ Practice queries for Joins, Subqueries, and Normalization.",
    },
    {
      id: 107,
      title: "AI: Neural Networks Fundamentals",
      subject: "AI",
      type: "note",
      downloads: "1.2k",
      rating: 4.5,
      unit: "Unit 2",
      isPremium: false,
      date: "2024-03-05",
      price: 0,
      author: "AI Club",
      desc: "Introduction to Perceptrons, Backpropagation, and Activation Functions.",
    },
    {
      id: 108,
      title: "System Design: Scalability Patterns",
      subject: "Web",
      type: "note",
      downloads: "800",
      rating: 4.4,
      unit: "Adv Topic",
      isPremium: true,
      date: "2024-03-10",
      price: 2.99,
      author: "Tech Lead",
      desc: "Load balancing, Caching, and Database sharding strategies.",
    },
  ],
};

const MockAPI = {
  getResources: () =>
    new Promise((resolve) =>
      setTimeout(() => resolve([...MOCK_DB.resources]), 800)
    ),
  login: (email, pass) =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        email === "demo@student.com" && pass === "demo"
          ? resolve(MOCK_DB.user)
          : reject("Invalid credentials");
      }, 1000);
    }),
};

// --- 2. UI COMPONENTS ---

const Badge = ({ children, color = "blue", className = "" }) => {
  const styles = {
    blue: "bg-blue-50 text-blue-700 ring-blue-600/10",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-600/10",
    purple: "bg-violet-50 text-violet-700 ring-violet-600/10",
    amber: "bg-amber-50 text-amber-700 ring-amber-600/10",
    rose: "bg-rose-50 text-rose-700 ring-rose-600/10",
    cyan: "bg-cyan-50 text-cyan-700 ring-cyan-600/10",
    orange: "bg-orange-50 text-orange-700 ring-orange-600/10",
    slate: "bg-slate-100 text-slate-600 ring-slate-500/10",
  };
  return (
    <span
      className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide ring-1 ring-inset ${
        styles[color] || styles.blue
      } ${className}`}
    >
      {children}
    </span>
  );
};

const Button = ({
  children,
  variant = "primary",
  icon: Icon,
  loading,
  onClick,
  className = "",
  size = "md",
}) => {
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-slate-900 text-white hover:bg-slate-800 shadow-lg shadow-slate-900/20",
    secondary:
      "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm",
    ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
    premium:
      "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 border border-orange-400/20",
    outline:
      "border-2 border-slate-200 text-slate-700 hover:border-slate-900 hover:text-slate-900",
  };

  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        Icon && <Icon size={size === "lg" ? 20 : 18} />
      )}
      {children}
    </button>
  );
};

// --- 3. COMPLEX SECTIONS ---

const Sidebar = ({ activeFilter, setActiveFilter, subjects, types }) => (
  <div className="w-64 shrink-0 hidden lg:block sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto pr-4 scrollbar-thin">
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">
          Resource Type
        </h3>
        <div className="space-y-1">
          {types.map((type) => (
            <button
              key={type.id}
              onClick={() =>
                setActiveFilter((prev) => ({ ...prev, type: type.id }))
              }
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                activeFilter.type === type.id
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <span className="flex items-center gap-3">
                <type.icon
                  size={16}
                  className={
                    activeFilter.type === type.id
                      ? "text-blue-600"
                      : "text-slate-400"
                  }
                />
                {type.label}
              </span>
              {activeFilter.type === type.id && (
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Subjects */}
      <div>
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">
          Subjects
        </h3>
        <div className="space-y-1">
          <button
            onClick={() =>
              setActiveFilter((prev) => ({ ...prev, subject: "all" }))
            }
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeFilter.subject === "all"
                ? "text-slate-900 bg-slate-100"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            All Subjects
          </button>
          {subjects.map((sub) => (
            <button
              key={sub.id}
              onClick={() =>
                setActiveFilter((prev) => ({ ...prev, subject: sub.id }))
              }
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                activeFilter.subject === sub.id
                  ? "bg-slate-50 text-slate-900 font-semibold"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <span className={`w-2 h-2 rounded-full bg-${sub.color}-500`} />
              {sub.label}
            </button>
          ))}
        </div>
      </div>

      {/* Premium Filter */}
      <div className="p-4 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white relative overflow-hidden group cursor-pointer">
        <div className="absolute top-0 right-0 -mt-2 -mr-2 w-16 h-16 bg-white/10 rounded-full blur-xl group-hover:bg-white/20 transition-all"></div>
        <h4 className="font-bold relative z-10">Go Premium</h4>
        <p className="text-xs text-slate-300 mt-1 relative z-10 mb-3">
          Access exclusive cheat sheets.
        </p>
        <button
          onClick={() => setActiveFilter({ type: "premium", subject: "all" })}
          className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold transition-colors border border-white/10"
        >
          View Store
        </button>
      </div>
    </div>
  </div>
);

const ResourceGrid = ({ resources, loading, onOpen }) => {
  if (loading) {
    return (
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="bg-white h-64 rounded-2xl border border-slate-100 shadow-sm animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (resources.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center bg-white rounded-3xl border border-slate-200 border-dashed">
        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
          <Search className="text-slate-400" size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-900">No resources found</h3>
        <p className="text-slate-500 max-w-sm mt-2">
          We couldn't find any notes matching your current filters. Try
          adjusting your search.
        </p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
      {resources.map((item) => (
        <div
          key={item.id}
          onClick={() => onOpen(item)}
          className="group bg-white rounded-2xl border border-slate-200 p-6 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 cursor-pointer flex flex-col h-full relative"
        >
          {item.isPremium && (
            <div className="absolute top-4 right-4 text-amber-500">
              <Star size={18} fill="currentColor" />
            </div>
          )}

          <div className="flex items-center gap-3 mb-4">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${
                item.subject === "DSA"
                  ? "bg-purple-100 text-purple-700"
                  : item.subject === "OS"
                  ? "bg-blue-100 text-blue-700"
                  : item.subject === "Web"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {item.subject.substring(0, 2)}
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                {item.type === "pyq" ? "Question Paper" : "Lecture Note"}
              </p>
              <p className="text-xs text-slate-400">{item.date}</p>
            </div>
          </div>

          <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug group-hover:text-blue-600 transition-colors">
            {item.title}
          </h3>

          <p className="text-sm text-slate-500 mb-6 line-clamp-2 leading-relaxed">
            {item.desc}
          </p>

          <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5">
                <Download size={14} /> {item.downloads}
              </span>
              <span className="flex items-center gap-1.5">
                <Star
                  size={14}
                  className="text-amber-400"
                  fill="currentColor"
                />{" "}
                {item.rating}
              </span>
            </div>

            {item.isPremium ? (
              <span className="text-sm font-bold text-slate-900 bg-amber-50 text-amber-700 px-2 py-1 rounded-md border border-amber-100">
                ${item.price}
              </span>
            ) : (
              <div className="flex items-center gap-1 text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                Read Now <ArrowRight size={12} />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

// --- 4. MAIN APP LOGIC ---

export default function App() {
  const [view, setView] = useState("home");
  const [activeItem, setActiveItem] = useState(null);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeFilter, setActiveFilter] = useState({
    type: "all",
    subject: "all",
  });
  const [search, setSearch] = useState("");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    MockAPI.getResources().then((data) => {
      setResources(data);
      setLoading(false);
    });
  }, []);

  const filteredResources = resources.filter((item) => {
    const typeMatch =
      activeFilter.type === "all" ||
      (activeFilter.type === "premium"
        ? item.isPremium
        : item.type === activeFilter.type);
    const subMatch =
      activeFilter.subject === "all" || item.subject === activeFilter.subject;
    const searchMatch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase());
    return typeMatch && subMatch && searchMatch;
  });

  const handleNav = (target) => {
    setView(target);
    setActiveItem(null);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Auto-set filter based on nav
    if (target === "library") setActiveFilter({ type: "all", subject: "all" });
    if (target === "pyqs") setActiveFilter({ type: "pyq", subject: "all" });
    if (target === "store")
      setActiveFilter({ type: "premium", subject: "all" });
  };

  return (
    <div className="min-h-screen text-slate-900">
      <GlobalStyles />

      {/* --- HEADER --- */}
      <header className="fixed top-0 inset-x-0 z-50 glass-nav">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-12">
            <div
              onClick={() => handleNav("home")}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-9 h-9 bg-slate-900 text-white rounded-lg flex items-center justify-center font-bold text-lg shadow-xl shadow-slate-900/10 transition-transform group-hover:scale-105">
                IT
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                NotesHub
              </span>
            </div>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-8">
              {[
                { id: "home", label: "Home" },
                { id: "library", label: "Library" },
                { id: "pyqs", label: "Exam Prep" },
                { id: "store", label: "Premium Store" },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNav(link.id)}
                  className={`text-sm font-semibold transition-colors ${
                    view === link.id
                      ? "text-blue-600"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-100 hover:bg-white focus:bg-white border border-transparent focus:border-blue-200 rounded-full text-sm w-64 transition-all outline-none focus:ring-4 focus:ring-blue-500/10"
              />
            </div>

            <button className="relative p-2 text-slate-500 hover:text-slate-900 transition-colors">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border border-white">
                  {cartCount}
                </span>
              )}
            </button>

            <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

            <Button
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Sign In
            </Button>

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden p-2 text-slate-600"
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* --- PAGE CONTENT --- */}
      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto min-h-[85vh]">
        {/* VIEW: HOME */}
        {view === "home" && (
          <div className="space-y-32">
            {/* Hero Section */}
            <section className="relative">
              <div className="max-w-4xl mx-auto text-center space-y-8 pt-12">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-bold uppercase tracking-widest animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                  Updated for 2025 Syllabus
                </div>

                <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-100">
                  Engineering notes, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                    reimagined.
                  </span>
                </h1>

                <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                  A massive open-source library of handwritten notes, PYQ
                  solutions, and premium cheat sheets curated for
                  high-performance students.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
                  <Button
                    size="lg"
                    onClick={() => handleNav("library")}
                    icon={ArrowRight}
                  >
                    Explore Library
                  </Button>
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={() => handleNav("store")}
                  >
                    View Premium
                  </Button>
                </div>
              </div>

              {/* Decorative Bento Grid Background Elements */}
              <div className="absolute top-0 left-0 -z-10 w-full h-full opacity-30 pointer-events-none overflow-hidden">
                <div className="absolute top-20 left-10 w-64 h-64 bg-purple-200 rounded-full blur-3xl mix-blend-multiply animate-blob"></div>
                <div className="absolute top-20 right-10 w-64 h-64 bg-blue-200 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-2000"></div>
                <div className="absolute -bottom-32 left-1/2 w-64 h-64 bg-pink-200 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-4000"></div>
              </div>
            </section>

            {/* Features Bento Grid */}
            <section>
              <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900">
                    Why NotesHub?
                  </h2>
                  <p className="text-slate-500 mt-2">
                    More than just PDF downloads.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-slate-900 text-white rounded-3xl p-8 relative overflow-hidden group">
                  <div className="relative z-10">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                      <Zap className="text-yellow-400" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Instant Search</h3>
                    <p className="text-slate-300 max-w-sm">
                      Find any topic from any unit in milliseconds using our
                      indexed vector search engine.
                    </p>
                  </div>
                  <div className="absolute right-0 bottom-0 w-64 h-64 bg-gradient-to-tl from-blue-600 to-transparent opacity-20 rounded-tl-full"></div>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                    <ShieldCheck />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Verified by Toppers
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Every note is reviewed for accuracy before upload.
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                    <LayoutGrid />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Unit-wise Sort
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Don't waste time scrolling. Jump straight to the unit you
                    need.
                  </p>
                </div>

                <div className="md:col-span-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl p-8 relative overflow-hidden">
                  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">
                        Join 15,000+ Students
                      </h3>
                      <p className="text-blue-100">
                        Get weekly revision tips and exclusive cheat sheets
                        delivered to your inbox.
                      </p>
                    </div>
                    <div className="flex w-full md:w-auto bg-white/10 p-1 rounded-xl backdrop-blur-sm border border-white/20">
                      <input
                        placeholder="Enter email"
                        className="bg-transparent border-none text-white placeholder-blue-200 focus:ring-0 px-4 py-2 w-full md:w-64 outline-none"
                      />
                      <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors">
                        Join
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* VIEW: LIBRARY / FILTERING */}
        {(view === "library" || view === "pyqs" || view === "store") &&
          !activeItem && (
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar Filters */}
              <Sidebar
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
                subjects={MOCK_DB.subjects}
                types={[
                  { id: "all", label: "All Resources", icon: LayoutGrid },
                  { id: "note", label: "Lecture Notes", icon: BookOpen },
                  { id: "pyq", label: "Question Papers", icon: FileText },
                  {
                    id: "practical",
                    label: "Lab Manuals",
                    icon: GraduationCap,
                  },
                  { id: "premium", label: "Premium Store", icon: Sparkles },
                ]}
              />

              {/* Main Content Area */}
              <div className="flex-1 min-w-0">
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm sticky top-20 z-30">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold text-slate-900">
                      {activeFilter.type === "premium"
                        ? "Premium Store"
                        : "Library"}
                    </h2>
                    <span className="h-6 w-px bg-slate-200"></span>
                    <span className="text-sm text-slate-500 font-medium">
                      {filteredResources.length} Results
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="relative lg:hidden">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm w-40 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      />
                    </div>
                    <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 hover:bg-slate-100 rounded-lg text-sm font-medium text-slate-700 transition-colors">
                      <ListFilter size={16} />{" "}
                      <span className="hidden sm:inline">Sort</span>
                    </button>
                  </div>
                </div>

                {/* Results Grid */}
                <ResourceGrid
                  resources={filteredResources}
                  loading={loading}
                  onOpen={setActiveItem}
                />
              </div>
            </div>
          )}

        {/* VIEW: DETAIL OVERLAY */}
        {activeItem && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
            <button
              onClick={() => setActiveItem(null)}
              className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ChevronLeft size={16} /> Back to Library
            </button>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid lg:grid-cols-3">
              {/* Left: Preview */}
              <div className="lg:col-span-2 bg-slate-50 p-8 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-center items-center min-h-[400px] relative">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
                <div className="relative bg-white shadow-2xl rounded-xl w-3/4 aspect-[3/4] flex flex-col items-center justify-center p-8 text-center border border-slate-100 transform transition-transform hover:scale-[1.02] duration-500">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                      activeItem.subject === "DSA"
                        ? "bg-purple-100 text-purple-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    <FileText size={32} />
                  </div>
                  <h3 className="font-bold text-slate-900 text-xl mb-2">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-slate-400">
                    Preview Mode • Page 1 of 24
                  </p>
                  {activeItem.isPremium && (
                    <div className="mt-8 flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-2 rounded-full text-sm font-bold border border-amber-100">
                      <Lock size={14} /> Premium Content
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Details */}
              <div className="p-8 lg:p-10 flex flex-col">
                <div className="flex items-start justify-between mb-6">
                  <Badge
                    color={activeItem.subject === "DSA" ? "purple" : "blue"}
                  >
                    {activeItem.subject}
                  </Badge>
                  <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                    <Star size={16} fill="currentColor" /> {activeItem.rating}
                  </div>
                </div>

                <h1 className="text-3xl font-bold text-slate-900 mb-4 leading-tight">
                  {activeItem.title}
                </h1>
                <p className="text-slate-600 leading-relaxed mb-8">
                  {activeItem.desc}
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-between text-sm py-2 border-b border-slate-100">
                    <span className="text-slate-500">Author</span>
                    <span className="font-semibold text-slate-900">
                      {activeItem.author}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm py-2 border-b border-slate-100">
                    <span className="text-slate-500">Unit</span>
                    <span className="font-semibold text-slate-900">
                      {activeItem.unit}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm py-2 border-b border-slate-100">
                    <span className="text-slate-500">Date</span>
                    <span className="font-semibold text-slate-900">
                      {activeItem.date}
                    </span>
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  {activeItem.isPremium ? (
                    <div className="space-y-3">
                      <div className="flex items-baseline justify-between mb-2">
                        <span className="text-sm text-slate-500 font-medium">
                          One-time purchase
                        </span>
                        <span className="text-3xl font-bold text-slate-900">
                          ${activeItem.price}
                        </span>
                      </div>
                      <Button
                        variant="premium"
                        className="w-full justify-center py-4 text-lg"
                        onClick={() => setCartCount((c) => c + 1)}
                        icon={ShoppingBag}
                      >
                        Buy Now
                      </Button>
                      <p className="text-xs text-center text-slate-400 flex items-center justify-center gap-1 mt-3">
                        <ShieldCheck size={12} /> 30-day money-back guarantee
                      </p>
                    </div>
                  ) : (
                    <Button
                      variant="primary"
                      className="w-full justify-center py-4 text-lg"
                      icon={Download}
                    >
                      Download Free PDF
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-slate-900 text-white rounded-lg flex items-center justify-center font-bold">
                  IT
                </div>
                <span className="text-xl font-bold text-slate-900">
                  NotesHub
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Empowering the next generation of engineers with accessible,
                high-quality study resources. Open source and student-first.
              </p>
              <div className="flex gap-4">
                <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition-all">
                  <Twitter size={16} />
                </button>
                <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition-all">
                  <Github size={16} />
                </button>
                <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white transition-all">
                  <Linkedin size={16} />
                </button>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li className="hover:text-blue-600 cursor-pointer">
                  Browse Library
                </li>
                <li className="hover:text-blue-600 cursor-pointer">
                  Premium Plans
                </li>
                <li className="hover:text-blue-600 cursor-pointer">
                  Become a Contributor
                </li>
                <li className="hover:text-blue-600 cursor-pointer">
                  Success Stories
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li className="hover:text-blue-600 cursor-pointer">
                  Help Center
                </li>
                <li className="hover:text-blue-600 cursor-pointer">
                  Report an Issue
                </li>
                <li className="hover:text-blue-600 cursor-pointer">
                  DMCA Policy
                </li>
                <li className="hover:text-blue-600 cursor-pointer">
                  Terms of Service
                </li>
              </ul>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">Weekly Digest</h4>
              <p className="text-xs text-slate-500 mb-4">
                Get the latest notes and exam tips.
              </p>
              <div className="flex gap-2">
                <input
                  placeholder="Email"
                  className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm w-full outline-none focus:border-blue-500"
                />
                <button className="bg-slate-900 text-white rounded-lg px-3 py-2">
                  <Mail size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 mt-16 pt-8 text-center text-sm text-slate-400">
            © 2025 ITNotesHub Inc. All rights reserved. Designed with{" "}
            <span className="text-red-400">❤</span> for Students.
          </div>
        </div>
      </footer>
    </div>
  );
}
