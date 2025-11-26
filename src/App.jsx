import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
  Navigate,
  Link,
} from "react-router-dom";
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
  Trash2,
  Save,
  Edit3,
  Briefcase,
  Layers,
  XCircle,
  Compass,
  Grid,
} from "lucide-react";

// --- GLOBAL STYLES ---
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
    :root { --font-sans: 'Plus Jakarta Sans', sans-serif; }
    body { font-family: var(--font-sans); background-color: #F8FAFC; color: #0F172A; overflow-x: hidden; }
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #94A3B8; border-radius: 4px; border: 2px solid #F8FAFC; }
    ::-webkit-scrollbar-thumb:hover { background: #64748B; }
    
    /* Advanced Glassmorphism */
    .glass-panel { 
      background: rgba(255, 255, 255, 0.65); 
      backdrop-filter: blur(16px); 
      -webkit-backdrop-filter: blur(16px); 
      border: 1px solid rgba(255, 255, 255, 0.9);
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.05);
    }
    
    .glass-nav { 
      background: rgba(255, 255, 255, 0.85); 
      backdrop-filter: blur(24px); 
      border: 1px solid rgba(255, 255, 255, 0.3);
      box-shadow: 0 10px 40px -10px rgba(0,0,0,0.05);
    }

    .animate-enter { animation: enter 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
    @keyframes enter { from { opacity: 0; transform: translateY(15px) scale(0.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
    
    .hero-gradient { 
      background: 
        radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.08) 0%, transparent 50%), 
        radial-gradient(circle at 100% 100%, rgba(139, 92, 246, 0.08) 0%, transparent 50%),
        radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.8) 0%, rgba(248, 250, 252, 1) 100%);
    }
  `}</style>
);

// --- API CONFIG ---
const API_URL = "https://backend-demo-qjeq.onrender.com/api";
const api = axios.create({ baseURL: API_URL });
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("notesHubToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// --- UI PRIMITIVES ---
const Badge = ({ children, color = "blue", className = "" }) => {
  const styles = {
    blue: "bg-blue-50 text-blue-600 ring-blue-500/20",
    purple: "bg-purple-50 text-purple-600 ring-purple-500/20",
    emerald: "bg-emerald-50 text-emerald-600 ring-emerald-500/20",
    orange: "bg-orange-50 text-orange-600 ring-orange-500/20",
    slate: "bg-slate-100 text-slate-600 ring-slate-500/20",
  };
  return (
    <span
      className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ring-1 ring-inset ${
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
  disabled,
}) => {
  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };
  const variants = {
    primary:
      "bg-slate-900 text-white hover:bg-slate-800 shadow-xl shadow-slate-900/20 hover:shadow-slate-900/30 hover:-translate-y-0.5",
    secondary:
      "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm hover:-translate-y-0.5",
    ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
    premium:
      "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 border border-transparent",
    danger:
      "bg-white text-rose-600 border border-rose-100 hover:bg-rose-50 hover:border-rose-200",
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={loading || disabled}
      className={`inline-flex items-center justify-center gap-2.5 rounded-2xl font-bold transition-all duration-300 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        Icon && <Icon size={size === "lg" ? 20 : 18} strokeWidth={2.5} />
      )}
      {children}
    </button>
  );
};

const Toast = ({ message, type = "success" }) => (
  <div className="fixed bottom-8 right-8 z-[100] animate-enter">
    <div
      className={`flex items-center gap-4 px-6 py-4 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] border backdrop-blur-xl ${
        type === "success"
          ? "bg-white/90 border-emerald-100 text-emerald-900"
          : "bg-white/90 border-rose-100 text-rose-900"
      }`}
    >
      <div
        className={`p-2 rounded-full ${
          type === "success"
            ? "bg-emerald-100 text-emerald-600"
            : "bg-rose-100 text-rose-600"
        }`}
      >
        {type === "success" ? (
          <CheckCircle2 size={18} strokeWidth={3} />
        ) : (
          <AlertCircle size={18} strokeWidth={3} />
        )}
      </div>
      <span className="font-bold text-sm">{message}</span>
    </div>
  </div>
);

// --- COMPONENTS ---

const Navbar = ({ user, handleLogout, mobileMenu, setMobileMenu }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-6 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <div className="max-w-5xl mx-auto pointer-events-auto">
        <div className="glass-nav rounded-full px-6 h-16 flex items-center justify-between transition-all duration-300">
          {/* Logo */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-9 h-9 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black text-lg shadow-lg shadow-slate-900/20 transition-transform group-hover:scale-110 group-active:scale-95">
              IT
            </div>
            <span className="hidden sm:block text-lg font-bold tracking-tight text-slate-900">
              NotesHub
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center bg-slate-100/50 p-1.5 rounded-full border border-slate-200/50 backdrop-blur-sm">
            {[
              { path: "/", label: "Home", icon: Home },
              { path: "/library", label: "Library", icon: Compass },
              { path: "/pyqs", label: "Papers", icon: FileText },
              { path: "/dashboard", label: "Dashboard", icon: LayoutGrid },
            ].map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                  isActive(link.path)
                    ? "bg-white text-slate-900 shadow-sm scale-105"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-200/50"
                }`}
              >
                <link.icon
                  size={16}
                  strokeWidth={2.5}
                  className={
                    isActive(link.path) ? "text-blue-600" : "opacity-70"
                  }
                />
                {link.label}
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-2 pl-1 pr-1 py-1 rounded-full hover:bg-slate-100 transition-all">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-white flex items-center justify-center text-xs font-bold shadow-md border-2 border-white">
                    {user.avatar || user.name?.[0]}
                  </div>
                </button>
                {/* Dropdown */}
                <div className="absolute top-full right-0 mt-4 w-64 bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.15)] border border-slate-100 p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0 origin-top-right">
                  <div className="px-4 py-3 mb-2 border-b border-slate-50">
                    <p className="text-sm font-bold text-slate-900">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {user.email}
                    </p>
                  </div>
                  <button
                    onClick={() => navigate("/dashboard")}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                  >
                    <LayoutGrid size={18} /> Dashboard
                  </button>
                  <button
                    onClick={() => navigate("/upload")}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                  >
                    <UploadCloud size={18} /> Upload Notes
                  </button>
                  <div className="h-px bg-slate-50 my-1"></div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <LogOut size={18} /> Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-sm font-bold text-slate-600 hover:text-slate-900 px-3 py-2"
                >
                  Log in
                </Link>
                <Button
                  onClick={() => navigate("/register")}
                  size="sm"
                  variant="primary"
                  className="rounded-full px-5"
                >
                  Join Free
                </Button>
              </div>
            )}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-full"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-white border-t border-slate-200 pt-16 pb-8 mt-auto">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black text-xl shadow-lg">
              IT
            </div>
            <span className="text-xl font-bold text-slate-900">NotesHub</span>
          </div>
          <p className="text-slate-500 leading-relaxed max-w-sm">
            The open-source academic resource platform built by engineers, for
            engineers. Join the movement to democratize education.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-slate-900 mb-6">Platform</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li>
              <Link to="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/library"
                className="hover:text-blue-600 transition-colors"
              >
                Library
              </Link>
            </li>
            <li>
              <Link
                to="/upload"
                className="hover:text-blue-600 transition-colors"
              >
                Contribute
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-slate-900 mb-6">Community</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li>
              <span className="hover:text-blue-600 transition-colors cursor-pointer">
                Discord
              </span>
            </li>
            <li>
              <span className="hover:text-blue-600 transition-colors cursor-pointer">
                GitHub
              </span>
            </li>
            <li>
              <span className="hover:text-blue-600 transition-colors cursor-pointer">
                Twitter
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400 font-medium">
        <p>© 2025 ITNotesHub Inc. Open Source.</p>
        <div className="flex gap-6">
          <span className="hover:text-slate-600 cursor-pointer">Privacy</span>
          <span className="hover:text-slate-600 cursor-pointer">Terms</span>
        </div>
      </div>
    </div>
  </footer>
);

const AuthLayout = ({ title, subtitle, children }) => (
  <div className="min-h-screen flex items-center justify-center px-4 py-20 animate-enter">
    <div className="glass-panel p-8 md:p-12 rounded-[2.5rem] shadow-2xl w-full max-w-md relative overflow-hidden border border-white/50">
      <div className="text-center mb-10">
        <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-xl shadow-slate-900/20 mx-auto mb-6">
          IT
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-2">{title}</h2>
        <p className="text-slate-500 font-medium">{subtitle}</p>
      </div>
      {children}
    </div>
  </div>
);

const LoginView = ({ onLogin }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/auth/login", {
        email: e.target.email.value,
        password: e.target.password.value,
      });
      localStorage.setItem("notesHubToken", data.session.access_token);
      await onLogin();
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthLayout title="Welcome Back" subtitle="Continue your learning journey">
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="p-4 bg-rose-50 text-rose-600 text-sm rounded-2xl flex items-center gap-3 font-medium">
            <AlertCircle size={18} /> {error}
          </div>
        )}
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Email
          </label>
          <input
            name="email"
            type="email"
            required
            className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 bg-white/50 focus:bg-white focus:border-blue-500 outline-none text-sm font-medium transition-all"
            placeholder="student@university.edu"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Password
          </label>
          <input
            name="password"
            type="password"
            required
            className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 bg-white/50 focus:bg-white focus:border-blue-500 outline-none text-sm font-medium transition-all"
            placeholder="••••••••"
          />
        </div>
        <Button
          type="submit"
          loading={loading}
          className="w-full justify-center py-4 text-base mt-2"
        >
          Sign In
        </Button>
        <div className="text-center text-sm font-medium text-slate-500 mt-8">
          New here?{" "}
          <Link to="/register" className="text-blue-600 hover:text-blue-700">
            Create an account
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

const RegisterView = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/auth/register", {
        name: e.target.name.value,
        email: e.target.email.value,
        password: e.target.password.value,
      });
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthLayout
      title="Join NotesHub"
      subtitle="The massive library for engineers"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <div className="p-4 bg-rose-50 text-rose-600 text-sm rounded-2xl flex items-center gap-3 font-medium">
            <AlertCircle size={18} /> {error}
          </div>
        )}
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Name
          </label>
          <input
            name="name"
            required
            className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 bg-white/50 focus:bg-white focus:border-blue-500 outline-none text-sm font-medium transition-all"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Email
          </label>
          <input
            name="email"
            type="email"
            required
            className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 bg-white/50 focus:bg-white focus:border-blue-500 outline-none text-sm font-medium transition-all"
            placeholder="student@university.edu"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Password
          </label>
          <input
            name="password"
            type="password"
            required
            className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 bg-white/50 focus:bg-white focus:border-blue-500 outline-none text-sm font-medium transition-all"
            placeholder="Create a strong password"
          />
        </div>
        <Button
          type="submit"
          loading={loading}
          className="w-full justify-center py-4 text-base mt-2"
        >
          Create Account
        </Button>
        <div className="text-center text-sm font-medium text-slate-500 mt-8">
          Member?{" "}
          <Link to="/login" className="text-blue-600 hover:text-blue-700">
            Sign in
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

// --- PROFESSIONAL DASHBOARD ---
const DashboardView = ({ user, refreshUser, setActiveItem }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("uploads");
  const [data, setData] = useState({ uploads: [], saved: [] });
  const [loading, setLoading] = useState(true);
  const [profileName, setProfileName] = useState(user?.name || "");

  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const res = await api.get("/dashboard/data");
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm("Delete resource?")) return;
    try {
      await api.delete(`/resources/${id}`);
      fetchDashboardData();
    } catch {
      alert("Failed");
    }
  };
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await api.put("/auth/profile", { name: profileName });
      await refreshUser();
      alert("Updated");
    } catch {
      alert("Failed");
    }
  };
  const handleUnsave = async (e, id) => {
    e.stopPropagation();
    try {
      await api.post(`/resources/${id}/bookmark`);
      fetchDashboardData();
    } catch {}
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-enter">
      {/* Massive Banner */}
      <div className="relative rounded-[3rem] overflow-hidden bg-slate-900 text-white shadow-2xl mb-12 p-10 md:p-16">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/30 rounded-full blur-[120px] -mr-40 -mt-40"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} className="text-yellow-400" /> Student
              Dashboard
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight">
              Hello, {user?.name?.split(" ")[0]}!
            </h1>
            <div className="flex gap-10 pt-2">
              {[
                { label: "Contributions", val: data.uploads.length },
                { label: "Saved Items", val: data.saved.length },
                { label: "Reputation", val: user?.points || 0 },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-bold">{s.val}</div>
                  <div className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Button
            onClick={() => navigate("/upload")}
            variant="premium"
            icon={UploadCloud}
            size="lg"
            className="shadow-blue-900/50"
          >
            Upload Note
          </Button>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="grid lg:grid-cols-4 gap-10">
        {/* Sidebar Tabs */}
        <div className="lg:col-span-1 space-y-2">
          {[
            { id: "uploads", label: "My Uploads", icon: Layers },
            { id: "saved", label: "Saved Library", icon: Bookmark },
            { id: "settings", label: "Settings", icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-white text-blue-600 shadow-xl shadow-blue-900/5 scale-105"
                  : "text-slate-500 hover:bg-white hover:text-slate-700"
              }`}
            >
              <tab.icon
                size={20}
                strokeWidth={activeTab === tab.id ? 2.5 : 2}
              />{" "}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Panel */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="animate-spin text-slate-300" size={40} />
            </div>
          ) : (
            <div className="space-y-6 animate-enter">
              {activeTab === "uploads" && (
                <>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">
                    Your Uploads
                  </h2>
                  {data.uploads.length === 0 ? (
                    <div className="p-12 text-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50">
                      <UploadCloud
                        className="mx-auto text-slate-300 mb-4"
                        size={48}
                      />
                      <p className="text-slate-500 font-medium">
                        You haven't uploaded any notes yet.
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-4">
                      {data.uploads.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => setActiveItem(item)}
                          className="group flex items-center justify-between p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
                        >
                          <div className="flex items-center gap-5">
                            <div className="w-14 h-14 rounded-2xl bg-slate-50 text-slate-600 flex items-center justify-center font-bold shadow-inner">
                              {item.branch}
                            </div>
                            <div>
                              <h4 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                {item.title}
                              </h4>
                              <p className="text-sm text-slate-500 font-medium">
                                {item.subject} •{" "}
                                {new Date(item.created_at).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5 text-slate-400 font-bold text-xs bg-slate-50 px-3 py-1 rounded-full">
                              <Download size={14} /> {item.downloads}
                            </div>
                            <button
                              onClick={(e) => handleDelete(e, item.id)}
                              className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
              {activeTab === "saved" && (
                <>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">
                    Saved Collection
                  </h2>
                  {data.saved.length === 0 ? (
                    <div className="p-12 text-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50/50">
                      <Bookmark
                        className="mx-auto text-slate-300 mb-4"
                        size={48}
                      />
                      <p className="text-slate-500 font-medium">
                        No bookmarks found.
                      </p>
                    </div>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-6">
                      {data.saved.map((item) => (
                        <div
                          key={item.id}
                          onClick={() => setActiveItem(item)}
                          className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group relative"
                        >
                          <div className="absolute top-6 right-6">
                            <button
                              onClick={(e) => handleUnsave(e, item.id)}
                              className="w-8 h-8 bg-slate-50 rounded-full flex items-center justify-center text-blue-600 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                            >
                              <Bookmark size={16} fill="currentColor" />
                            </button>
                          </div>
                          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                            <FileText size={24} />
                          </div>
                          <h4 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1">
                            {item.title}
                          </h4>
                          <p className="text-sm text-slate-500 line-clamp-2 mb-6 h-10">
                            {item.description}
                          </p>
                          <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-wider">
                            <span>{item.subject}</span>
                            <span>{item.author}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
              {activeTab === "settings" && (
                <div className="bg-white p-8 rounded-[2rem] shadow-lg border border-slate-100">
                  <h2 className="text-2xl font-bold text-slate-900 mb-8">
                    Profile Settings
                  </h2>
                  <form
                    onSubmit={handleUpdateProfile}
                    className="space-y-6 max-w-lg"
                  >
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Display Name
                      </label>
                      <input
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none font-bold text-slate-900 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        Email Address
                      </label>
                      <input
                        value={user.email}
                        disabled
                        className="w-full px-5 py-3 rounded-xl border border-slate-100 bg-slate-50 text-slate-400 font-bold cursor-not-allowed"
                      />
                    </div>
                    <Button type="submit" icon={Save}>
                      Save Changes
                    </Button>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- MASSIVE LIBRARY ---
const LibraryView = ({
  resources,
  loading,
  activeFilter,
  setActiveFilter,
  setActiveItem,
  onBookmark,
}) => {
  const [search, setSearch] = useState("");

  // Advanced Filtering
  const filtered = resources.filter((r) => {
    const matchesSearch =
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.subject.toLowerCase().includes(search.toLowerCase());
    const matchesType =
      activeFilter.type === "all" || r.type === activeFilter.type;
    const matchesBranch =
      activeFilter.branch === "all" || r.branch === activeFilter.branch;
    const matchesYear =
      activeFilter.year === "all" || r.year === activeFilter.year;
    return matchesSearch && matchesType && matchesBranch && matchesYear;
  });

  return (
    <div className="max-w-[1600px] mx-auto px-4 py-12 animate-enter">
      {/* Library Header & Search */}
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-6">
        <h1 className="text-4xl md:text-6xl font-black text-slate-900">
          Explore the{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
            Library.
          </span>
        </h1>
        <p className="text-lg text-slate-500 font-medium">
          Search thousands of peer-reviewed notes, cheat sheets, and exam
          papers.
        </p>
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
          <div className="relative bg-white rounded-2xl shadow-xl flex items-center p-2">
            <Search className="ml-4 text-slate-400" size={24} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by topic, subject or author..."
              className="w-full px-4 py-3 text-lg font-medium outline-none text-slate-700 placeholder:text-slate-400 bg-transparent"
            />
            <button className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* FILTERS (DROPDOWNS) */}
      <div className="sticky top-24 z-40 bg-[#F8FAFC]/80 backdrop-blur-md py-4 mb-8 border-b border-slate-200/50">
        <div className="max-w-[1600px] mx-auto flex flex-wrap gap-4 items-center justify-center md:justify-between">
          <div className="flex flex-wrap gap-4 justify-center">
            {/* Filter Dropdowns */}
            <div className="relative">
              <select
                className="appearance-none pl-10 pr-10 py-3 rounded-xl bg-white border border-slate-200 font-bold text-slate-700 focus:ring-4 focus:ring-blue-500/10 outline-none cursor-pointer hover:border-slate-300 transition-all shadow-sm"
                value={activeFilter.type}
                onChange={(e) =>
                  setActiveFilter({ ...activeFilter, type: e.target.value })
                }
              >
                <option value="all">All Categories</option>
                <option value="note">Lecture Notes</option>
                <option value="pyq">Question Papers</option>
                <option value="premium">Cheat Sheets</option>
              </select>
              <Filter
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <ChevronRight
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 rotate-90"
                size={16}
              />
            </div>

            <div className="relative">
              <select
                className="appearance-none pl-10 pr-10 py-3 rounded-xl bg-white border border-slate-200 font-bold text-slate-700 focus:ring-4 focus:ring-blue-500/10 outline-none cursor-pointer hover:border-slate-300 transition-all shadow-sm"
                value={activeFilter.branch}
                onChange={(e) =>
                  setActiveFilter({ ...activeFilter, branch: e.target.value })
                }
              >
                <option value="all">All Branches</option>
                <option value="CS">Comp Sci</option>
                <option value="IT">Info Tech</option>
                <option value="ENTC">E & TC</option>
              </select>
              <Briefcase
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <ChevronRight
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 rotate-90"
                size={16}
              />
            </div>

            <div className="relative">
              <select
                className="appearance-none pl-10 pr-10 py-3 rounded-xl bg-white border border-slate-200 font-bold text-slate-700 focus:ring-4 focus:ring-blue-500/10 outline-none cursor-pointer hover:border-slate-300 transition-all shadow-sm"
                value={activeFilter.year}
                onChange={(e) =>
                  setActiveFilter({ ...activeFilter, year: e.target.value })
                }
              >
                <option value="all">All Years</option>
                <option value="FE">First Year</option>
                <option value="SE">Second Year</option>
                <option value="TE">Third Year</option>
                <option value="BE">Final Year</option>
              </select>
              <Calendar
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <ChevronRight
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 rotate-90"
                size={16}
              />
            </div>
          </div>

          <div className="text-slate-500 font-bold text-sm hidden md:block">
            {filtered.length} Resources
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="min-h-[500px]">
        {loading ? (
          <div className="py-20 flex justify-center">
            <Loader2 className="animate-spin text-slate-300" size={48} />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
            <div className="text-slate-300 mb-4 font-black text-6xl">?</div>
            <h3 className="text-xl font-bold text-slate-900">
              No results found
            </h3>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all cursor-pointer flex flex-col h-full relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${
                    item.branch === "CS"
                      ? "from-blue-500 to-cyan-500"
                      : "from-purple-500 to-pink-500"
                  }`}
                ></div>
                <div className="flex justify-between items-start mb-6">
                  <Badge color={item.branch === "CS" ? "blue" : "purple"}>
                    {item.branch}
                  </Badge>
                  {item.isPremium && (
                    <div className="bg-amber-100 text-amber-600 p-1.5 rounded-full">
                      <Sparkles size={14} fill="currentColor" />
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-4">
                  {item.subject}
                </p>
                <p className="text-sm text-slate-500 font-medium line-clamp-3 mb-8">
                  {item.description}
                </p>
                <div className="mt-auto pt-5 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                    <Download size={14} /> {item.downloads}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookmark(item.id);
                    }}
                    className="w-10 h-10 rounded-full bg-slate-50 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-center transition-colors"
                  >
                    <Bookmark size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --- UPLOAD FORM (MODERNIZED) ---
const UploadView = ({ onUploadSuccess }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    if (!selectedFile) {
      setError("File required");
      setLoading(false);
      return;
    }
    const f = new FormData();
    [
      "title",
      "subject",
      "branch",
      "year",
      "type",
      "unit",
      "description",
    ].forEach((k) => f.append(k, e.target[k].value));
    f.append("file", selectedFile);
    try {
      await api.post("/resources/upload", f);
      onUploadSuccess();
      navigate("/library");
    } catch (err) {
      setError("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 animate-enter">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-3xl border border-slate-100 relative">
        <button
          onClick={() => navigate("/dashboard")}
          className="absolute top-8 right-8 p-2 hover:bg-slate-50 rounded-full text-slate-400 hover:text-slate-900"
        >
          <X size={24} />
        </button>
        <div className="mb-10">
          <div className="w-16 h-16 bg-blue-600 text-white rounded-3xl flex items-center justify-center shadow-xl shadow-blue-600/20 mb-6">
            <UploadCloud size={32} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-2">
            Share Knowledge.
          </h2>
          <p className="text-slate-500 text-lg">
            Upload notes to help your peers and earn reputation.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-8">
          {error && (
            <div className="p-4 bg-rose-50 text-rose-600 rounded-2xl font-bold flex items-center gap-3">
              <AlertCircle /> {error}
            </div>
          )}
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { l: "Title", n: "title", p: "e.g. Graph Theory" },
              { l: "Subject", n: "subject", p: "e.g. DSA" },
              { l: "Unit", n: "unit", p: "e.g. Unit 1" },
            ].map((f) => (
              <div key={f.n} className={f.n === "title" ? "md:col-span-2" : ""}>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {f.l}
                </label>
                <input
                  name={f.n}
                  required
                  className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none font-bold text-slate-700 transition-all"
                  placeholder={f.p}
                />
              </div>
            ))}
            {[
              { l: "Branch", n: "branch", o: ["CS", "IT", "ENTC"] },
              { l: "Year", n: "year", o: ["FE", "SE", "TE", "BE"] },
              { l: "Type", n: "type", o: ["note", "pyq", "practical"] },
            ].map((s) => (
              <div key={s.n}>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  {s.l}
                </label>
                <select
                  name={s.n}
                  className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-blue-500 outline-none font-bold text-slate-700 appearance-none"
                >
                  {s.o.map((o) => (
                    <option key={o} value={o}>
                      {o.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Description
            </label>
            <textarea
              name="description"
              rows="3"
              required
              className="w-full px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-blue-500 outline-none font-medium text-slate-700 transition-all"
              placeholder="What's inside this resource?"
            />
          </div>
          <div className="border-2 border-dashed border-slate-200 rounded-3xl p-8 text-center hover:bg-slate-50 hover:border-blue-400 transition-all cursor-pointer relative">
            <input
              type="file"
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              accept=".pdf,.doc,.docx"
            />
            <div className="flex flex-col items-center gap-3 pointer-events-none">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                <FileText size={24} />
              </div>
              <span className="font-bold text-slate-700 text-lg">
                {selectedFile ? selectedFile.name : "Drop PDF file here"}
              </span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                Max 10MB
              </span>
            </div>
          </div>
          <Button type="submit" loading={loading} size="lg" className="w-full">
            Publish Resource
          </Button>
        </form>
      </div>
    </div>
  );
};

// --- HOME VIEW ---
const HomeView = ({ resources, setActiveItem }) => {
  const navigate = useNavigate();
  return (
    <div className="space-y-40 py-20 animate-enter">
      <section className="relative max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-10 z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-xs font-bold uppercase tracking-widest">
            <Sparkles size={14} className="text-amber-500" /> Community Driven
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.95] tracking-tight">
            Notes for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
              Top 1%
            </span>{" "}
            Engineers.
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-xl leading-relaxed">
            Access thousands of peer-reviewed notes, verified PYQ solutions, and
            cheat sheets. Free forever.
          </p>
          <div className="flex gap-4">
            <Button size="lg" onClick={() => navigate("/library")}>
              Start Learning <ArrowRight size={20} />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate("/upload")}
            >
              Upload Notes
            </Button>
          </div>
          <div className="flex items-center gap-6 pt-4 border-t border-slate-100">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-full border-4 border-white bg-slate-200 shadow-lg"
                  style={{
                    backgroundImage: `url(https://i.pravatar.cc/100?img=${
                      i + 10
                    })`,
                    backgroundSize: "cover",
                  }}
                ></div>
              ))}
            </div>
            <div className="text-sm font-bold text-slate-900">
              Trusted by
              <br />
              <span className="text-blue-600">15,000+ Students</span>
            </div>
          </div>
        </div>
        <div className="relative hidden lg:block">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20 rounded-full blur-[120px]"></div>
          <div className="relative bg-white/80 backdrop-blur-2xl p-8 rounded-[3rem] border border-white/50 shadow-2xl rotate-[-6deg] hover:rotate-0 transition-transform duration-700">
            <div className="flex justify-between items-start mb-8">
              <div>
                <Badge color="purple">Trending</Badge>
                <h3 className="text-3xl font-black text-slate-900 mt-2">
                  Data Structures
                </h3>
              </div>
              <div className="w-16 h-16 bg-blue-600 rounded-2xl text-white flex items-center justify-center shadow-lg">
                <LayoutGrid size={32} />
              </div>
            </div>
            <div className="space-y-4 mb-8">
              <div className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={20} />
                </div>
                <div className="h-2 w-24 bg-slate-100 rounded-full"></div>
              </div>
              <div className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                  <FileText size={20} />
                </div>
                <div className="h-2 w-32 bg-slate-100 rounded-full"></div>
              </div>
            </div>
            <Button className="w-full">Download Now</Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-black text-slate-900 mb-6">
            Everything you need to{" "}
            <span className="text-blue-600">ace your exams.</span>
          </h2>
          <p className="text-lg text-slate-500">
            Stop wasting time searching for quality material. We've curated the
            best resources for every subject.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: BookOpen,
              t: "Curated Notes",
              d: "Handwritten notes from university toppers, verified for accuracy.",
            },
            {
              icon: Zap,
              t: "Fast Revision",
              d: "Last-minute cheat sheets to help you revise entire units in minutes.",
            },
            {
              icon: Trophy,
              t: "Exam Focused",
              d: "Previous year questions and solved papers organized by unit.",
            },
          ].map((f, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <f.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{f.t}</h3>
              <p className="text-slate-500 leading-relaxed">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black text-slate-900 mb-4">
              Trending Now
            </h2>
            <p className="text-lg text-slate-500">Most downloaded this week</p>
          </div>
          <Button variant="ghost" onClick={() => navigate("/library")}>
            View All <ArrowRight />
          </Button>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {resources.slice(0, 4).map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-lg hover:-translate-y-2 transition-all cursor-pointer"
            >
              <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-bold shadow-md mb-6">
                {item.branch}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-1">
                {item.title}
              </h3>
              <p className="text-sm text-slate-500 mb-4">{item.subject}</p>
              <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                <span>
                  <Download size={14} className="inline mr-1" />
                  {item.downloads}
                </span>
                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-colors">
                  <ArrowRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// --- MAIN APP ---
export default function App() {
  const [user, setUser] = useState(null);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeItem, setActiveItem] = useState(null);
  const [activeFilter, setActiveFilter] = useState({
    type: "all",
    branch: "all",
    year: "all",
  });
  const [toast, setToast] = useState(null);

  const fetchUser = async () => {
    try {
      const { data } = await api.get("/auth/me");
      setUser(data);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };
  const fetchResources = async () => {
    const { data } = await api.get("/resources");
    setResources(data);
  };

  useEffect(() => {
    fetchUser();
    fetchResources();
  }, []);

  const showToast = (msg, type = "success") => {
    setToast({ message: msg, type });
    setTimeout(() => setToast(null), 3000);
  };
  const handleLogout = () => {
    localStorage.removeItem("notesHubToken");
    setUser(null);
    showToast("Signed Out");
  };
  const handleBookmark = async (id) => {
    if (!user) return showToast("Login Required", "error");
    try {
      await api.post(`/resources/${id}/bookmark`);
      showToast("Bookmark Updated");
    } catch {
      showToast("Failed", "error");
    }
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC]">
        <Loader2 className="animate-spin text-slate-400" size={40} />
      </div>
    );

  return (
    <Router>
      <div className="min-h-screen hero-gradient font-sans text-slate-900 flex flex-col">
        <GlobalStyles />
        {toast && <Toast message={toast.message} type={toast.type} />}
        <Navbar
          user={user}
          handleLogout={handleLogout}
          mobileMenu={mobileMenu}
          setMobileMenu={setMobileMenu}
        />
        <main className="pt-32 flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <HomeView resources={resources} setActiveItem={setActiveItem} />
              }
            />
            <Route path="/login" element={<LoginView onLogin={fetchUser} />} />
            <Route path="/register" element={<RegisterView />} />
            <Route
              path="/dashboard"
              element={
                user ? (
                  <DashboardView
                    user={user}
                    refreshUser={fetchUser}
                    setActiveItem={setActiveItem}
                  />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/upload"
              element={
                user ? (
                  <UploadView
                    onUploadSuccess={() => {
                      showToast("Upload Successful");
                      fetchResources();
                    }}
                  />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/library"
              element={
                <LibraryView
                  resources={resources}
                  loading={loading}
                  activeFilter={activeFilter}
                  setActiveFilter={setActiveFilter}
                  setActiveItem={setActiveItem}
                  onBookmark={handleBookmark}
                />
              }
            />
            <Route
              path="/pyqs"
              element={
                <LibraryView
                  resources={resources.filter((r) => r.type === "pyq")}
                  loading={loading}
                  activeFilter={activeFilter}
                  setActiveFilter={setActiveFilter}
                  setActiveItem={setActiveItem}
                  onBookmark={handleBookmark}
                />
              }
            />
          </Routes>
        </main>
        <Footer />

        {/* Global Detail Overlay */}
        {activeItem && (
          <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 animate-enter">
            <div className="bg-white w-full max-w-5xl h-[85vh] rounded-[2.5rem] shadow-2xl overflow-hidden grid lg:grid-cols-2 relative">
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-6 right-6 w-10 h-10 bg-white/50 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-all z-10"
              >
                <X size={20} />
              </button>
              <div className="bg-slate-50 p-10 flex flex-col justify-center items-center text-center border-r border-slate-100 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-50"></div>
                <div className="relative z-10 bg-white p-8 rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-white max-w-xs w-full transform transition-transform hover:scale-105 duration-500">
                  <div
                    className={`w-20 h-20 mx-auto rounded-3xl flex items-center justify-center text-white mb-6 shadow-lg ${
                      activeItem.branch === "CS"
                        ? "bg-blue-600"
                        : "bg-violet-600"
                    }`}
                  >
                    <FileText size={40} />
                  </div>
                  <h2 className="text-2xl font-black text-slate-900 mb-2">
                    {activeItem.title}
                  </h2>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-wide">
                    {activeItem.branch} • {activeItem.year}
                  </p>
                </div>
              </div>
              <div className="p-10 lg:p-16 flex flex-col h-full overflow-y-auto bg-white">
                <div className="flex items-center gap-3 mb-8">
                  <Badge color="blue">{activeItem.subject}</Badge>
                  <Badge color="slate">{activeItem.type}</Badge>
                </div>
                <h1 className="text-3xl font-black text-slate-900 mb-6 leading-tight">
                  {activeItem.title}
                </h1>
                <div className="flex items-center gap-4 text-sm font-bold text-slate-500 mb-8 pb-8 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <User size={16} /> {activeItem.author || "Community"}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />{" "}
                    {new Date(activeItem.created_at).toLocaleDateString()}
                  </div>
                </div>
                <p className="text-slate-600 text-lg leading-relaxed mb-10 flex-1">
                  {activeItem.description}
                </p>
                <div className="flex gap-4 mt-auto">
                  <a
                    href={activeItem.file_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1"
                  >
                    <Button size="lg" icon={Download} className="w-full">
                      Download PDF
                    </Button>
                  </a>
                  <button
                    onClick={() => handleBookmark(activeItem.id)}
                    className="w-14 h-14 rounded-2xl border-2 border-slate-100 flex items-center justify-center text-slate-400 hover:border-blue-500 hover:text-blue-600 transition-all"
                  >
                    <Bookmark size={24} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}
