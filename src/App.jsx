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
  Sparkles,
  Filter,
  Github,
  Twitter,
  Linkedin,
  AlertCircle,
  Loader2,
  ChevronLeft,
  Zap,
  LayoutGrid,
  ListFilter,
  GraduationCap,
  ShieldCheck,
  Mail,
  Heart,
  UploadCloud,
  Bell,
  User,
  Settings,
  LogOut,
  Bookmark,
  Calendar,
  TrendingUp,
  Trophy,
  Share2,
  MoreHorizontal,
  Flame,
  Lock,
  UserPlus,
  Eye,
  EyeOff,
  AlertTriangle,
  Home,
} from "lucide-react";

// --- 0. GLOBAL STYLES & FONTS ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
    
    :root {
      --font-sans: 'Plus Jakarta Sans', sans-serif;
    }
    
    body {
      font-family: var(--font-sans);
      background-color: #FAFAFA;
      color: #0F172A;
      overflow-x: hidden;
    }

    /* Custom Scrollbar */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #94A3B8; }

    .glass-panel {
      background: rgba(255, 255, 255, 0.7);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.5);
    }
    
    .glass-nav {
      background: rgba(255, 255, 255, 0.8);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(226, 232, 240, 0.6);
    }

    .animate-enter {
      animation: enter 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    @keyframes enter {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .hero-gradient {
      background: radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.15) 0%, transparent 50%),
                  radial-gradient(circle at 100% 0%, rgba(139, 92, 246, 0.1) 0%, transparent 40%);
    }
  `}</style>
);

// --- 1. MOCK DATA & API SERVICE ---
const DEMO_USER = {
  id: "u1",
  name: "Alex Johnson",
  email: "demo@student.edu",
  avatar: "AJ",
  role: "Student",
  stats: { downloads: 42, contributions: 3, saved: 15 },
  recent: [101, 103],
};

const MOCK_DB = {
  subjects: [
    { id: "DSA", label: "Data Structures", color: "purple", icon: "Database" },
    { id: "OS", label: "Operating Systems", color: "blue", icon: "Cpu" },
    { id: "CN", label: "Computer Networks", color: "cyan", icon: "Globe" },
    { id: "DBMS", label: "Database Mgmt", color: "emerald", icon: "Server" },
    { id: "AI", label: "Artificial Intel", color: "rose", icon: "Brain" },
    { id: "Web", label: "Web Technologies", color: "orange", icon: "Layout" },
  ],
  contributors: [
    {
      id: 1,
      name: "Sarah Lee",
      role: "Top Contributor",
      points: 1250,
      avatar: "SL",
    },
    {
      id: 2,
      name: "David Chen",
      role: "Verified Author",
      points: 980,
      avatar: "DC",
    },
    {
      id: 3,
      name: "Priya Patel",
      role: "Exam Specialist",
      points: 850,
      avatar: "PP",
    },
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
      author: "Tech Lead",
      desc: "Load balancing, Caching, and Database sharding strategies.",
    },
  ],
};

// Simulated Backend API
const MockAPI = {
  getResources: () =>
    new Promise((resolve) =>
      setTimeout(() => resolve([...MOCK_DB.resources]), 800)
    ),

  // Simulated Auth
  login: (email, password) =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        // For demo, accept any valid email/pass, but check specific demo credentials for specific user
        if (email && password.length >= 4) {
          const user = { ...DEMO_USER, email };
          localStorage.setItem("notesHubUser", JSON.stringify(user));
          resolve(user);
        } else {
          reject(new Error("Invalid credentials"));
        }
      }, 1500);
    }),

  register: (name, email, password) =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          const newUser = {
            ...DEMO_USER,
            name,
            email,
            stats: { downloads: 0, contributions: 0, saved: 0 },
          };
          localStorage.setItem("notesHubUser", JSON.stringify(newUser));
          resolve(newUser);
        } else {
          reject(new Error("Registration failed"));
        }
      }, 1500);
    }),

  logout: () =>
    new Promise((resolve) => {
      setTimeout(() => {
        localStorage.removeItem("notesHubUser");
        resolve();
      }, 500);
    }),

  getCurrentUser: () => {
    const stored = localStorage.getItem("notesHubUser");
    return stored ? JSON.parse(stored) : null;
  },
};

// --- 2. UI PRIMITIVES ---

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
  type = "button",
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
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200",
  };

  return (
    <button
      type={type}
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

const Toast = ({ message, type = "success", onClose }) => (
  <div className="fixed bottom-6 right-6 z-[100] animate-enter">
    <div
      className={`flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl border ${
        type === "success"
          ? "bg-white border-emerald-100 text-emerald-900"
          : type === "error"
          ? "bg-white border-rose-100 text-rose-900"
          : "bg-white border-blue-100 text-blue-900"
      }`}
    >
      {type === "success" ? (
        <CheckCircle2 className="text-emerald-500" size={20} />
      ) : type === "error" ? (
        <AlertCircle className="text-rose-500" size={20} />
      ) : (
        <Sparkles className="text-blue-500" size={20} />
      )}
      <span className="font-medium text-sm">{message}</span>
    </div>
  </div>
);

// --- 3. PAGE COMPONENTS ---

const NotFoundView = ({ navigate }) => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 animate-enter">
    <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
      <AlertTriangle size={48} className="text-slate-400" />
    </div>
    <h1 className="text-4xl font-extrabold text-slate-900 mb-4">
      Page Not Found
    </h1>
    <p className="text-slate-500 max-w-md mb-8">
      Sorry, we couldn't find the page you're looking for. It might have been
      moved or doesn't exist.
    </p>
    <Button onClick={() => navigate("home")} icon={Home}>
      Back to Home
    </Button>
  </div>
);

const AuthLayout = ({ title, subtitle, children }) => (
  <div className="min-h-[80vh] flex items-center justify-center px-4 animate-enter">
    <div className="bg-white p-8 md:p-10 rounded-3xl border border-slate-200 shadow-xl w-full max-w-md relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 to-purple-600"></div>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
        <p className="text-slate-500 mt-2 text-sm">{subtitle}</p>
      </div>
      {children}
    </div>
  </div>
);

const LoginView = ({ onLogin, navigate }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      await MockAPI.login(email, password);
      onLogin(); // Update global state
    } catch (err) {
      setError("Invalid email or password. Try 'demo@student.edu' / 'pass'");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to access your dashboard"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-rose-50 text-rose-600 text-sm rounded-lg flex items-center gap-2">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
            Email Address
          </label>
          <input
            name="email"
            type="email"
            defaultValue="demo@student.edu"
            required
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-sm font-medium"
            placeholder="name@university.edu"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
            Password
          </label>
          <div className="relative">
            <input
              name="password"
              type={showPass ? "text" : "password"}
              defaultValue="demo123"
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-sm font-medium pr-10"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs font-medium">
          <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            Remember me
          </label>
          <button type="button" className="text-blue-600 hover:underline">
            Forgot password?
          </button>
        </div>

        <Button
          type="submit"
          loading={loading}
          className="w-full justify-center mt-2"
        >
          Sign In
        </Button>

        <div className="text-center text-xs text-slate-500 mt-6">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("register")}
            className="text-blue-600 font-bold hover:underline"
          >
            Create one
          </button>
        </div>
      </form>
    </AuthLayout>
  );
};

const RegisterView = ({ onLogin, navigate }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      await MockAPI.register(name, email, password);
      onLogin();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Join 15,000+ engineering students"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-rose-50 text-rose-600 text-sm rounded-lg flex items-center gap-2">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
            Full Name
          </label>
          <input
            name="name"
            type="text"
            required
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-sm font-medium"
            placeholder="John Doe"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
            Email Address
          </label>
          <input
            name="email"
            type="email"
            required
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-sm font-medium"
            placeholder="name@university.edu"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
            Password
          </label>
          <input
            name="password"
            type="password"
            required
            minLength={6}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all text-sm font-medium"
            placeholder="Create a strong password"
          />
        </div>

        <Button
          type="submit"
          loading={loading}
          className="w-full justify-center mt-2"
        >
          Create Account
        </Button>

        <div className="text-center text-xs text-slate-500 mt-6">
          Already have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("login")}
            className="text-blue-600 font-bold hover:underline"
          >
            Sign in
          </button>
        </div>
      </form>
    </AuthLayout>
  );
};

const DashboardView = ({ user, resources, navigate }) => {
  const savedResources = resources.slice(0, 2);

  if (!user) return null; // Should be handled by protected route, but safety check

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-enter">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {user.name.split(" ")[0]}! 👋
          </h1>
          <p className="text-slate-300 max-w-xl">
            You've maintained a 3-day streak. Your exam prep for "Operating
            Systems" is 60% complete.
          </p>

          <div className="flex gap-8 mt-8">
            <div className="flex flex-col">
              <span className="text-2xl font-bold">{user.stats.downloads}</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider">
                Downloads
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold">{user.stats.saved}</span>
              <span className="text-xs text-slate-400 uppercase tracking-wider">
                Saved Notes
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-emerald-400">
                {user.stats.contributions}
              </span>
              <span className="text-xs text-slate-400 uppercase tracking-wider">
                Contributions
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Saved/Recent */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">
              Continue Learning
            </h2>
            <button
              onClick={() => navigate("library")}
              className="text-sm text-blue-600 font-medium hover:underline"
            >
              View Library
            </button>
          </div>

          <div className="space-y-4">
            {savedResources.map((item) => (
              <div
                key={item.id}
                className="group bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-4 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    item.subject === "DSA"
                      ? "bg-purple-100 text-purple-600"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  <BookOpen size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-900 truncate">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-500">
                    {item.subject} • {item.unit}
                  </p>
                </div>
                <Button size="sm" variant="secondary" icon={ArrowRight}>
                  Resume
                </Button>
              </div>
            ))}
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h3 className="font-bold text-slate-900 mb-4">Exam Schedule</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-4 text-sm text-slate-600">
                <Calendar size={18} className="text-slate-400" />
                <span className="flex-1">Operating Systems End-Sem</span>
                <Badge color="rose">In 12 Days</Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-600">
                <Calendar size={18} className="text-slate-400" />
                <span className="flex-1">DBMS Practical Exam</span>
                <Badge color="orange">In 18 Days</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar: Recommendations */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Recommended</h2>
          <div className="bg-gradient-to-b from-blue-50 to-white border border-blue-100 rounded-2xl p-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white mb-4">
              <Sparkles size={20} />
            </div>
            <h3 className="font-bold text-slate-900 mb-2">Master React.js</h3>
            <p className="text-sm text-slate-600 mb-4">
              New cheat sheets added for the 2025 web development syllabus.
            </p>
            <Button
              variant="primary"
              className="w-full justify-center"
              onClick={() => navigate("store")}
            >
              View Cheat Sheets
            </Button>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <h3 className="font-bold text-slate-900 mb-4">Leaderboard</h3>
            <div className="space-y-4">
              {MOCK_DB.contributors.map((c, i) => (
                <div key={c.id} className="flex items-center gap-3">
                  <div className="w-6 text-sm font-bold text-slate-400">
                    #{i + 1}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-700">
                    {c.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-slate-900">
                      {c.name}
                    </div>
                    <div className="text-xs text-slate-500">{c.points} pts</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 4. MAIN LAYOUT & LOGIC ---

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
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState("");

  // Auth State
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Initial Load
  useEffect(() => {
    // Check local storage for session
    const user = MockAPI.getCurrentUser();
    if (user) setCurrentUser(user);
    setAuthLoading(false);

    // Fetch Resources
    MockAPI.getResources().then((data) => {
      setResources(data);
      setLoading(false);
    });
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ message: msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleNav = (target) => {
    // Protected Routes Check
    if (target === "dashboard" && !currentUser) {
      setView("login");
      showToast("Please sign in to access dashboard", "error");
    } else {
      setView(target);
      setActiveItem(null);
    }

    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (target === "library") setActiveFilter({ type: "all", subject: "all" });
    if (target === "pyqs") setActiveFilter({ type: "pyq", subject: "all" });
    if (target === "store")
      setActiveFilter({ type: "premium", subject: "all" });
  };

  const handleLogin = () => {
    const user = MockAPI.getCurrentUser();
    setCurrentUser(user);
    setView("dashboard");
    showToast(`Welcome back, ${user.name.split(" ")[0]}!`);
  };

  const handleLogout = async () => {
    await MockAPI.logout();
    setCurrentUser(null);
    setView("home");
    showToast("Successfully signed out");
  };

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

  // Views Mapping
  const renderView = () => {
    if (activeItem) return null; // Handled by overlay

    switch (view) {
      case "home":
        return (
          <HomeView
            resources={resources}
            navigate={handleNav}
            setActiveItem={setActiveItem}
          />
        );
      case "dashboard":
        return (
          <DashboardView
            user={currentUser}
            resources={resources}
            navigate={handleNav}
          />
        );
      case "library":
      case "pyqs":
      case "store":
        return (
          <LibraryView
            resources={filteredResources}
            loading={loading}
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            setActiveItem={setActiveItem}
            viewType={view}
          />
        );
      case "login":
        return <LoginView onLogin={handleLogin} navigate={handleNav} />;
      case "register":
        return <RegisterView onLogin={handleLogin} navigate={handleNav} />;
      default:
        return <NotFoundView navigate={handleNav} />;
    }
  };

  if (authLoading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={32} />
      </div>
    );

  return (
    <div className="min-h-screen text-slate-900 flex flex-col hero-gradient">
      <GlobalStyles />
      {toast && <Toast message={toast.message} type={toast.type} />}

      {/* --- HEADER --- */}
      <header className="fixed top-0 inset-x-0 z-50 glass-nav">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <div
              onClick={() => handleNav("home")}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-extrabold text-xl shadow-xl shadow-slate-900/10 transition-transform group-hover:scale-105">
                IT
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                NotesHub
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {["home", "library", "pyqs", "dashboard"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleNav(tab)}
                  className={`capitalize px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    view === tab
                      ? "bg-slate-100 text-slate-900"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {tab === "pyqs" ? "Exam Prep" : tab}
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
                placeholder="Search resources..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 bg-white hover:bg-white focus:bg-white border border-slate-200 focus:border-blue-200 rounded-full text-sm w-64 transition-all outline-none focus:ring-4 focus:ring-blue-500/10 shadow-sm"
              />
            </div>

            {currentUser ? (
              <>
                <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                  <Bell size={20} />
                  <span className="absolute top-1.5 right-2 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
                </button>
                <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

                {/* User Dropdown Trigger */}
                <div className="flex items-center gap-3 group relative cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">
                    {currentUser.avatar}
                  </div>
                  <span className="hidden sm:block text-sm font-bold text-slate-700">
                    {currentUser.name.split(" ")[0]}
                  </span>

                  {/* Dropdown Menu */}
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0">
                    <button
                      onClick={() => handleNav("dashboard")}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600 flex items-center gap-2"
                    >
                      <LayoutGrid size={16} /> Dashboard
                    </button>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                    >
                      <LogOut size={16} /> Sign Out
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <Button onClick={() => handleNav("login")} size="sm">
                Sign In
              </Button>
            )}

            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden p-2 text-slate-600"
            >
              {mobileMenu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* --- PAGE CONTENT CONTAINER --- */}
      <main className="pt-20 pb-20 px-4 sm:px-6 lg:px-8 max-w-[1500px] mx-auto w-full flex-1">
        {renderView()}

        {/* DETAIL OVERLAY (Global) */}
        {activeItem && (
          <div className="animate-enter">
            <button
              onClick={() => setActiveItem(null)}
              className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
            >
              <ChevronLeft size={16} /> Back to Library
            </button>

            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid lg:grid-cols-3">
              <div className="lg:col-span-2 bg-slate-50 p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-center items-center min-h-[400px] relative">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-70"></div>
                <div className="relative bg-white shadow-2xl rounded-2xl w-3/4 aspect-[3/4] flex flex-col items-center justify-center p-8 text-center border border-slate-100 transform transition-transform hover:scale-[1.02] duration-500">
                  <div
                    className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-8 shadow-lg ${
                      activeItem.subject === "DSA"
                        ? "bg-purple-500 text-white"
                        : "bg-blue-600 text-white"
                    }`}
                  >
                    <FileText size={40} />
                  </div>
                  <h3 className="font-bold text-slate-900 text-2xl mb-2">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-slate-400">
                    Preview Mode • Page 1 of 24
                  </p>

                  {activeItem.isPremium && (
                    <div className="mt-8 flex items-center gap-2 bg-amber-50 text-amber-700 px-4 py-2 rounded-full text-sm font-bold border border-amber-100">
                      <Sparkles size={14} /> Cheat Sheet
                    </div>
                  )}
                </div>
              </div>

              <div className="p-8 lg:p-12 flex flex-col h-full">
                <div className="flex items-start justify-between mb-8">
                  <Badge
                    color={activeItem.subject === "DSA" ? "purple" : "blue"}
                  >
                    {activeItem.subject}
                  </Badge>
                  <div className="flex gap-2">
                    <button
                      onClick={() => showToast("Saved to Dashboard")}
                      className="p-2 rounded-lg border border-slate-200 text-slate-400 hover:text-blue-600 hover:border-blue-200 transition-colors"
                    >
                      <Bookmark size={18} />
                    </button>
                  </div>
                </div>

                <h1 className="text-3xl font-extrabold text-slate-900 mb-6 leading-tight">
                  {activeItem.title}
                </h1>
                <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                  {activeItem.desc}
                </p>

                <div className="mt-auto space-y-4">
                  <Button
                    variant="primary"
                    className="w-full justify-center py-4 text-lg font-bold shadow-xl shadow-blue-900/10"
                    icon={Download}
                    onClick={() => showToast("Download Started")}
                  >
                    Download Free PDF
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold text-lg">
                  IT
                </div>
                <span className="text-xl font-bold text-slate-900">
                  NotesHub
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
                Empowering the next generation of engineers with accessible,
                high-quality study resources. Open source and student-first.
              </p>
              <div className="flex gap-4">
                {[Twitter, Github, Linkedin, Mail].map((Icon, i) => (
                  <button
                    key={i}
                    className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-slate-900 hover:text-white transition-all"
                  >
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>
            {/* ... Footer Links ... */}
            <div className="col-span-1 md:col-span-2 lg:col-span-3 grid grid-cols-2 sm:grid-cols-3 gap-8">
              <div>
                <h4 className="font-bold text-slate-900 mb-6">Platform</h4>
                <ul className="space-y-4 text-sm text-slate-500">
                  <li
                    onClick={() => handleNav("library")}
                    className="hover:text-blue-600 cursor-pointer"
                  >
                    Browse Library
                  </li>
                  <li
                    onClick={() => handleNav("store")}
                    className="hover:text-blue-600 cursor-pointer"
                  >
                    Cheat Sheets
                  </li>
                  <li
                    onClick={() => handleNav("404")}
                    className="hover:text-blue-600 cursor-pointer"
                  >
                    Test 404 Page
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-6">Support</h4>
                <ul className="space-y-4 text-sm text-slate-500">
                  <li className="hover:text-blue-600 cursor-pointer">
                    Help Center
                  </li>
                  <li className="hover:text-blue-600 cursor-pointer">
                    Report Issue
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-100 mt-20 pt-8 text-sm text-slate-400">
            © 2025 ITNotesHub Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- SUB-VIEWS (Extracted for cleaner App component) ---

const HomeView = ({ resources, navigate, setActiveItem }) => (
  <div className="space-y-32 py-16 animate-enter">
    {/* HERO SECTION */}
    <section className="relative grid lg:grid-cols-2 gap-16 items-center">
      <div className="text-left space-y-10 relative z-10">
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-200 shadow-xl shadow-slate-200/50 text-slate-800 text-sm font-bold uppercase tracking-widest mb-6 transition-transform hover:scale-105 cursor-default">
          <Sparkles size={16} className="text-yellow-500 fill-yellow-500" />
          <span className="bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Community Driven • Free Forever
          </span>
        </div>

        <h1 className="text-6xl md:text-8xl font-extrabold text-slate-900 tracking-tight leading-[1] drop-shadow-sm">
          Notes that are <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
            Engineered to Excel.
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-600 max-w-xl leading-relaxed font-medium">
          The ultimate open-source library for engineering students.
          High-quality handwritten notes, verified PYQ solutions, and
          last-minute cheat sheets.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 pt-4">
          <Button
            size="lg"
            onClick={() => navigate("library")}
            icon={ArrowRight}
            className="h-16 px-10 text-xl shadow-2xl shadow-blue-600/30 hover:shadow-blue-600/50 hover:scale-105 transition-all duration-300"
          >
            Start Learning
          </Button>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate("pyqs")}
            icon={FileText}
            className="h-16 px-10 text-xl bg-white border-slate-200 shadow-xl shadow-slate-200/50 hover:scale-105 transition-all duration-300"
          >
            View Papers
          </Button>
        </div>

        <div className="flex items-center gap-6 pt-4">
          <div className="flex -space-x-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`w-12 h-12 rounded-full border-4 border-white bg-slate-200 shadow-md bg-cover`}
                style={{
                  backgroundImage: `url(https://i.pravatar.cc/100?img=${
                    i + 10
                  })`,
                }}
              ></div>
            ))}
            <div className="w-12 h-12 rounded-full border-4 border-white bg-slate-900 text-white flex items-center justify-center text-xs font-bold shadow-md">
              +15k
            </div>
          </div>
          <div className="text-sm font-bold text-slate-600">
            <div className="text-slate-900 text-lg">Trusted by 15,000+</div>
            <div className="text-slate-400 font-medium">
              Engineering Students
            </div>
          </div>
        </div>
      </div>

      {/* Hero Visuals */}
      <div className="relative hidden lg:block perspective-[2000px] group">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-400/20 via-purple-400/20 to-pink-400/20 rounded-full blur-[100px] animate-pulse"></div>

        {/* Floating Cards Composition */}
        <div className="relative transform rotate-y-[-12deg] rotate-x-[5deg] group-hover:rotate-y-[-5deg] group-hover:rotate-x-[0deg] transition-all duration-700 ease-out">
          {/* Back Card */}
          <div className="absolute top-10 -right-10 bg-white p-6 rounded-[2rem] shadow-2xl border border-slate-100 opacity-60 scale-90 blur-[1px]">
            <div className="w-64 h-80"></div>
          </div>

          {/* Main Card */}
          <div className="relative bg-white/80 backdrop-blur-2xl border border-white/60 p-10 rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)]">
            <div className="flex justify-between items-start mb-10">
              <div>
                <Badge color="purple" className="mb-2">
                  Top Rated
                </Badge>
                <h3 className="text-3xl font-extrabold text-slate-900">
                  Data Structures
                </h3>
                <p className="text-slate-500 font-medium text-lg mt-1">
                  Graph Algorithms • Unit 3
                </p>
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl flex items-center justify-center text-purple-600 shadow-inner">
                <LayoutGrid size={32} />
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <FileText size={20} />
                </div>
                <div className="flex-1">
                  <div className="h-2.5 bg-slate-200 rounded-full w-24 mb-2"></div>
                  <div className="h-2 bg-slate-100 rounded-full w-16"></div>
                </div>
                <Download size={20} className="text-slate-300" />
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 size={20} />
                </div>
                <div className="flex-1">
                  <div className="h-2.5 bg-slate-200 rounded-full w-32 mb-2"></div>
                  <div className="h-2 bg-slate-100 rounded-full w-20"></div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex justify-between items-center">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-slate-300 border-2 border-white"></div>
                <div className="w-8 h-8 rounded-full bg-slate-400 border-2 border-white"></div>
              </div>
              <Button size="md" className="rounded-xl font-bold">
                Preview Note
              </Button>
            </div>
          </div>

          {/* Floating Element */}
          <div
            className="absolute -bottom-10 -left-10 bg-white p-5 rounded-3xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.15)] animate-bounce"
            style={{ animationDuration: "3s" }}
          >
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-2 rounded-full">
                <CheckCircle2 size={24} className="text-green-600" />
              </div>
              <div>
                <div className="font-bold text-slate-900">Verified</div>
                <div className="text-xs text-slate-500">By Toppers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* STATS */}
    <section className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-slate-200">
      {[
        { label: "Active Learners", val: "15,000+", icon: User },
        { label: "Total Resources", val: "2,400+", icon: FileText },
        { label: "Institutions", val: "50+", icon: GraduationCap },
        { label: "Contributors", val: "120+", icon: Trophy },
      ].map((stat, idx) => (
        <div
          key={idx}
          className="flex flex-col items-center justify-center text-center space-y-2 group"
        >
          <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors mb-2">
            <stat.icon size={24} />
          </div>
          <div className="text-3xl font-extrabold text-slate-900">
            {stat.val}
          </div>
          <div className="text-sm font-bold text-slate-400 uppercase tracking-wide">
            {stat.label}
          </div>
        </div>
      ))}
    </section>

    <section>
      <div className="flex items-end justify-between mb-12">
        <div>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4 flex items-center gap-3">
            <span className="bg-rose-100 p-2 rounded-xl">
              <Flame className="text-rose-500" size={32} fill="currentColor" />
            </span>
            Trending Now
          </h2>
          <p className="text-lg text-slate-500 max-w-2xl">
            Most downloaded resources by students from your university this
            week.
          </p>
        </div>
        <Button
          variant="ghost"
          onClick={() => navigate("library")}
          className="hidden sm:flex group text-blue-600 hover:bg-blue-50"
        >
          View Full Library{" "}
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {resources.slice(0, 4).map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className="group relative bg-white rounded-[2rem] border border-slate-200 p-6 hover:shadow-2xl hover:shadow-blue-900/10 hover:-translate-y-2 transition-all duration-300 cursor-pointer h-full flex flex-col"
          >
            <div className="absolute top-6 right-6 z-10">
              <div className="bg-white/90 backdrop-blur border border-slate-100 shadow-sm px-3 py-1 rounded-full text-xs font-bold text-slate-600 flex items-center gap-1">
                <Star size={12} className="text-amber-400 fill-amber-400" />{" "}
                {item.rating}
              </div>
            </div>

            <div className="mb-6 relative">
              <div
                className={`w-20 h-20 rounded-3xl flex items-center justify-center text-2xl shadow-lg mb-6 ${
                  item.subject === "DSA"
                    ? "bg-purple-100 text-purple-600"
                    : "bg-blue-100 text-blue-600"
                }`}
              >
                {item.subject === "DSA" ? (
                  <LayoutGrid size={32} />
                ) : (
                  <FileText size={32} />
                )}
              </div>

              <Badge color={item.subject === "DSA" ? "purple" : "blue"}>
                {item.subject}
              </Badge>
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug group-hover:text-blue-600 transition-colors">
              {item.title}
            </h3>

            <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-2">
              {item.desc}
            </p>

            <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-1">
                  Downloads
                </span>
                <span className="text-sm font-bold text-slate-900 flex items-center gap-1">
                  <Download size={14} /> {item.downloads}
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-slate-50 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm">
                <ArrowRight size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Massive CTA */}
    <section className="relative overflow-hidden rounded-[3rem] bg-slate-900 px-8 py-24 text-center text-white shadow-2xl">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500/30 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-purple-500/30 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-blue-200 text-sm font-bold">
          <Zap size={16} className="fill-blue-200" /> Start optimizing your
          grades
        </div>
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Ready to join the <br />
          <span className="text-blue-400">Top 1%?</span>
        </h2>
        <p className="text-slate-300 text-xl leading-relaxed">
          Get unlimited access to thousands of handwritten notes, expert
          solutions, and exam strategies. No credit card required.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            variant="premium"
            size="lg"
            className="h-14 px-8 text-lg w-full sm:w-auto"
            onClick={() => navigate("register")}
          >
            Get Started for Free
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-14 px-8 text-lg border-slate-700 text-white hover:bg-white/5 hover:text-white hover:border-white w-full sm:w-auto"
          >
            Explore Library
          </Button>
        </div>
      </div>
    </section>
  </div>
);

const LibraryView = ({
  resources,
  loading,
  activeFilter,
  setActiveFilter,
  setActiveItem,
  viewType,
}) => (
  <div className="flex flex-col lg:flex-row gap-8 animate-enter">
    <div className="w-64 shrink-0 hidden lg:block sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto pr-4">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-8">
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
            Categories
          </h3>
          <div className="space-y-1">
            {[
              { id: "all", label: "All Resources", icon: LayoutGrid },
              { id: "note", label: "Lecture Notes", icon: BookOpen },
              { id: "pyq", label: "Question Papers", icon: FileText },
              { id: "premium", label: "Cheat Sheets", icon: Sparkles },
            ].map((type) => (
              <button
                key={type.id}
                onClick={() =>
                  setActiveFilter((prev) => ({ ...prev, type: type.id }))
                }
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeFilter.type === type.id
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <type.icon
                  size={18}
                  className={
                    activeFilter.type === type.id
                      ? "text-blue-600"
                      : "text-slate-400"
                  }
                />
                {type.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
            Subjects
          </h3>
          <div className="space-y-1">
            {MOCK_DB.subjects.map((sub) => (
              <button
                key={sub.id}
                onClick={() =>
                  setActiveFilter((prev) => ({ ...prev, subject: sub.id }))
                }
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  activeFilter.subject === sub.id
                    ? "bg-slate-50 text-slate-900 font-bold"
                    : "text-slate-500 hover:text-slate-700"
                }`}
              >
                <span className={`w-2 h-2 rounded-full bg-${sub.color}-500`} />{" "}
                {sub.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>

    <div className="flex-1 min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {viewType === "store"
              ? "Cheat Sheets"
              : viewType === "pyqs"
              ? "Question Papers"
              : "Library"}
          </h2>
          <p className="text-slate-500 text-sm">
            Showing {resources.length} resources
          </p>
        </div>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="bg-white h-64 rounded-2xl border border-slate-100 animate-pulse"
            />
          ))}
        </div>
      ) : resources.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 text-center bg-white rounded-3xl border border-slate-200 border-dashed">
          <Search className="text-slate-400 mb-4" size={32} />
          <h3 className="text-xl font-bold text-slate-900">
            No resources found
          </h3>
          <p className="text-slate-500 mt-2">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 animate-enter">
          {resources.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="bg-white rounded-2xl border border-slate-200 p-0 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 cursor-pointer flex flex-col h-full relative overflow-hidden group"
            >
              <div
                className={`h-2 w-full bg-${
                  item.subject === "DSA"
                    ? "purple"
                    : item.subject === "OS"
                    ? "blue"
                    : "emerald"
                }-500`}
              ></div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <Badge
                    color={
                      item.subject === "DSA"
                        ? "purple"
                        : item.subject === "OS"
                        ? "blue"
                        : "emerald"
                    }
                  >
                    {item.subject}
                  </Badge>
                  {item.isPremium && (
                    <Sparkles
                      size={16}
                      className="text-amber-500 fill-amber-500"
                    />
                  )}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 leading-snug group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 mb-6 line-clamp-2 leading-relaxed">
                  {item.desc}
                </p>
                <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                    <span className="flex items-center gap-1">
                      <Download size={14} /> {item.downloads}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star
                        size={14}
                        className="text-amber-400"
                        fill="currentColor"
                      />{" "}
                      {item.rating}
                    </span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-50 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center transition-colors">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);
