import React, {
  useState,
  useEffect,
  createContext,
  useContext,
  useRef,
  useCallback,
} from "react";
import { createPortal } from "react-dom";

import {
  Calendar,
  Clock,
  Users,
  Briefcase,
  BarChart2,
  Settings,
  LogOut,
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Check,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  Bell,
  Moon,
  Sun,
  Eye,
  Filter,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Star,
  Zap,
  Shield,
  Globe,
  ArrowRight,
  Menu,
  Scissors,
  Heart,
  Sparkles,
  Coffee,
  Camera,
  Dumbbell,
  Stethoscope,
  Music,
  BookOpen,
  Phone,
  Mail,
  MapPin,
  TrendingUp,
  Award,
  Info,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

/* ─── Supabase ──────────────────────────────────────────────────── */

import { supabase } from "./lib/supabase";
/* ─── Fonts ─────────────────────────────────────────────────────── */

const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
  `}</style>
);

/* ─── Global Styles ─────────────────────────────────────────────── */
const GlobalStyles = () => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:          #0a0a0a;
      --bg2:         #100d14;
      --bg3:         #18141f;
      --bg4:         #1f1a27;
      --border:      rgba(141,95,177,.10);
      --border2:     rgba(141,95,177,.20);
      --text:        #ede8f5;
      --text2:       #a090bc;
      --text3:       #5e5472;
      --gold:        #8D5FB1;
      --gold-light:  #a87fcc;
      --gold-pale:   rgba(141,95,177,.10);
      --gold-glow:   rgba(141,95,177,.30);
      --teal:        #5D2E86;
      --teal-light:  #8452AC;
      --teal-pale:   rgba(93,46,134,.15);
      --wine:        #3d1a5c;
      --wine-light:  #5D2E86;
      --wine-pale:   rgba(61,26,92,.15);
      --success:     #3d6a5e;
      --error:       #8b2d2d;
      --warn:        #6a4a1e;
      --radius:      12px;
      --radius-lg:   20px;
      --shadow:      0 8px 32px rgba(0,0,0,.4);
      --shadow-lg:   0 24px 64px rgba(0,0,0,.6);
      --font-display: 'Cormorant Garamond', Georgia, serif;
      --font-body:    'DM Sans', system-ui, sans-serif;
    }

    html, body, #root { height: 100%; }
    body {
      font-family: var(--font-body);
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      font-size: 14px;
    }
    input, textarea, select, button { font-family: inherit; }
    button { cursor: pointer; border: none; outline: none; }
    input, textarea, select {
      outline: none; width: 100%;
      background: var(--bg3);
      border: 1.5px solid var(--border);
      border-radius: 8px;
      padding: 10px 14px;
      font-size: 13px;
      color: var(--text);
      transition: border-color .2s, box-shadow .2s;
    }
    input:focus, textarea:focus, select:focus {
      border-color: var(--gold);
      box-shadow: 0 0 0 3px var(--gold-pale);
    }
    select option { background: var(--bg3); color: var(--text); }
    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 3px; }

    @keyframes fadeIn { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
    @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
    @keyframes spin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes shimmer { 0%{opacity:.4} 50%{opacity:.7} 100%{opacity:.4} }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
    @keyframes glow { 0%,100%{box-shadow:0 0 20px var(--gold-glow)} 50%{box-shadow:0 0 40px var(--gold-glow)} }

    .fade-in { animation: fadeIn .35s ease forwards; }
    .loader { width:18px;height:18px;border:2px solid var(--border2);border-top-color:var(--gold);border-radius:50%;animation:spin .7s linear infinite; }

    .btn {
      display:inline-flex;align-items:center;gap:7px;
      padding:9px 18px;border-radius:8px;font-size:13px;font-weight:500;
      transition:all .2s;white-space:nowrap;
    }
    .btn-gold {
      background:linear-gradient(135deg,var(--gold),var(--teal-light));
      color:#fff;font-weight:600;
      box-shadow:0 2px 12px rgba(141,95,177,.35);
    }
    .btn-gold:hover { transform:translateY(-1px);box-shadow:0 4px 20px rgba(141,95,177,.55); }
    .btn-ghost { background:transparent;color:var(--text2);padding:8px;border-radius:8px; }
    .btn-ghost:hover { background:var(--bg3);color:var(--text); }
    .btn-outline { background:transparent;color:var(--text);border:1.5px solid var(--border2); }
    .btn-outline:hover { border-color:var(--gold);color:var(--gold); }
    .btn-danger { background:rgba(139,45,45,.15);color:#cf6a6a;border:1px solid rgba(139,45,45,.3); }
    .btn-danger:hover { background:rgba(139,45,45,.25); }
    .btn-sm { padding:6px 12px;font-size:12px; }

    .card {
      background:var(--bg2);
      border:1.5px solid var(--border);
      border-radius:var(--radius-lg);
    }

    .badge {
      display:inline-flex;align-items:center;gap:4px;
      padding:3px 10px;border-radius:999px;font-size:11px;font-weight:600;
    }
    .badge-gold   { background:var(--gold-pale);color:var(--gold); }
    .badge-teal   { background:var(--teal-pale);color:var(--teal-light); }
    .badge-wine   { background:var(--wine-pale);color:var(--wine-light); }
    .badge-muted  { background:rgba(255,255,255,.05);color:var(--text2); }
    .badge-green  { background:rgba(61,122,94,.15);color:#6dbe9a; }
    .badge-red    { background:rgba(139,45,45,.15);color:#cf6a6a; }

    .modal-overlay {
      position:fixed;inset:0;width:100vw;height:100vh;background:rgba(0,0,0,.7);backdrop-filter:blur(6px);
      display:grid;place-items:center;z-index:10000;padding:24px;
      animation:fadeIn .2s ease;
    }
    .modal {
      background:var(--bg2);border:1.5px solid var(--border2);
      border-radius:var(--radius-lg);padding:32px;
      width:min(100%, 540px);max-height:min(90vh, 820px);overflow-y:auto;
      box-shadow:var(--shadow-lg);animation:slideUp .25s ease; margin:0 auto;
    }

    .form-group { display:flex;flex-direction:column;gap:6px;margin-bottom:16px; }
    .form-group label { font-size:12px;font-weight:500;color:var(--text2); }
    .form-row { display:grid;grid-template-columns:1fr 1fr;gap:14px; }

    table { width:100%;border-collapse:collapse; }
    th { font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;
         color:var(--text3);padding:10px 16px;text-align:left;border-bottom:1px solid var(--border); }
    td { padding:12px 16px;font-size:13px;border-bottom:1px solid var(--border);vertical-align:middle; }
    tr:last-child td { border-bottom:none; }
    tr:hover td { background:rgba(255,255,255,.015); }

    .sidebar-item {
      display:flex;align-items:center;gap:10px;
      padding:10px 14px;border-radius:10px;font-size:13px;font-weight:400;
      color:var(--text2);cursor:pointer;transition:all .18s;user-select:none;
    }
    .sidebar-item:hover { background:var(--bg3);color:var(--text); }
    .sidebar-item.active { background:var(--gold-pale);color:var(--gold);font-weight:500; }

    .toast-container { position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px; }
    .toast {
      display:flex;align-items:center;gap:10px;
      padding:12px 18px;border-radius:12px;font-size:13px;font-weight:500;
      background:var(--bg3);border:1px solid var(--border2);
      box-shadow:var(--shadow);min-width:260px;
      animation:slideUp .3s ease forwards;
    }
    .toast-success { border-left:3px solid var(--teal-light); }
    .toast-error   { border-left:3px solid var(--wine-light); }
    .toast-info    { border-left:3px solid var(--gold); }

    .status-dot { width:7px;height:7px;border-radius:50%;display:inline-block; }
    .stat-card { padding:24px;position:relative;overflow:hidden;transition:transform .2s,box-shadow .2s; }
    .stat-card:hover { transform:translateY(-2px);box-shadow:var(--shadow); }

    .search-wrap { position:relative; }
    .search-wrap input { padding-left:36px; }
    .search-wrap svg { position:absolute;left:11px;top:50%;transform:translateY(-50%);color:var(--text3); }

    .chip {
      display:inline-flex;align-items:center;gap:5px;
      padding:5px 12px;border-radius:999px;font-size:12px;cursor:pointer;
      border:1px solid var(--border);color:var(--text2);transition:all .15s;font-weight:500;
    }
    .chip.active { background:var(--gold-pale);border-color:var(--gold);color:var(--gold); }
    .chip:not(.active):hover { border-color:var(--border2);color:var(--text); }

    .cal-day {
      min-height:90px;border:1px solid var(--border);border-radius:8px;
      padding:6px;cursor:pointer;transition:background .15s;
    }
    .cal-day:hover { background:var(--bg3); }
    .cal-day.today { border-color:var(--gold); }
    .cal-day.other-month { opacity:.35; }
    .cal-appt {
      font-size:10px;padding:2px 5px;border-radius:4px;
      background:var(--gold-pale);color:var(--gold);
      margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
    }

    .landing-input {
      background:rgba(255,255,255,.05);
      border:1px solid rgba(255,255,255,.1);
      border-radius:10px;padding:12px 16px;
      font-size:14px;color:#fff;width:100%;outline:none;
      transition:border-color .2s;font-family:var(--font-body);
    }
    .landing-input:focus { border-color:rgba(201,169,110,.5); }
    .landing-input::placeholder { color:rgba(255,255,255,.25); }
  `}</style>
);

/* ─── Toast ─────────────────────────────────────────────────────── */
const ToastCtx = createContext(null);
const useToast = () => useContext(ToastCtx);

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const add = (msg, type = "info") => {
    const id = Date.now();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  };
  const icons = {
    success: (
      <CheckCircle size={15} style={{ color: "#6dbe9a", flexShrink: 0 }} />
    ),
    error: <XCircle size={15} style={{ color: "#cf6a6a", flexShrink: 0 }} />,
    info: <Info size={15} style={{ color: "var(--gold)", flexShrink: 0 }} />,
  };
  return (
    <ToastCtx.Provider value={add}>
      {children}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast-${t.type}`}>
            {icons[t.type]}
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ─── Auth ──────────────────────────────────────────────────────── */
const AuthCtx = createContext(null);
const useAuth = () => useContext(AuthCtx);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user)
        setUser({
          ...session.user,
          name: session.user.user_metadata?.name || session.user.email,
        });
      setLoading(false);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session?.user)
        setUser({
          ...session.user,
          name: session.user.user_metadata?.name || session.user.email,
        });
      else setUser(null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const login = async (email, pass) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: pass,
    });
    return error ? "error" : "ok";
  };
  const register = async (name, email, pass) => {
    const { error } = await supabase.auth.signUp({
      email,
      password: pass,
      options: { data: { name } },
    });
    if (!error) return "ok";
    if (error.message?.includes("already")) return "exists";
    return "error";
  };
  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthCtx.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

/* ─── Seed Data ─────────────────────────────────────────────────── */
const SEED_PROFESSIONALS = [
  {
    name: "Ana Beatriz Silva",
    specialty: "Corte & Coloração",
    bio: "Especialista em coloração e técnicas de balayage com 8 anos de experiência.",
    avatar: "A",
    color: "#c9a96e",
  },
  {
    name: "Carlos Mendez",
    specialty: "Barba & Cabelo",
    bio: "Barbeiro clássico com técnicas tradicionais e modernas.",
    avatar: "C",
    color: "#3d8a7a",
  },
  {
    name: "Fernanda Lopes",
    specialty: "Estética Facial",
    bio: "Dermato-esteticista especializada em tratamentos anti-aging.",
    avatar: "F",
    color: "#a03850",
  },
  {
    name: "Ricardo Cunha",
    specialty: "Massoterapia",
    bio: "Massagista terapêutico com formação em shiatsu e relaxamento.",
    avatar: "R",
    color: "#7a5a9e",
  },
];

const SEED_SERVICES = [
  {
    name: "Corte Feminino",
    duration: 60,
    price: 120.0,
    category: "Cabelo",
    description: "Corte personalizado com lavagem e finalização.",
  },
  {
    name: "Coloração Completa",
    duration: 180,
    price: 380.0,
    category: "Cabelo",
    description: "Coloração e hidratação profunda.",
  },
  {
    name: "Balayage",
    duration: 240,
    price: 550.0,
    category: "Cabelo",
    description: "Técnica de iluminação natural e degradê.",
  },
  {
    name: "Corte Masculino",
    duration: 45,
    price: 75.0,
    category: "Cabelo",
    description: "Corte clássico ou moderno com finalização.",
  },
  {
    name: "Barba",
    duration: 30,
    price: 50.0,
    category: "Barba",
    description: "Modelagem e hidratação de barba.",
  },
  {
    name: "Limpeza de Pele",
    duration: 90,
    price: 200.0,
    category: "Estética",
    description: "Limpeza profunda com extração e máscara.",
  },
  {
    name: "Peeling Facial",
    duration: 60,
    price: 280.0,
    category: "Estética",
    description: "Peeling químico suave para renovação celular.",
  },
  {
    name: "Massagem Relaxante",
    duration: 60,
    price: 160.0,
    category: "Massagem",
    description: "Massagem corporal com óleos essenciais.",
  },
  {
    name: "Massagem Shiatsu",
    duration: 90,
    price: 220.0,
    category: "Massagem",
    description: "Técnica oriental de equilíbrio energético.",
  },
  {
    name: "Hidratação Capilar",
    duration: 60,
    price: 140.0,
    category: "Cabelo",
    description: "Tratamento intensivo de hidratação.",
  },
];

const SEED_CLIENTS = [
  {
    name: "Mariana Costa",
    phone: "(11) 99876-5432",
    email: "mariana@email.com",
    notes: "Prefere horários da manhã.",
  },
  {
    name: "Sofia Almeida",
    phone: "(11) 98765-4321",
    email: "sofia@email.com",
    notes: "Alérgica a amônia.",
  },
  {
    name: "Pedro Carvalho",
    phone: "(11) 97654-3210",
    email: "pedro@email.com",
    notes: "",
  },
  {
    name: "Letícia Gomes",
    phone: "(21) 96543-2109",
    email: "leticia@email.com",
    notes: "Cliente VIP.",
  },
  {
    name: "Rafael Santos",
    phone: "(31) 95432-1098",
    email: "rafael@email.com",
    notes: "",
  },
  {
    name: "Julia Ferreira",
    phone: "(11) 94321-0987",
    email: "julia@email.com",
    notes: "Pele sensível.",
  },
  {
    name: "Lucas Oliveira",
    phone: "(11) 93210-9876",
    email: "lucas@email.com",
    notes: "",
  },
  {
    name: "Amanda Ribeiro",
    phone: "(19) 92109-8765",
    email: "amanda@email.com",
    notes: "Prefere tarde.",
  },
  {
    name: "Thiago Pereira",
    phone: "(41) 91098-7654",
    email: "thiago@email.com",
    notes: "",
  },
  {
    name: "Carolina Lima",
    phone: "(11) 90987-6543",
    email: "carolina@email.com",
    notes: "Fidelidade há 3 anos.",
  },
];

const STATUS_CONFIG = {
  agendado: { label: "Agendado", color: "badge-gold", dot: "var(--gold)" },
  confirmado: {
    label: "Confirmado",
    color: "badge-teal",
    dot: "var(--teal-light)",
  },
  concluido: { label: "Concluído", color: "badge-green", dot: "#6dbe9a" },
  cancelado: { label: "Cancelado", color: "badge-red", dot: "#cf6a6a" },
};

/* ─── Modal ─────────────────────────────────────────────────────── */
function Modal({ title, onClose, children, maxWidth = 540 }) {
  return createPortal(
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal" style={{ maxWidth }} onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 24,
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 20,
              fontWeight: 600,
              color: "var(--text)",
            }}
          >
            {title}
          </h2>
          <button
            className="btn-ghost btn"
            style={{ padding: 6 }}
            onClick={onClose}
          >
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}

function Confirm({ msg, onConfirm, onCancel }) {
  return createPortal(
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal" style={{ maxWidth: 360, textAlign: "center" }} onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            width: 52,
            height: 52,
            background: "var(--wine-pale)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
          }}
        >
          <AlertTriangle size={24} style={{ color: "#cf6a6a" }} />
        </div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 18,
            marginBottom: 8,
          }}
        >
          Confirmar
        </h3>
        <p style={{ fontSize: 13, color: "var(--text2)", marginBottom: 24 }}>
          {msg}
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          <button className="btn btn-outline" onClick={onCancel}>
            Cancelar
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            Confirmar
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/* ─── LANDING PAGE ──────────────────────────────────────────────── */
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid rgba(255,255,255,.06)" }}>
      <div
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 4px",
          cursor: "pointer",
          gap: 16,
        }}
      >
        <span
          style={{
            fontSize: 15,
            fontWeight: 500,
            color: open ? "var(--gold)" : "rgba(255,255,255,.65)",
            transition: "color .2s",
          }}
        >
          {q}
        </span>
        <ChevronDown
          size={15}
          style={{
            color: "rgba(255,255,255,.3)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform .25s",
            flexShrink: 0,
          }}
        />
      </div>
      {open && (
        <div
          style={{
            padding: "0 4px 18px",
            fontSize: 13,
            color: "rgba(255,255,255,.38)",
            lineHeight: 1.8,
          }}
        >
          {a}
        </div>
      )}
    </div>
  );
}

function LandingPage({ onEnter }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const features = [
    {
      icon: <Calendar size={18} style={{ color: "var(--gold)" }} />,
      title: "Agendamentos Inteligentes",
      desc: "Crie, edite e reagende com detecção automática de conflitos de horário. Vista de lista e calendário completo.",
      preview: (
        <div style={{ padding: "20px 24px" }}>
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,.25)",
              textTransform: "uppercase",
              letterSpacing: ".08em",
              marginBottom: 14,
            }}
          >
            Hoje — Quinta-feira
          </div>
          {[
            {
              t: "09:00",
              n: "Mariana Costa",
              s: "Balayage",
              prof: "Ana B.",
              c: "#c9a96e",
            },
            {
              t: "11:00",
              n: "Pedro Carvalho",
              s: "Corte Masculino",
              prof: "Carlos M.",
              c: "#3d8a7a",
            },
            {
              t: "14:00",
              n: "Sofia Almeida",
              s: "Coloração",
              prof: "Ana B.",
              c: "#c9a96e",
            },
            {
              t: "16:30",
              n: "Letícia Gomes",
              s: "Limpeza de Pele",
              prof: "Fernanda L.",
              c: "#a03850",
            },
          ].map((a, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 0",
                borderBottom: "1px solid rgba(255,255,255,.05)",
              }}
            >
              <div
                style={{
                  width: 44,
                  textAlign: "right",
                  fontSize: 12,
                  fontWeight: 600,
                  color: "rgba(255,255,255,.3)",
                  flexShrink: 0,
                }}
              >
                {a.t}
              </div>
              <div
                style={{
                  width: 3,
                  height: 36,
                  borderRadius: 2,
                  background: a.c,
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 13,
                    color: "rgba(255,255,255,.8)",
                    fontWeight: 500,
                  }}
                >
                  {a.n}
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,.3)" }}>
                  {a.s} · {a.prof}
                </div>
              </div>
              <div
                style={{
                  fontSize: 11,
                  background: `${a.c}18`,
                  color: a.c,
                  padding: "2px 8px",
                  borderRadius: 999,
                  fontWeight: 600,
                }}
              >
                Confirmado
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      icon: <Users size={18} style={{ color: "var(--teal-light)" }} />,
      title: "Gestão de Clientes",
      desc: "Cadastro completo, histórico de atendimentos, preferências e notas. Construa relacionamentos duradouros.",
      preview: (
        <div style={{ padding: "20px 24px" }}>
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,.25)",
              textTransform: "uppercase",
              letterSpacing: ".08em",
              marginBottom: 14,
            }}
          >
            Clientes recentes
          </div>
          {[
            { n: "Mariana Costa", total: 12, valor: "R$ 2.400", c: "#c9a96e" },
            { n: "Letícia Gomes", total: 8, valor: "R$ 3.200", c: "#3d8a7a" },
            { n: "Sofia Almeida", total: 15, valor: "R$ 1.800", c: "#a03850" },
          ].map((c, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "10px 0",
                borderBottom: "1px solid rgba(255,255,255,.05)",
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: `${c.c}22`,
                  color: c.c,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 14,
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {c.n[0]}
              </div>
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontSize: 13,
                    color: "rgba(255,255,255,.8)",
                    fontWeight: 500,
                  }}
                >
                  {c.n}
                </div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,.3)" }}>
                  {c.total} atendimentos
                </div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 700, color: c.c }}>
                {c.valor}
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      icon: <Briefcase size={18} style={{ color: "#a03850" }} />,
      title: "Serviços & Profissionais",
      desc: "Cadastre serviços com duração e preço. Gerencie sua equipe de profissionais com especialidades.",
      preview: (
        <div style={{ padding: "20px 24px" }}>
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,.25)",
              textTransform: "uppercase",
              letterSpacing: ".08em",
              marginBottom: 14,
            }}
          >
            Serviços populares
          </div>
          {[
            { n: "Balayage", d: "4h", p: "R$ 550", c: "#c9a96e" },
            { n: "Coloração", d: "3h", p: "R$ 380", c: "#c9a96e" },
            { n: "Massagem", d: "1h", p: "R$ 160", c: "#7a5a9e" },
            { n: "Limpeza", d: "1h30", p: "R$ 200", c: "#a03850" },
          ].map((s, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 0",
                borderBottom: "1px solid rgba(255,255,255,.05)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: s.c,
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: 13, color: "rgba(255,255,255,.8)" }}>
                  {s.n}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,.3)" }}>
                  {s.d}
                </span>
                <span style={{ fontSize: 13, fontWeight: 700, color: s.c }}>
                  {s.p}
                </span>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      icon: <BarChart2 size={18} style={{ color: "#7a5a9e" }} />,
      title: "Relatórios & Métricas",
      desc: "Dashboards completos com faturamento, agendamentos por período, serviços mais procurados e mais.",
      preview: (
        <div style={{ padding: "20px 24px" }}>
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,.25)",
              textTransform: "uppercase",
              letterSpacing: ".08em",
              marginBottom: 14,
            }}
          >
            Faturamento semanal
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 6,
              height: 70,
              marginBottom: 10,
            }}
          >
            {[40, 65, 52, 80, 95, 100, 70].map((h, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: `${h}%`,
                  background: `rgba(201,169,110,${0.2 + h / 160})`,
                  borderRadius: "3px 3px 0 0",
                }}
              />
            ))}
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              marginTop: 14,
            }}
          >
            {[
              ["R$ 8.420", "Faturamento", "#c9a96e"],
              ["48", "Agendamentos", "#3d8a7a"],
            ].map(([v, l, c]) => (
              <div
                key={l}
                style={{
                  background: "rgba(255,255,255,.04)",
                  borderRadius: 8,
                  padding: "10px 12px",
                }}
              >
                <div style={{ fontSize: 15, fontWeight: 700, color: c }}>
                  {v}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "rgba(255,255,255,.3)",
                    marginTop: 2,
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ];

  const st = {
    color: "rgba(255,255,255,.4)",
    cursor: "pointer",
    fontSize: 13,
    transition: "color .15s",
  };

  return (
    <div
      style={{
        background: "#070709",
        color: "#fff",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Ambient */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-15%",
            left: "55%",
            width: 800,
            height: 800,
            borderRadius: "50%",
            background:
              "radial-gradient(circle,rgba(201,169,110,.05) 0%,transparent 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "-5%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle,rgba(45,106,94,.04) 0%,transparent 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "80%",
            right: "0",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle,rgba(124,45,62,.04) 0%,transparent 65%)",
          }}
        />
      </div>
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          backgroundImage:
            "radial-gradient(circle,rgba(255,255,255,.025) 1px,transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 56px",
          height: 64,
          background: scrolled ? "rgba(7,7,9,.92)" : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,255,255,.06)" : "none",
          transition: "all .3s",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <img
            src="/src/assets/logo.webp"
            alt="Timora"
            style={{ height: 32, objectFit: "contain" }}
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {[
            ["Funcionalidades", "sec-features"],
            ["Planos", "sec-pricing"],
            ["Depoimentos", "sec-testimonials"],
            ["FAQ", "sec-faq"],
          ].map(([l, id]) => (
            <span
              key={l}
              style={st}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,.4)")
              }
              onClick={() =>
                document
                  .getElementById(id)
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              {l}
            </span>
          ))}
        </div>
        <button
          onClick={onEnter}
          style={{
            background: "linear-gradient(135deg,var(--gold),#a8803a)",
            color: "#0a0a0b",
            border: "none",
            padding: "9px 24px",
            borderRadius: 8,
            fontSize: 13,
            fontWeight: 700,
            cursor: "pointer",
            boxShadow: "0 0 20px rgba(201,169,110,.3)",
            transition: "all .2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow = "0 4px 28px rgba(201,169,110,.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 0 20px rgba(201,169,110,.3)";
          }}
        >
          Acessar sistema
        </button>
      </nav>

      {/* HERO */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "160px 56px 100px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(201,169,110,.08)",
            border: "1px solid rgba(201,169,110,.2)",
            borderRadius: 999,
            padding: "5px 18px",
            marginBottom: 40,
          }}
        >
          <Sparkles size={12} style={{ color: "var(--gold)" }} />
          <span
            style={{
              fontSize: 12,
              color: "var(--gold)",
              fontWeight: 500,
              letterSpacing: ".04em",
            }}
          >
            Plataforma SaaS de agendamentos premium
          </span>
        </div>

        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(44px,6vw,84px)",
            fontWeight: 300,
            lineHeight: 1.05,
            letterSpacing: "-.02em",
            maxWidth: 860,
            margin: "0 auto 28px",
            fontStyle: "italic",
          }}
        >
          Agendamentos que{" "}
          <span
            style={{
              background:
                "linear-gradient(135deg,var(--gold-light),var(--gold),#a8803a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 600,
            }}
          >
            elevam
          </span>
          <br />
          seu negócio
        </h1>

        <p
          style={{
            fontSize: 17,
            color: "rgba(255,255,255,.38)",
            maxWidth: 520,
            margin: "0 auto 56px",
            lineHeight: 1.8,
          }}
        >
          Plataforma completa para salões, clínicas e estúdios.
          <br />
          Gerencie agendamentos, clientes e profissionais com elegância.
        </p>

        <div
          style={{
            display: "flex",
            gap: 12,
            justifyContent: "center",
            marginBottom: 80,
          }}
        >
          <button
            onClick={onEnter}
            style={{
              background: "#fff",
              color: "#0a0a0b",
              border: "none",
              padding: "14px 40px",
              borderRadius: 10,
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 4px 30px rgba(255,255,255,.1)",
              transition: "all .2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 8px 40px rgba(255,255,255,.18)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 4px 30px rgba(255,255,255,.1)";
            }}
          >
            <Calendar size={16} /> Começar grátis
          </button>
          <button
            style={{
              background: "rgba(255,255,255,.06)",
              color: "rgba(255,255,255,.7)",
              border: "1px solid rgba(255,255,255,.1)",
              padding: "14px 32px",
              borderRadius: 10,
              fontSize: 15,
              cursor: "pointer",
              transition: "all .2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.borderColor = "rgba(201,169,110,.3)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.borderColor = "rgba(255,255,255,.1)")
            }
          >
            Ver demonstração
          </button>
        </div>

        {/* Dashboard mockup */}
        <div
          style={{
            position: "relative",
            maxWidth: 980,
            width: "100%",
            margin: "0 auto",
          }}
        >
          <div
            style={{
              borderRadius: 16,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,.07)",
              boxShadow: "0 40px 120px rgba(0,0,0,.8)",
              background: "#111113",
            }}
          >
            <div
              style={{
                background: "#161618",
                padding: "10px 18px",
                display: "flex",
                alignItems: "center",
                gap: 8,
                borderBottom: "1px solid rgba(255,255,255,.06)",
              }}
            >
              <div style={{ display: "flex", gap: 6 }}>
                {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
                  <div
                    key={i}
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: "50%",
                      background: c,
                      opacity: 0.7,
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  flex: 1,
                  background: "rgba(255,255,255,.04)",
                  borderRadius: 5,
                  padding: "4px 14px",
                  fontSize: 11,
                  color: "rgba(255,255,255,.18)",
                  textAlign: "center",
                }}
              >
                app.agendanoir.com — Dashboard
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "200px 1fr",
                minHeight: 360,
              }}
            >
              <div
                style={{
                  background: "#0e0e10",
                  borderRight: "1px solid rgba(255,255,255,.05)",
                  padding: "20px 12px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 10px",
                    marginBottom: 20,
                  }}
                >
                  <img
                    src="/src/assets/logo.webp"
                    alt="Timora"
                    style={{ height: 20, objectFit: "contain" }}
                  />
                </div>
                {[
                  ["Dashboard", "#c9a96e", true],
                  ["Agendamentos", "", false],
                  ["Clientes", "", false],
                  ["Serviços", "", false],
                  ["Profissionais", "", false],
                ].map(([n, c, a]) => (
                  <div
                    key={n}
                    style={{
                      padding: "8px 12px",
                      borderRadius: 8,
                      marginBottom: 2,
                      background: a ? "rgba(201,169,110,.08)" : "transparent",
                      color: a ? "var(--gold)" : "rgba(255,255,255,.28)",
                      fontSize: 12,
                    }}
                  >
                    {n}
                  </div>
                ))}
              </div>
              <div style={{ padding: "20px 24px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 20,
                  }}
                >
                  <div
                    style={{
                      fontSize: 16,
                      fontFamily: "var(--font-display)",
                      fontWeight: 600,
                      color: "#fff",
                      fontStyle: "italic",
                    }}
                  >
                    Bom dia! ✦
                  </div>
                  <div
                    style={{
                      background: "rgba(201,169,110,.1)",
                      border: "1px solid rgba(201,169,110,.2)",
                      borderRadius: 999,
                      padding: "3px 10px",
                      fontSize: 10,
                      color: "var(--gold)",
                    }}
                  >
                    3 agendamentos hoje
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4,1fr)",
                    gap: 10,
                    marginBottom: 16,
                  }}
                >
                  {[
                    [
                      "R$ 8.420",
                      "Faturamento",
                      "#1a2418",
                      "rgba(45,106,94,.3)",
                    ],
                    ["48", "Agendamentos", "#1a160c", "rgba(201,169,110,.25)"],
                    ["10", "Clientes", "#1a0e12", "rgba(160,56,80,.3)"],
                    ["4", "Profissionais", "#16141a", "rgba(122,90,158,.3)"],
                  ].map(([v, l, bg, b]) => (
                    <div
                      key={l}
                      style={{
                        background: bg,
                        border: `1px solid ${b}`,
                        borderRadius: 8,
                        padding: "10px 12px",
                      }}
                    >
                      <div
                        style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}
                      >
                        {v}
                      </div>
                      <div
                        style={{
                          fontSize: 9,
                          color: "rgba(255,255,255,.3)",
                          marginTop: 2,
                        }}
                      >
                        {l}
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    background: "#161618",
                    borderRadius: 8,
                    padding: "12px 14px",
                    border: "1px solid rgba(255,255,255,.05)",
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: "rgba(255,255,255,.4)",
                      marginBottom: 10,
                    }}
                  >
                    Próximos agendamentos
                  </div>
                  {[
                    { t: "09:00", n: "Mariana Costa", s: "Balayage" },
                    { t: "11:00", n: "Pedro Carvalho", s: "Corte" },
                    { t: "14:00", n: "Sofia Almeida", s: "Coloração" },
                  ].map((a, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "5px 0",
                        borderBottom:
                          i < 2 ? "1px solid rgba(255,255,255,.04)" : "none",
                      }}
                    >
                      <span
                        style={{
                          fontSize: 10,
                          color: "rgba(255,255,255,.28)",
                          fontWeight: 600,
                          width: 36,
                        }}
                      >
                        {a.t}
                      </span>
                      <div
                        style={{
                          width: 2,
                          height: 20,
                          borderRadius: 1,
                          background: "var(--gold)",
                          opacity: 0.7,
                        }}
                      />
                      <div>
                        <div
                          style={{
                            fontSize: 11,
                            color: "rgba(255,255,255,.7)",
                          }}
                        >
                          {a.n}
                        </div>
                        <div
                          style={{
                            fontSize: 9,
                            color: "rgba(255,255,255,.25)",
                          }}
                        >
                          {a.s}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 100,
              background: "linear-gradient(to top,#070709,transparent)",
              pointerEvents: "none",
              borderRadius: "0 0 16px 16px",
            }}
          />
        </div>
      </section>

      {/* STATS */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          padding: "60px 56px",
          borderTop: "1px solid rgba(255,255,255,.04)",
          borderBottom: "1px solid rgba(255,255,255,.04)",
        }}
      >
        <div
          style={{
            maxWidth: 900,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
          }}
        >
          {[
            ["2.000+", "Negócios confiam"],
            ["R$ 50M+", "Gerenciados/mês"],
            ["99.9%", "Disponibilidade"],
            ["24/7", "Suporte incluso"],
          ].map(([v, l], i) => (
            <div
              key={i}
              style={{
                textAlign: "center",
                padding: "20px",
                borderRight: i < 3 ? "1px solid rgba(255,255,255,.05)" : "none",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 38,
                  fontWeight: 600,
                  fontStyle: "italic",
                  background:
                    "linear-gradient(135deg,var(--gold-light),var(--gold))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  marginBottom: 6,
                }}
              >
                {v}
              </div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,.3)" }}>
                {l}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="sec-features"
        style={{
          position: "relative",
          zIndex: 1,
          padding: "100px 56px",
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div
            style={{
              fontSize: 11,
              color: "var(--gold)",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              marginBottom: 14,
              fontWeight: 600,
              opacity: 0.7,
            }}
          >
            Funcionalidades
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(28px,3.5vw,48px)",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.15,
              marginBottom: 16,
            }}
          >
            Tudo para gerenciar com precisão
          </h2>
          <p
            style={{
              fontSize: 15,
              color: "rgba(255,255,255,.3)",
              maxWidth: 480,
              margin: "0 auto",
            }}
          >
            Ferramentas elegantes para salões, clínicas e estúdios modernos.
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: 40,
            alignItems: "start",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {features.map((f, i) => (
              <div
                key={i}
                onClick={() => setActiveFeature(i)}
                style={{
                  padding: "18px 20px",
                  borderRadius: 12,
                  cursor: "pointer",
                  background:
                    activeFeature === i
                      ? "rgba(201,169,110,.06)"
                      : "transparent",
                  border: `1px solid ${activeFeature === i ? "rgba(201,169,110,.18)" : "transparent"}`,
                  transition: "all .2s",
                }}
                onMouseEnter={(e) => {
                  if (activeFeature !== i)
                    e.currentTarget.style.background = "rgba(255,255,255,.02)";
                }}
                onMouseLeave={(e) => {
                  if (activeFeature !== i)
                    e.currentTarget.style.background = "transparent";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 8,
                      background: "rgba(255,255,255,.04)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {f.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color:
                          activeFeature === i
                            ? "#fff"
                            : "rgba(255,255,255,.55)",
                        marginBottom: 3,
                      }}
                    >
                      {f.title}
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: "rgba(255,255,255,.28)",
                        lineHeight: 1.5,
                      }}
                    >
                      {f.desc}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              borderRadius: 16,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,.07)",
              background: "#111113",
              boxShadow: "0 20px 60px rgba(0,0,0,.6)",
              minHeight: 280,
              animation: "fadeIn .3s ease",
            }}
          >
            <div
              style={{
                background: "#161618",
                padding: "10px 16px",
                display: "flex",
                alignItems: "center",
                gap: 6,
                borderBottom: "1px solid rgba(255,255,255,.05)",
              }}
            >
              {["#ff5f57", "#febc2e", "#28c840"].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: c,
                    opacity: 0.6,
                  }}
                />
              ))}
            </div>
            {features[activeFeature].preview}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section
        id="sec-testimonials"
        style={{
          position: "relative",
          zIndex: 1,
          padding: "100px 56px",
          background: "rgba(255,255,255,.015)",
          borderTop: "1px solid rgba(255,255,255,.04)",
          borderBottom: "1px solid rgba(255,255,255,.04)",
        }}
      >
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div
              style={{
                fontSize: 11,
                color: "var(--gold)",
                letterSpacing: ".12em",
                textTransform: "uppercase",
                marginBottom: 14,
                fontWeight: 600,
                opacity: 0.7,
              }}
            >
              Depoimentos
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 40,
                fontWeight: 400,
                fontStyle: "italic",
              }}
            >
              Negócios que transformaram
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 20,
            }}
          >
            {[
              {
                name: "Studio Élite",
                role: "Salão de Beleza · SP",
                text: "Reduzimos no-shows em 70% desde que começamos a usar. O sistema de confirmação automática é simplesmente perfeito.",
                color: "#c9a96e",
              },
              {
                name: "Clínica Renova",
                role: "Estética · RJ",
                text: "A visão de calendário por profissional foi revolucionária. Nunca mais tivemos conflito de horários na recepção.",
                color: "#3d8a7a",
              },
              {
                name: "Espaço Zen",
                role: "Massoterapia · BH",
                text: "Interface linda, fácil de usar e o suporte é excelente. Nosso faturamento cresceu 40% no primeiro trimestre.",
                color: "#a03850",
              },
            ].map((t, i) => (
              <div
                key={i}
                style={{
                  background: "rgba(255,255,255,.03)",
                  border: "1px solid rgba(255,255,255,.06)",
                  borderRadius: 16,
                  padding: 28,
                  transition: "all .2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,.06)";
                }}
              >
                <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      style={{ color: "var(--gold)" }}
                      fill="var(--gold)"
                    />
                  ))}
                </div>
                <p
                  style={{
                    fontSize: 14,
                    color: "rgba(255,255,255,.5)",
                    lineHeight: 1.8,
                    marginBottom: 20,
                    fontStyle: "italic",
                  }}
                >
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: `${t.color}22`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13,
                      fontWeight: 700,
                      color: t.color,
                    }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        color: "rgba(255,255,255,.8)",
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      style={{ fontSize: 11, color: "rgba(255,255,255,.3)" }}
                    >
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section
        id="sec-pricing"
        style={{
          position: "relative",
          zIndex: 1,
          padding: "100px 56px",
          maxWidth: 1000,
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div
            style={{
              fontSize: 11,
              color: "var(--gold)",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              marginBottom: 14,
              fontWeight: 600,
              opacity: 0.7,
            }}
          >
            Planos
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 44,
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.15,
            }}
          >
            Simples e transparente
          </h2>
          <p
            style={{
              fontSize: 14,
              color: "rgba(255,255,255,.28)",
              marginTop: 12,
            }}
          >
            14 dias grátis em todos os planos. Sem cartão de crédito.
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 16,
          }}
        >
          {[
            {
              name: "Free",
              price: "Grátis",
              period: "",
              features: [
                "Até 50 agendamentos/mês",
                "1 profissional",
                "Controle básico",
                "Cadastro de clientes",
                "Relatório simples",
              ],
              cta: "Começar grátis",
              highlight: false,
              border: "rgba(255,255,255,.08)",
              bg: "rgba(255,255,255,.02)",
            },
            {
              name: "Plus",
              price: "R$ 89",
              period: "/mês",
              badge: "Mais popular",
              features: [
                "Agendamentos ilimitados",
                "Até 5 profissionais",
                "Tudo do Free",
                "Calendário avançado",
                "Relatórios completos",
                "Suporte prioritário",
              ],
              cta: "Assinar Plus",
              highlight: true,
              border: "rgba(201,169,110,.3)",
              bg: "rgba(201,169,110,.04)",
            },
            {
              name: "Pro",
              price: "R$ 189",
              period: "/mês",
              features: [
                "Tudo ilimitado",
                "Profissionais ilimitados",
                "Tudo do Plus",
                "API de integração",
                "Relatórios avançados",
                "Suporte 24/7",
              ],
              cta: "Falar com vendas",
              highlight: false,
              border: "rgba(255,255,255,.08)",
              bg: "rgba(255,255,255,.02)",
            },
          ].map((p, i) => (
            <div
              key={i}
              style={{
                background: p.bg,
                border: `1px solid ${p.border}`,
                borderRadius: 20,
                padding: "32px 28px",
                position: "relative",
                transition: "transform .2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-4px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              {p.badge && (
                <div
                  style={{
                    position: "absolute",
                    top: -12,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "linear-gradient(135deg,var(--gold),#a8803a)",
                    color: "#0a0a0b",
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "4px 14px",
                    borderRadius: 999,
                    whiteSpace: "nowrap",
                  }}
                >
                  {p.badge}
                </div>
              )}
              <div style={{ marginBottom: 24 }}>
                <div
                  style={{
                    fontSize: 14,
                    color: "rgba(255,255,255,.45)",
                    marginBottom: 8,
                    fontWeight: 500,
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{ display: "flex", alignItems: "flex-end", gap: 4 }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 40,
                      fontWeight: 600,
                      color: "#fff",
                      lineHeight: 1,
                    }}
                  >
                    {p.price}
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      color: "rgba(255,255,255,.28)",
                      marginBottom: 5,
                    }}
                  >
                    {p.period}
                  </span>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  marginBottom: 28,
                }}
              >
                {p.features.map((f, j) => (
                  <div
                    key={j}
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <Check
                      size={13}
                      style={{
                        color: p.highlight
                          ? "var(--gold)"
                          : "rgba(255,255,255,.2)",
                        flexShrink: 0,
                      }}
                    />
                    <span
                      style={{ fontSize: 13, color: "rgba(255,255,255,.5)" }}
                    >
                      {f}
                    </span>
                  </div>
                ))}
              </div>
              <button
                onClick={onEnter}
                style={{
                  width: "100%",
                  padding: "12px",
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all .2s",
                  background: p.highlight
                    ? "linear-gradient(135deg,var(--gold),#a8803a)"
                    : "rgba(255,255,255,.06)",
                  color: p.highlight ? "#0a0a0b" : "#fff",
                  border: p.highlight
                    ? "none"
                    : "1px solid rgba(255,255,255,.1)",
                  boxShadow: p.highlight
                    ? "0 0 24px rgba(201,169,110,.3)"
                    : "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = ".85";
                  e.currentTarget.style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = "1";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section
        id="sec-faq"
        style={{
          position: "relative",
          zIndex: 1,
          padding: "100px 56px",
          maxWidth: 680,
          margin: "0 auto",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div
            style={{
              fontSize: 11,
              color: "var(--gold)",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              marginBottom: 14,
              fontWeight: 600,
              opacity: 0.7,
            }}
          >
            Dúvidas
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 40,
              fontWeight: 400,
              fontStyle: "italic",
            }}
          >
            Perguntas frequentes
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {[
            [
              "Preciso instalar algo?",
              "Não. O Timora funciona 100% no navegador. Acesse de qualquer dispositivo.",
            ],
            [
              "Posso cancelar quando quiser?",
              "Sim, sem multa ou fidelidade. Cancele a qualquer momento pelo painel.",
            ],
            [
              "Meus dados ficam seguros?",
              "Utilizamos Supabase com criptografia em repouso e em trânsito, conformidade com LGPD.",
            ],
            [
              "Funciona no celular?",
              "Sim, o sistema é totalmente responsivo e funciona em smartphones e tablets.",
            ],
            [
              "Tem suporte técnico?",
              "Todos os planos incluem suporte por e-mail. O Plus e Pro têm suporte prioritário.",
            ],
          ].map(([q, a], i) => (
            <FaqItem key={i} q={q} a={a} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          position: "relative",
          zIndex: 1,
          padding: "80px 56px 120px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            maxWidth: 620,
            margin: "0 auto",
            background:
              "linear-gradient(135deg,rgba(201,169,110,.06),rgba(45,106,94,.04))",
            border: "1px solid rgba(201,169,110,.15)",
            borderRadius: 24,
            padding: "64px 56px",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "linear-gradient(135deg,var(--gold),#a8803a)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 24px",
            }}
          >
            <Calendar size={22} style={{ color: "#0a0a0b" }} />
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 42,
              fontWeight: 400,
              fontStyle: "italic",
              marginBottom: 16,
              lineHeight: 1.15,
            }}
          >
            Comece hoje.
            <br />
            Grátis.
          </h2>
          <p
            style={{
              fontSize: 15,
              color: "rgba(255,255,255,.35)",
              marginBottom: 36,
              lineHeight: 1.8,
            }}
          >
            Sem cartão de crédito. Sem burocracia.
            <br />
            Seu negócio merece o melhor.
          </p>
          <button
            onClick={onEnter}
            style={{
              background: "linear-gradient(135deg,var(--gold),#a8803a)",
              color: "#0a0a0b",
              border: "none",
              padding: "14px 48px",
              borderRadius: 10,
              fontSize: 15,
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 0 40px rgba(201,169,110,.4)",
              transition: "all .2s",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow =
                "0 6px 50px rgba(201,169,110,.55)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 0 40px rgba(201,169,110,.4)";
            }}
          >
            <Calendar size={16} /> Criar conta gratuita
          </button>
          <p
            style={{
              fontSize: 12,
              color: "rgba(255,255,255,.18)",
              marginTop: 16,
            }}
          >
            14 dias grátis · Dados seguros · Suporte incluso
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          position: "relative",
          zIndex: 1,
          borderTop: "1px solid rgba(255,255,255,.05)",
        }}
      >
        <div
          style={{
            padding: "48px 56px 32px",
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: 40,
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 7,
                  background: "linear-gradient(135deg,var(--gold),#a8803a)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Calendar size={14} style={{ color: "#0a0a0b" }} />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontStyle: "italic",
                  fontSize: 16,
                  color: "rgba(255,255,255,.7)",
                  fontWeight: 600,
                }}
              >
                Timora
              </span>
            </div>
            <p
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,.2)",
                lineHeight: 1.8,
                maxWidth: 200,
              }}
            >
              Plataforma de agendamentos premium para negócios que levam a
              sério.
            </p>
          </div>
          {[
            ["Produto", ["Funcionalidades", "Planos", "Roadmap", "API"]],
            [
              "Suporte",
              ["Central de ajuda", "Contato", "Status", "Documentação"],
            ],
            ["Legal", ["Privacidade", "Termos", "LGPD", "Cookies"]],
          ].map(([title, links]) => (
            <div key={title}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "rgba(255,255,255,.35)",
                  letterSpacing: ".06em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                {title}
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {links.map((l) => (
                  <span
                    key={l}
                    style={{
                      fontSize: 13,
                      color: "rgba(255,255,255,.2)",
                      cursor: "pointer",
                      transition: "color .15s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "rgba(255,255,255,.55)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(255,255,255,.2)")
                    }
                  >
                    {l}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div
          style={{
            padding: "16px 56px",
            borderTop: "1px solid rgba(255,255,255,.04)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            maxWidth: 1100,
            margin: "0 auto",
          }}
        >
          <span style={{ fontSize: 11, color: "rgba(255,255,255,.13)" }}>
            © 2025 Timora · CNPJ 00.000.000/0001-00
          </span>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,.13)" }}>
            Feito com elegância para negócios premium
          </span>
        </div>
      </footer>
    </div>
  );
}

/* ─── AUTH PAGES ─────────────────────────────────────────────────── */
function AuthLayout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--bg)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0 }}>
        <div
          style={{
            position: "absolute",
            top: "-20%",
            left: "60%",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background:
              "radial-gradient(circle,rgba(201,169,110,.05) 0%,transparent 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-10%",
            left: "-5%",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle,rgba(45,106,94,.04) 0%,transparent 65%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle,rgba(255,255,255,.02) 1px,transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
      </div>
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 420,
          padding: 20,
        }}
      >
        {children}
      </div>
    </div>
  );
}

function Logo() {
  return (
    <div style={{ textAlign: "center", marginBottom: 32 }}>
      <img
        src="/src/assets/logo.webp"
        alt="Timora"
        style={{ height: 64, objectFit: "contain" }}
      />
      <p style={{ fontSize: 12, color: "var(--text2)", marginTop: 12 }}>
        Plataforma de agendamentos premium
      </p>
    </div>
  );
}

function LoginPage({ onSwitch, onBack }) {
  const { login } = useAuth();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loading, setLoading] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);

  const handleLogin = async () => {
    if (!email || !pass) {
      toast("Preencha todos os campos", "error");
      return;
    }
    setLoading(true);
    const r = await login(email, pass);
    setLoading(false);
    if (r === "ok") toast("Bem-vindo de volta!", "success");
    else toast("E-mail ou senha incorretos", "error");
  };

  const handleForgot = async () => {
    if (!forgotEmail) {
      toast("Informe seu e-mail", "error");
      return;
    }
    setLoading(true);
    await supabase.auth.resetPasswordForEmail(forgotEmail, {
      redirectTo: window.location.origin,
    });
    setLoading(false);
    setForgotSent(true);
  };

  return (
    <AuthLayout>
      <div className="card fade-in" style={{ padding: "40px 36px" }}>
        <Logo />
        {forgot ? (
          <>
            {forgotSent ? (
              <div style={{ textAlign: "center" }}>
                <CheckCircle
                  size={40}
                  style={{ color: "var(--teal-light)", margin: "0 auto 16px" }}
                />
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 18,
                    marginBottom: 8,
                  }}
                >
                  E-mail enviado!
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: "var(--text2)",
                    marginBottom: 20,
                  }}
                >
                  Verifique sua caixa de entrada para redefinir a senha.
                </p>
                <button
                  className="btn btn-gold"
                  style={{ width: "100%", justifyContent: "center" }}
                  onClick={() => setForgot(false)}
                >
                  Voltar ao login
                </button>
              </div>
            ) : (
              <>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 18,
                    marginBottom: 6,
                  }}
                >
                  Recuperar senha
                </h3>
                <p
                  style={{
                    fontSize: 13,
                    color: "var(--text2)",
                    marginBottom: 20,
                  }}
                >
                  Enviaremos um link de redefinição para seu e-mail.
                </p>
                <div className="form-group">
                  <label>E-mail</label>
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="seu@email.com"
                  />
                </div>
                <button
                  className="btn btn-gold"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    padding: "12px",
                  }}
                  onClick={handleForgot}
                  disabled={loading}
                >
                  {loading ? <span className="loader" /> : <>Enviar link</>}
                </button>
                <button
                  className="btn btn-ghost"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    marginTop: 8,
                    fontSize: 13,
                  }}
                  onClick={() => setForgot(false)}
                >
                  ← Voltar
                </button>
              </>
            )}
          </>
        ) : (
          <>
            <div className="form-group">
              <label>E-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seu@email.com"
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>
            <div className="form-group">
              <label>Senha</label>
              <input
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="••••••••"
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              />
            </div>
            <div style={{ textAlign: "right", marginBottom: 20 }}>
              <button
                className="btn-ghost btn btn-sm"
                style={{ color: "var(--gold)", padding: "2px 0", fontSize: 12 }}
                onClick={() => setForgot(true)}
              >
                Esqueci minha senha
              </button>
            </div>
            <button
              className="btn btn-gold"
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "12px",
                fontSize: 14,
              }}
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? <span className="loader" /> : <>Entrar</>}
            </button>
            <p
              style={{
                textAlign: "center",
                fontSize: 13,
                color: "var(--text2)",
                marginTop: 20,
              }}
            >
              Sem conta?{" "}
              <button
                className="btn-ghost btn btn-sm"
                style={{
                  color: "var(--gold)",
                  padding: 0,
                  display: "inline",
                  fontWeight: 600,
                }}
                onClick={onSwitch}
              >
                Criar conta
              </button>
            </p>
            {onBack && (
              <div style={{ textAlign: "center", marginTop: 8 }}>
                <button
                  className="btn-ghost btn btn-sm"
                  style={{ color: "var(--text3)", fontSize: 12 }}
                  onClick={onBack}
                >
                  ← Página inicial
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </AuthLayout>
  );
}

function RegisterPage({ onSwitch }) {
  const { register } = useAuth();
  const toast = useToast();

  const [segmento, setSegmento] = useState("");
  const [subtipo, setSubtipo] = useState("");
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    nome: "",
    email: "",
    pass: "",
    confirm: "",
    especialidade: "",
    local: "",
  });

  const setField = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const SEGMENTOS = [
    {
      label: "Saúde",
      value: "saude",
      desc: "Clínicas, consultórios e atendimentos de saúde",
    },
    {
      label: "Beleza",
      value: "beleza",
      desc: "Salões, estética e autocuidado",
    },
    {
      label: "Serviços",
      value: "servicos",
      desc: "Atendimentos profissionais em geral",
    },
    {
      label: "Outros",
      value: "outros",
      desc: "Outro tipo de negócio ou atendimento",
    },
  ];

  const SUBTIPOS = {
    saude: [
      { title: "Médico", desc: "Consultas e atendimentos clínicos" },
      { title: "Psicólogo", desc: "Terapia e acompanhamento emocional" },
      { title: "Dentista", desc: "Procedimentos odontológicos" },
      { title: "Fisioterapeuta", desc: "Reabilitação física" },
    ],
    beleza: [
      { title: "Manicure", desc: "Cuidados e estética das unhas" },
      { title: "Cabeleireiro", desc: "Corte e tratamentos capilares" },
      { title: "Barbeiro", desc: "Corte masculino e barba" },
      { title: "Esteticista", desc: "Tratamentos de pele" },
    ],
    servicos: [
      { title: "Personal Trainer", desc: "Treinos personalizados" },
      { title: "Professor", desc: "Aulas particulares" },
      { title: "Consultor", desc: "Consultorias especializadas" },
    ],
  };

  const cardButtonStyle = {
    background: "rgba(141,95,177,0.12)",
    border: "1px solid rgba(141,95,177,0.35)",
    borderRadius: 14,
    padding: "16px",
    textAlign: "left",
    cursor: "pointer",
    transition: "all .2s ease",
    color: "var(--text)",
  };

  const hoverIn = (e) => {
    e.currentTarget.style.border = "1px solid var(--gold)";
    e.currentTarget.style.background = "rgba(141,95,177,0.18)";
    e.currentTarget.style.transform = "translateY(-2px)";
  };

  const hoverOut = (e) => {
    e.currentTarget.style.border = "1px solid rgba(141,95,177,0.35)";
    e.currentTarget.style.background = "rgba(141,95,177,0.12)";
    e.currentTarget.style.transform = "translateY(0)";
  };

  const resetSelection = () => {
    setSegmento("");
    setSubtipo("");
  };

  async function handleRegister() {
    if (!segmento || !subtipo) {
      toast("Escolha um segmento e um subtipo", "error");
      return;
    }

    if (!form.nome || !form.email || !form.pass || !form.confirm) {
      toast("Preencha os campos básicos", "error");
      return;
    }

    if (form.pass !== form.confirm) {
      toast("Senhas não coincidem", "error");
      return;
    }

    if (form.pass.length < 6) {
      toast("Senha deve ter ao menos 6 caracteres", "error");
      return;
    }

    setLoading(true);
    const r = await register(form.nome, form.email, form.pass);

    if (r !== "ok") {
      setLoading(false);
      if (r === "exists") toast("Este e-mail já está cadastrado", "error");
      else toast("Erro ao criar conta", "error");
      return;
    }

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { error } = await supabase.from("business_profiles").insert({
          user_id: user.id,
          segmento,
          subtipo,
          nome: form.nome,
          especialidade: form.especialidade,
          local: form.local,
        });

        if (error) {
          console.error(error);
          toast("Conta criada, mas houve erro ao salvar o perfil", "error");
          setLoading(false);
          return;
        }
      }

      toast("Conta criada! Bem-vindo ao Timora ✦", "success");
    } catch (e) {
      console.error(e);
      toast("Conta criada, mas houve erro ao finalizar cadastro", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <div className="card fade-in" style={{ padding: "40px 36px" }}>
        <Logo />

        {!segmento && (
          <>
            <div
              style={{
                fontSize: 12,
                color: "var(--text2)",
                marginBottom: 12,
                textTransform: "uppercase",
                letterSpacing: ".08em",
              }}
            >
              Escolha seu segmento
            </div>

            <div style={{ display: "grid", gap: 12, marginTop: 4 }}>
              {SEGMENTOS.map((item) => (
                <button
                  key={item.value}
                  onClick={() => {
                    setSegmento(item.value);
                    setSubtipo("");
                  }}
                  style={cardButtonStyle}
                  onMouseEnter={hoverIn}
                  onMouseLeave={hoverOut}
                >
                  <div style={{ fontWeight: 600, fontSize: 15, color: "#fff" }}>
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "rgba(200,180,255,0.7)",
                      marginTop: 4,
                    }}
                  >
                    {item.desc}
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {segmento === "outros" && (
          <>
            <div
              style={{
                background: "rgba(141,95,177,.10)",
                border: "1px solid rgba(141,95,177,.25)",
                borderRadius: 14,
                padding: 16,
                marginTop: 16,
                marginBottom: 16,
              }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>
                Segmento ainda não disponível
              </div>
              <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.6 }}>
                Ainda não temos esse segmento disponível no cadastro. Mesmo assim,
                você pode entrar em contato para solicitar essa melhoria e ajudar
                a definir as próximas evoluções da plataforma.
              </p>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button className="btn btn-outline" onClick={resetSelection}>
                Escolher outro segmento
              </button>
            </div>
          </>
        )}

        {segmento && segmento !== "outros" && !subtipo && (
          <>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 12,
                marginTop: 4,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: "var(--text2)",
                  textTransform: "uppercase",
                  letterSpacing: ".08em",
                }}
              >
                Escolha sua área de atuação
              </div>
              <button
                className="btn-ghost btn btn-sm"
                style={{ color: "var(--gold)", padding: 0 }}
                onClick={resetSelection}
              >
                Voltar
              </button>
            </div>

            <div style={{ display: "grid", gap: 12, marginTop: 8 }}>
              {SUBTIPOS[segmento].map((item) => (
                <button
                  key={item.title}
                  onClick={() => setSubtipo(item.title)}
                  style={cardButtonStyle}
                  onMouseEnter={hoverIn}
                  onMouseLeave={hoverOut}
                >
                  <div style={{ fontWeight: 600, fontSize: 15, color: "#fff" }}>
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "rgba(200,180,255,0.7)",
                      marginTop: 4,
                    }}
                  >
                    {item.desc}
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {segmento && subtipo && (
          <>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 18 }}>
              <span className="badge badge-gold">
                Segmento: {SEGMENTOS.find((s) => s.value === segmento)?.label}
              </span>
              <span className="badge badge-teal">Subtipo: {subtipo}</span>
              <button
                className="btn-ghost btn btn-sm"
                style={{ color: "var(--gold)", padding: 0, marginLeft: "auto" }}
                onClick={() => setSubtipo("")}
              >
                Alterar seleção
              </button>
            </div>

            <div className="form-row">
              <div className="form-group" style={{ gridColumn: "1/-1" }}>
                <label>Nome completo</label>
                <input
                  value={form.nome}
                  onChange={setField("nome")}
                  placeholder="Seu nome"
                />
              </div>
            </div>

            <div className="form-group">
              <label>E-mail</label>
              <input
                type="email"
                value={form.email}
                onChange={setField("email")}
                placeholder="seu@email.com"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Senha</label>
                <input
                  type="password"
                  value={form.pass}
                  onChange={setField("pass")}
                  placeholder="Mínimo 6 chars"
                />
              </div>
              <div className="form-group">
                <label>Confirmar senha</label>
                <input
                  type="password"
                  value={form.confirm}
                  onChange={setField("confirm")}
                  placeholder="••••••"
                  onKeyDown={(e) => e.key === "Enter" && handleRegister()}
                  style={{
                    borderColor:
                      form.confirm && form.confirm !== form.pass
                        ? "var(--wine-light)"
                        : form.confirm && form.confirm === form.pass
                          ? "var(--teal-light)"
                          : "var(--border)",
                  }}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Especialidade / área</label>
              <input
                value={form.especialidade}
                onChange={setField("especialidade")}
                placeholder="Ex: atendimento clínico, corte e coloração..."
              />
            </div>

            <div className="form-group">
              <label>Nome do negócio ou local</label>
              <input
                value={form.local}
                onChange={setField("local")}
                placeholder="Clínica, salão, estúdio ou local de atendimento"
              />
            </div>

           
            <button
              className="btn btn-gold"
              style={{
                width: "100%",
                justifyContent: "center",
                padding: "12px",
                marginTop: 8,
              }}
              onClick={handleRegister}
              disabled={loading}
            >
              {loading ? <span className="loader" /> : <>Criar conta</>}
            </button>
          </>
        )}

        <p
          style={{
            textAlign: "center",
            fontSize: 13,
            color: "var(--text2)",
            marginTop: 20,
          }}
        >
          Já tem conta?{" "}
          <button
            className="btn-ghost btn btn-sm"
            style={{
              color: "var(--gold)",
              padding: 0,
              display: "inline",
              fontWeight: 600,
            }}
            onClick={onSwitch}
          >
            Entrar
          </button>
        </p>
      </div>
    </AuthLayout>
  );
}

/* ─── SIDEBAR ───────────────────────────────────────────────────── */
const BASE_NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", Icon: BarChart2 },
  { id: "appointments", label: "Agendamentos", Icon: Calendar },
  { id: "clients", label: "Clientes", Icon: Users },
  { id: "services", label: "Serviços", Icon: Briefcase },
  { id: "professionals", label: "Profissionais", Icon: Award },
  { id: "settings", label: "Configurações", Icon: Settings },
];

const SEGMENT_UI = {
  saude: {
    title: "Saúde",
    hero: "Aqui está o resumo da sua operação clínica.",
    summary: "Organize pacientes, procedimentos e equipe clínica em um só painel.",
    labels: {
      clients: "Pacientes",
      services: "Procedimentos",
      professionals: "Especialistas",
    },
  },
  beleza: {
    title: "Beleza",
    hero: "Aqui está o resumo do seu espaço de beleza.",
    summary: "Controle agenda, clientes, serviços e equipe com foco em atendimento e recorrência.",
    labels: {
      clients: "Clientes",
      services: "Serviços",
      professionals: "Equipe",
    },
  },
  servicos: {
    title: "Serviços",
    hero: "Aqui está o resumo da sua operação de serviços.",
    summary: "Gerencie sessões, clientes e colaboradores sem complicar o fluxo do dia a dia.",
    labels: {
      clients: "Clientes",
      services: "Sessões",
      professionals: "Colaboradores",
    },
  },
  default: {
    title: "Negócio",
    hero: "{ui.hero}",
    summary: "Acompanhe agenda, clientes, serviços e equipe em um único lugar.",
    labels: {
      clients: "Clientes",
      services: "Serviços",
      professionals: "Profissionais",
    },
  },
};

function getSegmentUI(segmento) {
  return SEGMENT_UI[segmento] || SEGMENT_UI.default;
}

function getNavItemsForSegment(segmento) {
  const ui = getSegmentUI(segmento);
  return BASE_NAV_ITEMS.map((item) => {
    if (item.id === "clients") return { ...item, label: ui.labels.clients };
    if (item.id === "services") return { ...item, label: ui.labels.services };
    if (item.id === "professionals") return { ...item, label: ui.labels.professionals };
    return item;
  });
}

function Sidebar({ active, setPage, navItems, businessProfile }) {
  const { user, logout } = useAuth();
  return (
    <aside
      style={{
        width: 220,
        background: "var(--bg2)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        position: "fixed",
        left: 0,
        top: 0,
        padding: "0 10px 20px",
        zIndex: 100,
      }}
    >
      <div
        style={{
          padding: "24px 10px 18px",
          borderBottom: "1px solid var(--border)",
          marginBottom: 10,
        }}
      >
        <div
          onClick={() => setPage("dashboard")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
            padding: "4px 6px",
            borderRadius: 10,
            transition: "background .15s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.background = "var(--gold-pale)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.background = "transparent")
          }
        >
          <img
            src="/src/assets/logo.webp"
            alt="Timora"
            style={{ height: 28, objectFit: "contain" }}
          />
        </div>
      </div>

      <nav
        style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}
      >
        {navItems.map((n) => (
          <div
            key={n.id}
            className={`sidebar-item${active === n.id ? " active" : ""}`}
            onClick={() => setPage(n.id)}
          >
            <n.Icon size={16} />
            <span>{n.label}</span>
          </div>
        ))}
      </nav>

      <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 10px",
            marginBottom: 6,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background:
                "linear-gradient(135deg,var(--gold-pale),var(--teal-pale))",
              border: "1px solid var(--gold-glow)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 13,
              fontWeight: 700,
              color: "var(--gold)",
              flexShrink: 0,
            }}
          >
            {user?.name?.[0] || "U"}
          </div>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "var(--text)",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {user?.name}
            </div>
            <div style={{ fontSize: 10, color: "var(--text3)" }}>
              {businessProfile?.subtipo || getSegmentUI(businessProfile?.segmento).title}
            </div>
          </div>
        </div>
        <div
          className="sidebar-item"
          onClick={logout}
          style={{ color: "var(--wine-light)" }}
        >
          <LogOut size={15} />
          <span>Sair</span>
        </div>
      </div>
    </aside>
  );
}

/* ─── TOPBAR ─────────────────────────────────────────────────────── */
function TopBar({ page, navItems }) {
  const labels = navItems.reduce((acc, item) => {
    acc[item.id] = item.label;
    return acc;
  }, {});
  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 220,
        right: 0,
        height: 58,
        background: "rgba(10,10,11,.9)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 28px",
        zIndex: 50,
      }}
    >
      <div>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 18,
            fontWeight: 600,
            fontStyle: "italic",
            color: "var(--text)",
          }}
        >
          {labels[page] || "Painel"}
        </span>
        <span style={{ fontSize: 12, color: "var(--text3)", marginLeft: 12 }}>
          {new Date().toLocaleDateString("pt-BR", {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <button className="btn btn-ghost">
          <Bell size={16} />
        </button>
      </div>
    </header>
  );
}

/* ─── STAT CARD ─────────────────────────────────────────────────── */
function StatCard({ label, value, sub, icon, color, bg }) {
  return (
    <div
      className="card stat-card"
      style={{ background: bg, border: `1px solid ${color}22` }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: `${color}18`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color,
          }}
        >
          {icon}
        </div>
        <span
          style={{
            fontSize: 10,
            color: "var(--text3)",
            background: "rgba(255,255,255,.04)",
            padding: "3px 8px",
            borderRadius: 999,
          }}
        >
          {sub}
        </span>
      </div>
      <div
        style={{
          fontSize: 26,
          fontWeight: 700,
          color: "var(--text)",
          fontFamily: "var(--font-display)",
          lineHeight: 1,
          marginBottom: 6,
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: 12, color: "var(--text2)" }}>{label}</div>
    </div>
  );
}

function EmptyStartState({ businessProfile }) {
  const ui = getSegmentUI(businessProfile?.segmento);
  const cards = [
    {
      title: ui.labels.clients,
      desc:
        businessProfile?.segmento === "saude"
          ? "Cadastre seus primeiros pacientes."
          : "Cadastre suas primeiras pessoas atendidas.",
      icon: <Users size={16} />,
    },
    {
      title: ui.labels.services,
      desc:
        businessProfile?.segmento === "saude"
          ? "Adicione consultas, procedimentos ou sessões."
          : "Adicione os serviços que você oferece.",
      icon: <Briefcase size={16} />,
    },
    {
      title: "Agendamentos",
      desc: "Quando começar a lançar dados, sua agenda aparece aqui.",
      icon: <Calendar size={16} />,
    },
  ];

  return (
    <div
      className="card"
      style={{
        padding: 24,
        marginBottom: 24,
        background:
          "linear-gradient(180deg, rgba(141,95,177,.08), rgba(16,13,20,.96))",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <Sparkles size={16} style={{ color: "var(--gold)" }} />
        <span style={{ fontSize: 12, color: "var(--gold)", fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase" }}>
          Conta nova
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {cards.map((item) => (
          <div key={item.title} className="card" style={{ padding: 16, background: "rgba(255,255,255,.02)" }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "var(--gold-pale)", color: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
              {item.icon}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 6 }}>
              {item.title}
            </div>
            <div style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.6 }}>
              {item.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── DASHBOARD ──────────────────────────────────────────────────── */
const WEEK_DATA = [
  { d: "Seg", v: 320 },
  { d: "Ter", v: 480 },
  { d: "Qua", v: 390 },
  { d: "Qui", v: 620 },
  { d: "Sex", v: 810 },
  { d: "Sáb", v: 1050 },
  { d: "Dom", v: 380 },
];
const PIE_COLORS = ["#c9a96e", "#3d8a7a", "#7c2d3e", "#7a5a9e", "#4a7a9b"];

function DashboardPage({ appointments, clients, services, professionals, businessProfile }) {
  const today = new Date().toISOString().split("T")[0];
  const ui = getSegmentUI(businessProfile?.segmento);
  const isEmptyState =
    appointments.length === 0 &&
    clients.length === 0 &&
    services.length === 0 &&
    professionals.length === 0;
  const todayAppts = appointments.filter((a) => a.date === today);
  const totalRev = appointments
    .filter((a) => a.status === "concluido")
    .reduce((s, a) => s + (a.price || 0), 0);
  const byStatus = Object.entries(STATUS_CONFIG)
    .map(([k, v]) => ({
      name: v.label,
      value: appointments.filter((a) => a.status === k).length,
    }))
    .filter((x) => x.value > 0);

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 26,
            fontWeight: 600,
            fontStyle: "italic",
            color: "var(--text)",
          }}
        >
          Bem-vindo ✦
        </h1>
        <p style={{ fontSize: 13, color: "var(--text2)", marginTop: 4 }}>
          Aqui está o resumo do seu negócio.
        </p>
      </div>

      <div
        className="card"
        style={{
          padding: 18,
          marginBottom: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
          background: "linear-gradient(180deg, rgba(141,95,177,.08), rgba(16,13,20,.96))",
        }}
      >
        <div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
            <span className="badge badge-gold">Segmento: {ui.title}</span>
            {businessProfile?.subtipo ? (
              <span className="badge badge-teal">Subtipo: {businessProfile.subtipo}</span>
            ) : null}
          </div>
          <p style={{ fontSize: 13, color: "var(--text2)" }}>{ui.summary}</p>
        </div>
      </div>

      {isEmptyState ? <EmptyStartState businessProfile={businessProfile} /> : null}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 16,
          marginBottom: 28,
        }}
      >
        <StatCard
          label="Faturamento total"
          value={`R$ ${totalRev.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`}
          sub="Concluídos"
          icon={<TrendingUp size={18} />}
          color="var(--gold)"
          bg="rgba(10,10,11,.8)"
        />
        <StatCard
          label="Agendamentos"
          value={appointments.length}
          sub="Total"
          icon={<Calendar size={18} />}
          color="var(--teal-light)"
          bg="rgba(10,10,11,.8)"
        />
        <StatCard
          label={ui.labels.clients}
          value={clients.length}
          sub="Cadastrados"
          icon={<Users size={18} />}
          color="var(--wine-light)"
          bg="rgba(10,10,11,.8)"
        />
        <StatCard
          label="Hoje"
          value={todayAppts.length}
          sub="Agendamentos"
          icon={<Clock size={18} />}
          color="#7a5a9e"
          bg="rgba(10,10,11,.8)"
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr",
          gap: 20,
          marginBottom: 20,
        }}
      >
        <div className="card" style={{ padding: 24 }}>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 16,
              fontStyle: "italic",
              marginBottom: 4,
            }}
          >
            Faturamento Semanal
          </h3>
          <p style={{ fontSize: 12, color: "var(--text2)", marginBottom: 20 }}>
            Receita por dia da semana
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={WEEK_DATA} barSize={26}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--border)"
                vertical={false}
              />
              <XAxis
                dataKey="d"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--text3)", fontSize: 11 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--text3)", fontSize: 10 }}
                tickFormatter={(v) => `R$${v}`}
              />
              <Tooltip
                contentStyle={{
                  background: "var(--bg3)",
                  border: "1px solid var(--border2)",
                  borderRadius: 10,
                  fontSize: 12,
                  color: "var(--text)",
                }}
                formatter={(v) => [`R$ ${v}`, ""]}
                cursor={{ fill: "rgba(201,169,110,.06)" }}
              />
              <Bar dataKey="v" fill="var(--gold)" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card" style={{ padding: 24 }}>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 16,
              fontStyle: "italic",
              marginBottom: 4,
            }}
          >
            Por Status
          </h3>
          <p style={{ fontSize: 12, color: "var(--text2)", marginBottom: 16 }}>
            Distribuição de agendamentos
          </p>
          {byStatus.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={130}>
                <PieChart>
                  <Pie
                    data={byStatus}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={65}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {byStatus.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "var(--bg3)",
                      border: "1px solid var(--border2)",
                      borderRadius: 10,
                      fontSize: 12,
                      color: "var(--text)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "5px 12px",
                  marginTop: 8,
                }}
              >
                {byStatus.map((d, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      fontSize: 11,
                      color: "var(--text2)",
                    }}
                  >
                    <div
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: "50%",
                        background: PIE_COLORS[i],
                      }}
                    />
                    {d.name} ({d.value})
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "30px 0",
                color: "var(--text3)",
                fontSize: 13,
              }}
            >
              Nenhum agendamento ainda
            </div>
          )}
        </div>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 20 }}
      >
        <div className="card" style={{ overflow: "hidden" }}>
          <div
            style={{
              padding: "18px 20px 12px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 16,
                fontStyle: "italic",
              }}
            >
              Agendamentos Recentes
            </h3>
            <span style={{ fontSize: 12, color: "var(--text3)" }}>
              {appointments.length} total
            </span>
          </div>
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Serviço</th>
                <th>Data</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.slice(0, 5).map((a) => {
                const s = STATUS_CONFIG[a.status] || STATUS_CONFIG.agendado;
                return (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 500 }}>{a.client_name || "—"}</td>
                    <td style={{ color: "var(--text2)" }}>
                      {a.service_name || "—"}
                    </td>
                    <td style={{ fontSize: 12, color: "var(--text2)" }}>
                      {a.date
                        ? new Date(a.date + "T12:00:00").toLocaleDateString(
                            "pt-BR",
                          )
                        : "-"}
                    </td>
                    <td>
                      <span className={`badge ${s.color}`}>
                        <span
                          className="status-dot"
                          style={{ background: s.dot }}
                        />
                        {s.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {appointments.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    style={{
                      textAlign: "center",
                      padding: "30px",
                      color: "var(--text3)",
                    }}
                  >
                    Nenhum agendamento
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 16,
              fontStyle: "italic",
              marginBottom: 14,
            }}
          >
            Hoje ({todayAppts.length})
          </h3>
          {todayAppts.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "30px 0",
                color: "var(--text3)",
                fontSize: 13,
              }}
            >
              Nenhum agendamento hoje
            </div>
          ) : (
            todayAppts.map((a) => (
              <div
                key={a.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "10px 0",
                  borderBottom: "1px solid var(--border)",
                }}
              >
                <div
                  style={{
                    width: 3,
                    height: 36,
                    borderRadius: 2,
                    background: "var(--gold)",
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {a.client_name}
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text2)" }}>
                    {a.service_name} · {a.time}
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "var(--gold)",
                    flexShrink: 0,
                  }}
                >
                  {a.professional_name?.split(" ")[0]}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── CALENDAR VIEW ──────────────────────────────────────────────── */
function CalendarView({ appointments, onDayClick }) {
  const [current, setCurrent] = useState(new Date());

  const year = current.getFullYear();
  const month = current.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date().toISOString().split("T")[0];

  const cells = [];
  const adj = firstDay === 0 ? 6 : firstDay - 1;
  for (let i = 0; i < adj; i++) {
    const d = new Date(year, month, -adj + i + 1);
    cells.push({
      date: d.toISOString().split("T")[0],
      day: d.getDate(),
      other: true,
    });
  }
  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(year, month, i);
    cells.push({ date: d.toISOString().split("T")[0], day: i, other: false });
  }
  while (cells.length % 7 !== 0) {
    const d = new Date(year, month + 1, cells.length - daysInMonth - adj + 1);
    cells.push({
      date: d.toISOString().split("T")[0],
      day: d.getDate(),
      other: true,
    });
  }

  const apptsByDate = {};
  appointments.forEach((a) => {
    if (!apptsByDate[a.date]) apptsByDate[a.date] = [];
    apptsByDate[a.date].push(a);
  });

  const monthName = current.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 18,
            fontStyle: "italic",
            textTransform: "capitalize",
          }}
        >
          {monthName}
        </h3>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setCurrent(new Date(year, month - 1, 1))}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => setCurrent(new Date())}
          >
            Hoje
          </button>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => setCurrent(new Date(year, month + 1, 1))}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7,1fr)",
          gap: 4,
          marginBottom: 4,
        }}
      >
        {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((d) => (
          <div
            key={d}
            style={{
              textAlign: "center",
              fontSize: 11,
              fontWeight: 600,
              color: "var(--text3)",
              padding: "6px 0",
            }}
          >
            {d}
          </div>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7,1fr)",
          gap: 4,
        }}
      >
        {cells.map((c, i) => {
          const appts = apptsByDate[c.date] || [];
          return (
            <div
              key={i}
              className={`cal-day${c.date === today ? " today" : ""}${c.other ? " other-month" : ""}`}
              onClick={() => onDayClick && onDayClick(c.date)}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: c.date === today ? 700 : 400,
                  color: c.date === today ? "var(--gold)" : "var(--text2)",
                  marginBottom: 3,
                }}
              >
                {c.day}
              </div>
              {appts.slice(0, 3).map((a, j) => (
                <div
                  key={j}
                  className="cal-appt"
                  title={`${a.time} — ${a.client_name}`}
                >
                  {a.time} {a.client_name?.split(" ")[0]}
                </div>
              ))}
              {appts.length > 3 && (
                <div
                  style={{ fontSize: 9, color: "var(--text3)", marginTop: 2 }}
                >
                  +{appts.length - 3} mais
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── APPOINTMENTS PAGE ──────────────────────────────────────────── */
function AppointmentsPage({
  appointments,
  setAppointments,
  clients,
  services,
  professionals,
}) {
  const toast = useToast();
  const { user } = useAuth();
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("todos");
  const [modal, setModal] = useState(null);
  const [viewAppt, setViewAppt] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [form, setForm] = useState({
    client_id: "",
    service_id: "",
    professional_id: "",
    date: "",
    time: "",
    notes: "",
    status: "agendado",
  });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const filtered = appointments.filter(
    (a) =>
      (statusFilter === "todos" || a.status === statusFilter) &&
      (a.client_name?.toLowerCase().includes(search.toLowerCase()) ||
        a.service_name?.toLowerCase().includes(search.toLowerCase()) ||
        ""),
  );

  const hasConflict = (date, time, profId, excludeId) => {
    return appointments.some(
      (a) =>
        a.id !== excludeId &&
        a.date === date &&
        a.time === time &&
        a.professional_id === profId &&
        a.status !== "cancelado",
    );
  };

  const save = async () => {
    if (!form.client_id || !form.service_id || !form.date || !form.time) {
      toast("Preencha os campos obrigatórios", "error");
      return;
    }
    if (
      hasConflict(form.date, form.time, form.professional_id, modal?.data?.id)
    ) {
      toast(
        "Conflito de horário! Este profissional já tem agendamento neste horário.",
        "error",
      );
      return;
    }
    const client = clients.find(
      (c) => c.id === form.client_id || c.id === +form.client_id,
    );
    const service = services.find(
      (s) => s.id === form.service_id || s.id === +form.service_id,
    );
    const prof = professionals.find(
      (p) => p.id === form.professional_id || p.id === +form.professional_id,
    );

    const payload = {
      user_id: user.id,
      client_id: form.client_id || null,
      client_name: client?.name || "",
      service_id: form.service_id || null,
      service_name: service?.name || "",
      professional_id: form.professional_id || null,
      professional_name: prof?.name || "",
      date: form.date,
      time: form.time,
      notes: form.notes,
      status: form.status,
      price: service?.price || 0,
      duration: service?.duration || 60,
    };

    try {
      if (modal?.mode === "edit") {
        const { data, error } = await supabase
          .from("appointments")
          .update(payload)
          .eq("id", modal.data.id)
          .select()
          .single();
        if (error) throw error;
        setAppointments((prev) =>
          prev.map((a) => (a.id === modal.data.id ? data : a)),
        );
        toast("Agendamento atualizado", "success");
      } else {
        const { data, error } = await supabase
          .from("appointments")
          .insert(payload)
          .select()
          .single();
        if (error) throw error;
        setAppointments((prev) => [data, ...prev]);
        toast("Agendamento criado!", "success");
      }
      setModal(null);
    } catch (e) {
      toast("Erro ao salvar", "error");
    }
  };

  const del = async (id) => {
    try {
      await supabase.from("appointments").delete().eq("id", id);
      setAppointments((prev) => prev.filter((a) => a.id !== id));
      toast("Agendamento removido", "info");
    } catch {
      toast("Erro ao remover", "error");
    }
    setConfirm(null);
  };

  const updateStatus = async (id, status) => {
    try {
      await supabase.from("appointments").update({ status }).eq("id", id);
      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status } : a)),
      );
      if (viewAppt?.id === id) setViewAppt((v) => (v ? { ...v, status } : v));
      toast(`Status: ${STATUS_CONFIG[status].label}`, "success");
    } catch {
      toast("Erro", "error");
    }
  };

  const openAdd = () => {
    setForm({
      client_id: "",
      service_id: "",
      professional_id: "",
      date: new Date().toISOString().split("T")[0],
      time: "09:00",
      notes: "",
      status: "agendado",
    });
    setModal({ mode: "add" });
  };
  const openEdit = (a) => {
    setForm({
      client_id: a.client_id || "",
      service_id: a.service_id || "",
      professional_id: a.professional_id || "",
      date: a.date || "",
      time: a.time || "",
      notes: a.notes || "",
      status: a.status || "agendado",
    });
    setModal({ mode: "edit", data: a });
  };

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 24,
            fontWeight: 600,
            fontStyle: "italic",
          }}
        >
          Agendamentos
        </h1>
        <p style={{ fontSize: 13, color: "var(--text2)", marginTop: 4 }}>
          Gerencie todos os atendimentos.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 20,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <div
          className="search-wrap"
          style={{ flex: "1 1 200px", maxWidth: 300 }}
        >
          <Search size={14} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar cliente ou serviço..."
          />
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {[
            ["todos", "Todos"],
            ...Object.entries(STATUS_CONFIG).map(([k, v]) => [k, v.label]),
          ].map(([v, l]) => (
            <div
              key={v}
              className={`chip${statusFilter === v ? " active" : ""}`}
              onClick={() => setStatusFilter(v)}
            >
              {l}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8, marginLeft: "auto" }}>
          <div
            className={`chip${view === "list" ? " active" : ""}`}
            onClick={() => setView("list")}
          >
            <BarChart2 size={12} />
            Lista
          </div>
          <div
            className={`chip${view === "calendar" ? " active" : ""}`}
            onClick={() => setView("calendar")}
          >
            <Calendar size={12} />
            Calendário
          </div>
          <button className="btn btn-gold" onClick={openAdd}>
            <Plus size={14} />
            Novo
          </button>
        </div>
      </div>

      {view === "calendar" ? (
        <div className="card" style={{ padding: 24 }}>
          <CalendarView
            appointments={filtered}
            onDayClick={(date) => {
              setForm((f) => ({ ...f, date }));
              setModal({ mode: "add" });
            }}
          />
        </div>
      ) : (
        <div className="card" style={{ overflow: "hidden" }}>
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Serviço</th>
                <th>Profissional</th>
                <th>Data & Hora</th>
                <th>Valor</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    style={{
                      textAlign: "center",
                      padding: "40px",
                      color: "var(--text3)",
                    }}
                  >
                    Nenhum agendamento encontrado
                  </td>
                </tr>
              )}
              {filtered.map((a) => {
                const s = STATUS_CONFIG[a.status] || STATUS_CONFIG.agendado;
                return (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 500 }}>{a.client_name || "—"}</td>
                    <td style={{ color: "var(--text2)" }}>
                      {a.service_name || "—"}
                    </td>
                    <td style={{ color: "var(--text2)", fontSize: 12 }}>
                      {a.professional_name || "—"}
                    </td>
                    <td style={{ fontSize: 12 }}>
                      {a.date
                        ? new Date(a.date + "T12:00:00").toLocaleDateString(
                            "pt-BR",
                          )
                        : "-"}{" "}
                      {a.time}
                    </td>
                    <td style={{ fontWeight: 600, color: "var(--gold)" }}>
                      {a.price
                        ? `R$ ${Number(a.price).toFixed(2).replace(".", ",")}`
                        : "-"}
                    </td>
                    <td>
                      <span className={`badge ${s.color}`}>
                        <span
                          className="status-dot"
                          style={{ background: s.dot }}
                        />
                        {s.label}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => setViewAppt(a)}
                        >
                          <Eye size={13} />
                        </button>
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => openEdit(a)}
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          className="btn btn-ghost btn-sm"
                          style={{ color: "var(--wine-light)" }}
                          onClick={() => setConfirm(a.id)}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {modal && (
        <Modal
          title={
            modal.mode === "add" ? "Novo Agendamento" : "Editar Agendamento"
          }
          onClose={() => setModal(null)}
        >
          <div className="form-row">
            <div className="form-group">
              <label>Cliente *</label>
              <select value={form.client_id} onChange={set("client_id")}>
                <option value="">Selecione...</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Serviço *</label>
              <select value={form.service_id} onChange={set("service_id")}>
                <option value="">Selecione...</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} — R$ {Number(s.price).toFixed(2)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Profissional</label>
              <select
                value={form.professional_id}
                onChange={set("professional_id")}
              >
                <option value="">Qualquer</option>
                {professionals.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={form.status} onChange={set("status")}>
                {Object.entries(STATUS_CONFIG).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Data *</label>
              <input type="date" value={form.date} onChange={set("date")} />
            </div>
            <div className="form-group">
              <label>Horário *</label>
              <input type="time" value={form.time} onChange={set("time")} />
            </div>
          </div>
          <div className="form-group">
            <label>Observações</label>
            <textarea
              value={form.notes}
              onChange={set("notes")}
              rows={2}
              style={{ resize: "vertical" }}
              placeholder="Preferências, observações..."
            />
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "flex-end",
              marginTop: 8,
            }}
          >
            <button className="btn btn-outline" onClick={() => setModal(null)}>
              Cancelar
            </button>
            <button className="btn btn-gold" onClick={save}>
              <Check size={14} /> Salvar
            </button>
          </div>
        </Modal>
      )}

      {viewAppt && (
        <Modal
          title={`Agendamento — ${viewAppt.client_name}`}
          onClose={() => setViewAppt(null)}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              marginBottom: 16,
            }}
          >
            {[
              ["Cliente", viewAppt.client_name],
              ["Serviço", viewAppt.service_name],
              ["Profissional", viewAppt.professional_name || "—"],
              [
                "Data",
                viewAppt.date
                  ? new Date(viewAppt.date + "T12:00:00").toLocaleDateString(
                      "pt-BR",
                    )
                  : "-",
              ],
              ["Horário", viewAppt.time || "-"],
              [
                "Valor",
                viewAppt.price
                  ? `R$ ${Number(viewAppt.price).toFixed(2).replace(".", ",")}`
                  : "-",
              ],
            ].map(([k, v]) => (
              <div
                key={k}
                style={{
                  background: "var(--bg3)",
                  padding: "10px 14px",
                  borderRadius: 8,
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    color: "var(--text3)",
                    marginBottom: 3,
                  }}
                >
                  {k}
                </div>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{v}</div>
              </div>
            ))}
          </div>
          {viewAppt.notes && (
            <div
              style={{
                background: "var(--gold-pale)",
                border: "1px solid var(--gold-glow)",
                borderRadius: 8,
                padding: "10px 14px",
                marginBottom: 16,
                fontSize: 13,
                color: "var(--text2)",
              }}
            >
              {viewAppt.notes}
            </div>
          )}
          <h4
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 14,
              marginBottom: 10,
            }}
          >
            Atualizar Status
          </h4>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {Object.entries(STATUS_CONFIG).map(([k, v]) => (
              <button
                key={k}
                className={`btn btn-sm ${k === viewAppt.status ? "btn-gold" : "btn-outline"}`}
                onClick={() => updateStatus(viewAppt.id, k)}
              >
                <span
                  className="status-dot"
                  style={{ background: v.dot, width: 6, height: 6 }}
                />
                {v.label}
              </button>
            ))}
          </div>
        </Modal>
      )}

      {confirm && (
        <Confirm
          msg="Excluir este agendamento?"
          onConfirm={() => del(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}

/* ─── CLIENTS PAGE ───────────────────────────────────────────────── */
function ClientsPage({ clients, setClients, appointments }) {
  const toast = useToast();
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    notes: "",
  });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const filtered = clients.filter(
    (c) =>
      c.name?.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase()) ||
      "",
  );

  const save = async () => {
    if (!form.name) {
      toast("Nome obrigatório", "error");
      return;
    }
    try {
      if (modal.mode === "edit") {
        const { data, error } = await supabase
          .from("clients")
          .update({
            name: form.name,
            phone: form.phone,
            email: form.email,
            notes: form.notes,
          })
          .eq("id", modal.data.id)
          .select()
          .single();
        if (error) throw error;
        setClients((prev) =>
          prev.map((c) => (c.id === modal.data.id ? data : c)),
        );
        toast("Cliente atualizado", "success");
      } else {
        const { data, error } = await supabase
          .from("clients")
          .insert({
            user_id: user.id,
            name: form.name,
            phone: form.phone,
            email: form.email,
            notes: form.notes,
          })
          .select()
          .single();
        if (error) throw error;
        setClients((prev) => [data, ...prev]);
        toast(`${form.name} cadastrado!`, "success");
      }
      setModal(null);
    } catch {
      toast("Erro ao salvar", "error");
    }
  };

  const del = async (id) => {
    try {
      await supabase.from("clients").delete().eq("id", id);
      setClients((prev) => prev.filter((c) => c.id !== id));
      toast("Cliente removido", "info");
    } catch {
      toast("Erro", "error");
    }
    setConfirm(null);
  };

  const colors = ["#c9a96e", "#3d8a7a", "#a03850", "#7a5a9e", "#4a7a9b"];
  const getColor = (name) => colors[name?.charCodeAt(0) % colors.length || 0];

  const clientApptCount = (id) =>
    appointments.filter((a) => a.client_id === id || a.client_id === String(id))
      .length;

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 24,
            fontWeight: 600,
            fontStyle: "italic",
          }}
        >
          Clientes
        </h1>
        <p style={{ fontSize: 13, color: "var(--text2)", marginTop: 4 }}>
          {clients.length} cliente{clients.length !== 1 ? "s" : ""} cadastrado
          {clients.length !== 1 ? "s" : ""}.
        </p>
      </div>
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 20,
          alignItems: "center",
        }}
      >
        <div
          className="search-wrap"
          style={{ flex: "1 1 200px", maxWidth: 340 }}
        >
          <Search size={14} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar cliente..."
          />
        </div>
        <button
          className="btn btn-gold"
          style={{ marginLeft: "auto" }}
          onClick={() => {
            setForm({ name: "", phone: "", email: "", notes: "" });
            setModal({ mode: "add" });
          }}
        >
          <Plus size={14} />
          Novo Cliente
        </button>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
          gap: 16,
        }}
      >
        {filtered.map((c) => {
          const color = getColor(c.name);
          const count = clientApptCount(c.id);
          return (
            <div
              key={c.id}
              className="card"
              style={{ padding: 20, transition: "all .2s" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-2px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  marginBottom: 14,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      background: `${color}18`,
                      border: `1px solid ${color}33`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color,
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: 18,
                      flexShrink: 0,
                    }}
                  >
                    {c.name?.[0] || "?"}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>
                      {c.name}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text3)" }}>
                      {count} atendimento{count !== 1 ? "s" : ""}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 2 }}>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setForm({ ...c });
                      setModal({ mode: "edit", data: c });
                    }}
                  >
                    <Edit2 size={13} />
                  </button>
                  <button
                    className="btn btn-ghost btn-sm"
                    style={{ color: "var(--wine-light)" }}
                    onClick={() => setConfirm(c.id)}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {c.phone && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 7,
                      fontSize: 12,
                      color: "var(--text2)",
                    }}
                  >
                    <Phone size={12} style={{ color, flexShrink: 0 }} />
                    {c.phone}
                  </div>
                )}
                {c.email && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 7,
                      fontSize: 12,
                      color: "var(--text2)",
                    }}
                  >
                    <Mail size={12} style={{ color, flexShrink: 0 }} />
                    {c.email}
                  </div>
                )}
                {c.notes && (
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--text3)",
                      fontStyle: "italic",
                      marginTop: 4,
                      paddingTop: 8,
                      borderTop: "1px solid var(--border)",
                    }}
                  >
                    {c.notes}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div
            style={{
              gridColumn: "1/-1",
              textAlign: "center",
              padding: "40px",
              color: "var(--text3)",
            }}
          >
            Nenhum cliente encontrado
          </div>
        )}
      </div>
      {modal && (
        <Modal
          title={modal.mode === "add" ? "Novo Cliente" : "Editar Cliente"}
          onClose={() => setModal(null)}
        >
          <div className="form-group">
            <label>Nome *</label>
            <input
              value={form.name}
              onChange={set("name")}
              placeholder="Nome completo"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Telefone</label>
              <input
                value={form.phone}
                onChange={set("phone")}
                placeholder="(00) 00000-0000"
              />
            </div>
            <div className="form-group">
              <label>E-mail</label>
              <input
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="email@exemplo.com"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Observações</label>
            <textarea
              value={form.notes}
              onChange={set("notes")}
              rows={2}
              style={{ resize: "vertical" }}
              placeholder="Preferências, alergias..."
            />
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "flex-end",
              marginTop: 8,
            }}
          >
            <button className="btn btn-outline" onClick={() => setModal(null)}>
              Cancelar
            </button>
            <button className="btn btn-gold" onClick={save}>
              <Check size={14} /> Salvar
            </button>
          </div>
        </Modal>
      )}
      {confirm && (
        <Confirm
          msg="Excluir este cliente?"
          onConfirm={() => del(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}

/* ─── SERVICES PAGE ──────────────────────────────────────────────── */
function ServicesPage({ services, setServices }) {
  const toast = useToast();
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [form, setForm] = useState({
    name: "",
    category: "Cabelo",
    duration: 60,
    price: "",
    description: "",
  });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const CATS = ["Cabelo", "Barba", "Estética", "Massagem", "Unhas", "Outros"];

  const save = async () => {
    if (!form.name || !form.price) {
      toast("Nome e preço obrigatórios", "error");
      return;
    }
    try {
      const payload = {
        user_id: user.id,
        name: form.name,
        category: form.category,
        duration: +form.duration,
        price: +form.price,
        description: form.description,
      };
      if (modal.mode === "edit") {
        const { data, error } = await supabase
          .from("services")
          .update(payload)
          .eq("id", modal.data.id)
          .select()
          .single();
        if (error) throw error;
        setServices((prev) =>
          prev.map((s) => (s.id === modal.data.id ? data : s)),
        );
        toast("Serviço atualizado", "success");
      } else {
        const { data, error } = await supabase
          .from("services")
          .insert(payload)
          .select()
          .single();
        if (error) throw error;
        setServices((prev) => [data, ...prev]);
        toast("Serviço criado!", "success");
      }
      setModal(null);
    } catch {
      toast("Erro ao salvar", "error");
    }
  };

  const del = async (id) => {
    try {
      await supabase.from("services").delete().eq("id", id);
      setServices((prev) => prev.filter((s) => s.id !== id));
      toast("Serviço removido", "info");
    } catch {
      toast("Erro", "error");
    }
    setConfirm(null);
  };

  const filtered = services.filter(
    (s) =>
      s.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.category?.toLowerCase().includes(search.toLowerCase()) ||
      "",
  );

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 24,
            fontWeight: 600,
            fontStyle: "italic",
          }}
        >
          Serviços
        </h1>
        <p style={{ fontSize: 13, color: "var(--text2)", marginTop: 4 }}>
          {services.length} serviço{services.length !== 1 ? "s" : ""} cadastrado
          {services.length !== 1 ? "s" : ""}.
        </p>
      </div>
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 20,
          alignItems: "center",
        }}
      >
        <div
          className="search-wrap"
          style={{ flex: "1 1 200px", maxWidth: 300 }}
        >
          <Search size={14} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar serviço..."
          />
        </div>
        <button
          className="btn btn-gold"
          style={{ marginLeft: "auto" }}
          onClick={() => {
            setForm({
              name: "",
              category: "Cabelo",
              duration: 60,
              price: "",
              description: "",
            });
            setModal({ mode: "add" });
          }}
        >
          <Plus size={14} />
          Novo Serviço
        </button>
      </div>
      <div className="card" style={{ overflow: "hidden" }}>
        <table>
          <thead>
            <tr>
              <th>Serviço</th>
              <th>Categoria</th>
              <th>Duração</th>
              <th>Preço</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  style={{
                    textAlign: "center",
                    padding: "40px",
                    color: "var(--text3)",
                  }}
                >
                  Nenhum serviço
                </td>
              </tr>
            )}
            {filtered.map((s) => (
              <tr key={s.id}>
                <td>
                  <div style={{ fontWeight: 500 }}>{s.name}</div>
                  {s.description && (
                    <div style={{ fontSize: 11, color: "var(--text3)" }}>
                      {s.description.substring(0, 50)}
                    </div>
                  )}
                </td>
                <td>
                  <span className="badge badge-muted">{s.category}</span>
                </td>
                <td style={{ color: "var(--text2)" }}>{s.duration} min</td>
                <td style={{ fontWeight: 600, color: "var(--gold)" }}>
                  R$ {Number(s.price).toFixed(2).replace(".", ",")}
                </td>
                <td>
                  <div style={{ display: "flex", gap: 4 }}>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        setForm({ ...s, price: String(s.price) });
                        setModal({ mode: "edit", data: s });
                      }}
                    >
                      <Edit2 size={13} />
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      style={{ color: "var(--wine-light)" }}
                      onClick={() => setConfirm(s.id)}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modal && (
        <Modal
          title={modal.mode === "add" ? "Novo Serviço" : "Editar Serviço"}
          onClose={() => setModal(null)}
        >
          <div className="form-group">
            <label>Nome *</label>
            <input
              value={form.name}
              onChange={set("name")}
              placeholder="Nome do serviço"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Categoria</label>
              <select value={form.category} onChange={set("category")}>
                {CATS.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Duração (min)</label>
              <input
                type="number"
                value={form.duration}
                onChange={set("duration")}
                placeholder="60"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Preço (R$) *</label>
            <input
              type="number"
              step="0.01"
              value={form.price}
              onChange={set("price")}
              placeholder="0,00"
            />
          </div>
          <div className="form-group">
            <label>Descrição</label>
            <textarea
              value={form.description}
              onChange={set("description")}
              rows={2}
              style={{ resize: "vertical" }}
              placeholder="Descrição breve..."
            />
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "flex-end",
              marginTop: 8,
            }}
          >
            <button className="btn btn-outline" onClick={() => setModal(null)}>
              Cancelar
            </button>
            <button className="btn btn-gold" onClick={save}>
              <Check size={14} /> Salvar
            </button>
          </div>
        </Modal>
      )}
      {confirm && (
        <Confirm
          msg="Excluir este serviço?"
          onConfirm={() => del(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}

/* ─── PROFESSIONALS PAGE ─────────────────────────────────────────── */
function ProfessionalsPage({ professionals, setProfessionals, appointments }) {
  const toast = useToast();
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [form, setForm] = useState({ name: "", specialty: "", bio: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = async () => {
    if (!form.name) {
      toast("Nome obrigatório", "error");
      return;
    }
    try {
      const payload = {
        user_id: user.id,
        name: form.name,
        specialty: form.specialty,
        bio: form.bio,
      };
      if (modal.mode === "edit") {
        const { data, error } = await supabase
          .from("professionals")
          .update(payload)
          .eq("id", modal.data.id)
          .select()
          .single();
        if (error) throw error;
        setProfessionals((prev) =>
          prev.map((p) => (p.id === modal.data.id ? data : p)),
        );
        toast("Profissional atualizado", "success");
      } else {
        const { data, error } = await supabase
          .from("professionals")
          .insert(payload)
          .select()
          .single();
        if (error) throw error;
        setProfessionals((prev) => [data, ...prev]);
        toast("Profissional cadastrado!", "success");
      }
      setModal(null);
    } catch {
      toast("Erro ao salvar", "error");
    }
  };

  const del = async (id) => {
    try {
      await supabase.from("professionals").delete().eq("id", id);
      setProfessionals((prev) => prev.filter((p) => p.id !== id));
      toast("Profissional removido", "info");
    } catch {
      toast("Erro", "error");
    }
    setConfirm(null);
  };

  const colors = ["#c9a96e", "#3d8a7a", "#a03850", "#7a5a9e", "#4a7a9b"];
  const getColor = (name) => colors[name?.charCodeAt(0) % colors.length || 0];
  const profApptCount = (id) =>
    appointments.filter(
      (a) => a.professional_id === id || a.professional_id === String(id),
    ).length;

  const filtered = professionals.filter(
    (p) =>
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.specialty?.toLowerCase().includes(search.toLowerCase()) ||
      "",
  );

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 24,
            fontWeight: 600,
            fontStyle: "italic",
          }}
        >
          Profissionais
        </h1>
        <p style={{ fontSize: 13, color: "var(--text2)", marginTop: 4 }}>
          {professionals.length} profissional
          {professionals.length !== 1 ? "is" : ""} cadastrado
          {professionals.length !== 1 ? "s" : ""}.
        </p>
      </div>
      <div
        style={{
          display: "flex",
          gap: 12,
          marginBottom: 20,
          alignItems: "center",
        }}
      >
        <div
          className="search-wrap"
          style={{ flex: "1 1 200px", maxWidth: 300 }}
        >
          <Search size={14} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar profissional..."
          />
        </div>
        <button
          className="btn btn-gold"
          style={{ marginLeft: "auto" }}
          onClick={() => {
            setForm({ name: "", specialty: "", bio: "" });
            setModal({ mode: "add" });
          }}
        >
          <Plus size={14} />
          Novo Profissional
        </button>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))",
          gap: 16,
        }}
      >
        {filtered.map((p) => {
          const color = getColor(p.name);
          const count = profApptCount(p.id);
          return (
            <div
              key={p.id}
              className="card"
              style={{ padding: 24, transition: "all .2s" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-2px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: "50%",
                      background: `${color}18`,
                      border: `2px solid ${color}33`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color,
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: 20,
                    }}
                  >
                    {p.name?.[0]}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>
                      {p.name}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text2)" }}>
                      {p.specialty}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 2 }}>
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => {
                      setForm({ ...p });
                      setModal({ mode: "edit", data: p });
                    }}
                  >
                    <Edit2 size={13} />
                  </button>
                  <button
                    className="btn btn-ghost btn-sm"
                    style={{ color: "var(--wine-light)" }}
                    onClick={() => setConfirm(p.id)}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
              {p.bio && (
                <p
                  style={{
                    fontSize: 12,
                    color: "var(--text2)",
                    lineHeight: 1.6,
                    marginBottom: 12,
                  }}
                >
                  {p.bio}
                </p>
              )}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: 12,
                  borderTop: "1px solid var(--border)",
                }}
              >
                <span style={{ fontSize: 12, color: "var(--text3)" }}>
                  {count} atendimento{count !== 1 ? "s" : ""}
                </span>
                <span
                  className={`badge ${count > 0 ? "badge-gold" : "badge-muted"}`}
                >
                  {count > 0 ? "Ativo" : "Novo"}
                </span>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div
            style={{
              gridColumn: "1/-1",
              textAlign: "center",
              padding: "40px",
              color: "var(--text3)",
            }}
          >
            Nenhum profissional encontrado
          </div>
        )}
      </div>
      {modal && (
        <Modal
          title={
            modal.mode === "add" ? "Novo Profissional" : "Editar Profissional"
          }
          onClose={() => setModal(null)}
        >
          <div className="form-group">
            <label>Nome *</label>
            <input
              value={form.name}
              onChange={set("name")}
              placeholder="Nome completo"
            />
          </div>
          <div className="form-group">
            <label>Especialidade</label>
            <input
              value={form.specialty}
              onChange={set("specialty")}
              placeholder="Ex: Corte & Coloração"
            />
          </div>
          <div className="form-group">
            <label>Bio</label>
            <textarea
              value={form.bio}
              onChange={set("bio")}
              rows={3}
              style={{ resize: "vertical" }}
              placeholder="Breve descrição..."
            />
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              justifyContent: "flex-end",
              marginTop: 8,
            }}
          >
            <button className="btn btn-outline" onClick={() => setModal(null)}>
              Cancelar
            </button>
            <button className="btn btn-gold" onClick={save}>
              <Check size={14} /> Salvar
            </button>
          </div>
        </Modal>
      )}
      {confirm && (
        <Confirm
          msg="Excluir este profissional?"
          onConfirm={() => del(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}

/* ─── SETTINGS PAGE ──────────────────────────────────────────────── */
function SettingsPage() {
  const toast = useToast();
  const { user } = useAuth();
  const [settings, setSettings] = useState({
    businessName: "Meu Negócio",
    phone: "",
    email: "",
    address: "",
  });
  const set = (k) => (e) => setSettings((s) => ({ ...s, [k]: e.target.value }));
  return (
    <div className="fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 24,
            fontWeight: 600,
            fontStyle: "italic",
          }}
        >
          Configurações
        </h1>
        <p style={{ fontSize: 13, color: "var(--text2)", marginTop: 4 }}>
          Personalize sua plataforma.
        </p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div className="card" style={{ padding: 28 }}>
          <h3
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 17,
              fontStyle: "italic",
              marginBottom: 20,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Briefcase size={16} style={{ color: "var(--gold)" }} />
            Dados do Negócio
          </h3>
          {[
            ["businessName", "Nome do negócio"],
            ["phone", "Telefone"],
            ["email", "E-mail comercial"],
            ["address", "Endereço"],
          ].map(([k, l]) => (
            <div className="form-group" key={k}>
              <label>{l}</label>
              <input value={settings[k]} onChange={set(k)} />
            </div>
          ))}
          <button
            className="btn btn-gold"
            onClick={() => toast("Configurações salvas!", "success")}
          >
            <Check size={14} />
            Salvar
          </button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="card" style={{ padding: 28 }}>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 17,
                fontStyle: "italic",
                marginBottom: 16,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Shield size={16} style={{ color: "var(--teal-light)" }} />
              Conta
            </h3>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px",
                background: "var(--bg3)",
                borderRadius: 10,
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: "var(--gold-pale)",
                  border: "1px solid var(--gold-glow)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "var(--gold)",
                }}
              >
                {user?.name?.[0] || "U"}
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>
                  {user?.name}
                </div>
                <div style={{ fontSize: 12, color: "var(--text2)" }}>
                  {user?.email}
                </div>
              </div>
            </div>
            <p style={{ fontSize: 12, color: "var(--text3)", lineHeight: 1.7 }}>
              Para alterar sua senha, use a opção "Esqueci minha senha" na tela
              de login.
            </p>
          </div>
          <div className="card" style={{ padding: 28 }}>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 17,
                fontStyle: "italic",
                marginBottom: 12,
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <Info size={16} style={{ color: "var(--text3)" }} />
              Sobre
            </h3>
            <div
              style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.8 }}
            >
              <strong style={{ color: "var(--gold)" }}>Timora</strong> —
              Plataforma de agendamentos premium
              <br />
              Versão 1.0.0 · React + Supabase
              <br />
              <span style={{ fontSize: 11, color: "var(--text3)" }}>
                LGPD compliance · Dados criptografados
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── MAIN APP ───────────────────────────────────────────────────── */
function AppShell() {
  const { user, loading: authLoading } = useAuth();
  const toast = useToast();
  const [authPage, setAuthPage] = useState("landing");
  const [page, setPage] = useState("dashboard");
  const [appointments, setAppointments] = useState([]);
  const [clients, setClients] = useState([]);
  const [services, setServices] = useState([]);
  const [professionals, setProfessionals] = useState([]);
  const [businessProfile, setBusinessProfile] = useState(null);
  const [dataLoading, setDataLoading] = useState(true);

  const loadAll = useCallback(async () => {
    if (!user) return;
    setDataLoading(true);
    try {
      const [pa, pc, ps, pp, pb] = await Promise.all([
        supabase
          .from("appointments")
          .select("*")
          .eq("user_id", user.id)
          .order("date", { ascending: false }),
        supabase
          .from("clients")
          .select("*")
          .eq("user_id", user.id)
          .order("name"),
        supabase
          .from("services")
          .select("*")
          .eq("user_id", user.id)
          .order("name"),
        supabase
          .from("professionals")
          .select("*")
          .eq("user_id", user.id)
          .order("name"),
        supabase
          .from("business_profiles")
          .select("*")
          .eq("user_id", user.id)
          .limit(1)
          .maybeSingle(),
      ]);

      const profs = pa?.data || [],
        cls = pc?.data || [],
        svcs = ps?.data || [],
        profsData = pp?.data || [];
      setBusinessProfile(pb?.data || null);

      setAppointments(profs);
      setClients(cls);
      setServices(svcs);
      setProfessionals(profsData);
    } catch (e) {
      console.error(e);
      toast("Erro ao carregar dados", "error");
    } finally {
      setDataLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) loadAll();
    else {
      setBusinessProfile(null);
      setDataLoading(false);
    }
  }, [user, loadAll]);

  const navItems = getNavItemsForSegment(businessProfile?.segmento);

  useEffect(() => {
    if (!navItems.some((item) => item.id === page)) {
      setPage("dashboard");
    }
  }, [page, navItems]);

  if (authLoading)
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          flexDirection: "column",
          gap: 16,
          background: "var(--bg)",
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: "linear-gradient(135deg,var(--gold),#a8803a)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Calendar size={20} style={{ color: "#0a0a0b" }} />
        </div>
        <span className="loader" />
      </div>
    );

  if (!user) {
    if (authPage === "landing")
      return <LandingPage onEnter={() => setAuthPage("login")} />;
    if (authPage === "register")
      return <RegisterPage onSwitch={() => setAuthPage("login")} />;
    return (
      <LoginPage
        onSwitch={() => setAuthPage("register")}
        onBack={() => setAuthPage("landing")}
      />
    );
  }

  if (dataLoading)
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          flexDirection: "column",
          gap: 16,
          background: "var(--bg)",
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: "linear-gradient(135deg,var(--gold),#a8803a)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Calendar size={20} style={{ color: "#0a0a0b" }} />
        </div>
        <span className="loader" />
        <p style={{ fontSize: 12, color: "var(--text3)" }}>Carregando...</p>
      </div>
    );

  const pages = {
    dashboard: (
      <DashboardPage
        appointments={appointments}
        clients={clients}
        services={services}
        professionals={professionals}
        businessProfile={businessProfile}
      />
    ),
    appointments: (
      <AppointmentsPage
        appointments={appointments}
        setAppointments={setAppointments}
        clients={clients}
        services={services}
        professionals={professionals}
      />
    ),
    clients: (
      <ClientsPage
        clients={clients}
        setClients={setClients}
        appointments={appointments}
      />
    ),
    services: <ServicesPage services={services} setServices={setServices} />,
    professionals: (
      <ProfessionalsPage
        professionals={professionals}
        setProfessionals={setProfessionals}
        appointments={appointments}
      />
    ),
    settings: <SettingsPage />,
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar active={page} setPage={setPage} navItems={navItems} businessProfile={businessProfile} />
      <main
        style={{
          marginLeft: 220,
          flex: 1,
          paddingTop: 58,
          minHeight: "100vh",
          background: "var(--bg)",
        }}
      >
        <TopBar page={page} navItems={navItems} />
        <div style={{ padding: "28px 28px 40px" }}>
          {pages[page] || pages.dashboard}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <>
      <FontLink />
      <GlobalStyles />
      <AuthProvider>
        <ToastProvider>
          <AppShell />
        </ToastProvider>
      </AuthProvider>
    </>
  );
}
