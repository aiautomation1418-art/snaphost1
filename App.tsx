
import React, { useState, useEffect } from 'react';
import { 
  CloudArrowUpIcon, 
  CommandLineIcon, 
  CheckCircleIcon,
  ClipboardIcon,
  ArrowRightOnRectangleIcon,
  CreditCardIcon,
  RocketLaunchIcon,
  KeyIcon,
  EnvelopeIcon,
  PhoneIcon,
  CircleStackIcon,
  LifebuoyIcon,
  ArrowPathIcon,
  EyeIcon,
  EyeSlashIcon,
  ExclamationTriangleIcon,
  BanknotesIcon,
  UserCircleIcon,
  ShieldExclamationIcon,
  ShieldCheckIcon,
  XMarkIcon,
  ChatBubbleBottomCenterTextIcon,
  ArrowTopRightOnSquareIcon,
  GlobeAltIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';

// --- CONFIGURATION ---
// Netlify functions are relative to the site root
const API_ENDPOINTS = {
  upload: '/.netlify/functions/upload',
  signup: '/.netlify/functions/signup',
  login: '/.netlify/functions/login'
};

const COMPANY = {
  name: "Mehran Ali",
  phone: "+92 314 3401418",
  email: "mehran.ali.1418@gmail.com",
  paymentDetails: {
    bank: "EasyPaisa / JazzCash",
    account: "0314 3401418",
    holder: "Mehran Ali"
  }
};

type Plan = {
  id: string;
  name: string;
  price: string;
  features: string[];
  limit: string;
  storage: string;
  support: string;
};

const PLANS: Plan[] = [
  { id: 'free', name: "Free Trial", price: "0.00", features: ["Public URLs", "API Access", "50 Uploads/Day"], limit: "50/day", storage: "500MB", support: "Email" },
  { id: 'automation', name: "Automation", price: "1.99", features: ["Unlimited Hosting", "CDN Enabled", "API V1 Priority"], limit: "500/day", storage: "5GB", support: "24h" },
  { id: 'pro', name: "Pro Stack", price: "2.99", features: ["Priority Traffic", "Edge CDN", "Webhooks"], limit: "2500/day", storage: "25GB", support: "1h" },
  { id: 'enterprise', name: "Enterprise", price: "5.99", features: ["Custom Domains", "White Label", "Dedicated Server"], limit: "Unlimited", storage: "1TB+", support: "Live Chat" },
];

type Page = 'home' | 'login' | 'signup' | 'dashboard' | 'pricing' | 'faq' | 'help';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; plan: string } | null>(null);
  const [uploads, setUploads] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState<Plan | null>(null);

  useEffect(() => {
    if (!isLoggedIn && (currentPage === 'dashboard')) {
      setCurrentPage('login');
    }
    window.scrollTo(0, 0);
  }, [currentPage, isLoggedIn]);

  const copy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError(null);
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get('email') || '');
    setIsAuthenticating(true);

    try {
      const res = await fetch(API_ENDPOINTS.login, {
        method: 'POST',
        body: JSON.stringify({ email })
      });
      if (res.ok) {
        setIsLoggedIn(true);
        setUser({ name: "Operator", email, plan: "FREE" });
        setCurrentPage('dashboard');
      }
    } catch (err) {
      setAuthError("Auth Node Connection Failed");
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthError(null);
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get('name') || '');
    const email = String(formData.get('email') || '');
    setIsAuthenticating(true);

    try {
      const res = await fetch(API_ENDPOINTS.signup, {
        method: 'POST',
        body: JSON.stringify({ name, email })
      });
      if (res.ok) {
        setIsLoggedIn(true);
        setUser({ name, email, plan: "FREE" });
        setCurrentPage('dashboard');
      }
    } catch (err) {
      setAuthError("Registration system busy.");
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch(API_ENDPOINTS.upload, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setUploads([{ id: Date.now(), name: file.name, url: data.image_url, date: "Live" }, ...uploads]);
      } else {
        alert(data.error || "Upload failed");
      }
    } catch (error) {
      alert("Function Execution Error. Check Netlify logs.");
    } finally {
      setIsUploading(false);
    }
  };

  const Navbar = () => (
    <nav className="border-b border-white/10 bg-black/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
          <div className="w-10 h-10 bg-yellow-400 rounded flex items-center justify-center">
            <CloudArrowUpIcon className="w-7 h-7 text-black" />
          </div>
          <span className="text-2xl font-black text-white tracking-tighter uppercase italic">SnapHost</span>
        </div>
        <div className="hidden md:flex gap-8 items-center">
          {['pricing', 'faq', 'help'].map((p) => (
            <button key={p} onClick={() => setCurrentPage(p as Page)} className="text-[10px] font-black text-white/40 hover:text-yellow-400 uppercase tracking-widest">{p}</button>
          ))}
          {isLoggedIn ? (
            <button onClick={() => setCurrentPage('dashboard')} className="text-xs font-black text-yellow-400 border-b-2 border-yellow-400 pb-1">CONSOLE</button>
          ) : (
            <button onClick={() => setCurrentPage('login')} className="text-xs font-black bg-yellow-400 text-black px-6 py-2 rounded-sm uppercase tracking-widest">LOGIN</button>
          )}
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-black text-white selection:bg-yellow-400 selection:text-black">
      <Navbar />

      {currentPage === 'home' && (
        <main className="animate-in fade-in duration-700 pt-40 pb-20 px-6 text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 text-[10px] font-black tracking-[0.2em] uppercase mb-10 rounded-full">
            <RocketLaunchIcon className="w-4 h-4" /> Serverless Edge Infrastructure
          </div>
          <h1 className="text-7xl md:text-9xl font-black text-white mb-8 leading-[0.85] tracking-tighter uppercase italic">
            Pro Image <br/> <span className="text-yellow-400">Hosting API</span>
          </h1>
          <p className="text-xl text-white/40 mb-12 max-w-2xl mx-auto italic">
            Stateless, high-performance image delivery for n8n. Deployment-ready for Netlify functions.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button onClick={() => setCurrentPage('signup')} className="px-12 py-5 bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xl uppercase italic tracking-tight transition-all rounded-sm shadow-xl shadow-yellow-400/20">Initialize Console</button>
          </div>
        </main>
      )}

      {currentPage === 'dashboard' && isLoggedIn && (
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex justify-between items-center mb-16">
            <h2 className="text-5xl font-black uppercase italic tracking-tighter">Command Center</h2>
            <div className="p-6 bg-yellow-400 text-black rounded-sm flex items-center gap-4">
              <ShieldCheckIcon className="w-8 h-8" />
              <div className="font-black uppercase italic text-lg">{user?.plan} SUBSYSTEM</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <div className="bg-neutral-900 border-2 border-dashed border-white/10 p-24 relative flex flex-col items-center justify-center group hover:border-yellow-400 transition-all rounded-lg">
                <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleUpload} />
                <div className="w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center mb-8">
                  <CloudArrowUpIcon className="w-12 h-12 text-black" />
                </div>
                <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter">{isUploading ? 'SYNCHRONIZING...' : 'DROP ASSET'}</h3>
                {isUploading && (
                  <div className="mt-10 w-full max-w-sm bg-black h-1.5 overflow-hidden rounded-full">
                    <div className="h-full bg-yellow-400 animate-[progress_1s_linear_infinite] w-[40%]"></div>
                  </div>
                )}
              </div>

              <div className="bg-neutral-900 border border-white/5 rounded-lg overflow-hidden">
                <div className="p-6 border-b border-white/5 bg-black/40 flex justify-between items-center">
                  <h3 className="font-black uppercase italic tracking-widest flex items-center gap-3 text-xl"><CircleStackIcon className="w-6 h-6 text-yellow-400" /> Image Repository</h3>
                </div>
                <div className="divide-y divide-white/5">
                  {uploads.length === 0 ? (
                    <div className="p-20 text-center text-white/10 font-black uppercase italic tracking-[0.5em]">No Data Cached</div>
                  ) : uploads.map(img => (
                    <div key={img.id} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                      <div className="flex items-center gap-6">
                        <img src={img.url} className="w-16 h-16 object-cover border border-white/10 rounded" />
                        <div>
                          <p className="font-black uppercase italic text-white truncate max-w-[200px]">{img.name}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="bg-black px-4 py-2 rounded text-[10px] font-mono text-yellow-400/60 max-w-[200px] truncate">{img.url}</div>
                        <button onClick={() => copy(img.url, String(img.id))} className="p-3 bg-white/5 hover:bg-yellow-400 hover:text-black transition-all rounded">
                          {copied === String(img.id) ? <CheckCircleIcon className="w-5 h-5" /> : <ClipboardIcon className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="space-y-10">
              <div className="bg-neutral-900 p-8 border border-white/5 rounded-lg">
                <h4 className="text-xl font-black uppercase italic mb-8 flex items-center gap-3">
                   Function API
                </h4>
                <div className="p-4 bg-black border border-white/5 rounded mb-6">
                  <p className="text-[9px] text-white/20 font-black uppercase tracking-widest mb-2">POST Entry</p>
                  <code className="text-[10px] text-yellow-400 break-all">{API_ENDPOINTS.upload}</code>
                </div>
                <div className="p-4 bg-neutral-800 rounded">
                   <p className="text-[10px] text-white/50 font-bold uppercase leading-relaxed">
                     This endpoint is 100% compatible with the n8n HTTP Request node. Use multipart-form-data with field "image".
                   </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}

      {(currentPage === 'login' || currentPage === 'signup') && (
        <div className="py-40 px-6 max-w-lg mx-auto">
          <div className="bg-neutral-900 p-12 border border-white/10 rounded-lg shadow-2xl relative">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-yellow-400"></div>
            <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-8">{currentPage === 'login' ? 'Auth Console' : 'New Operator'}</h2>
            {authError && <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 text-red-500 text-[10px] font-black uppercase">{authError}</div>}
            <form onSubmit={currentPage === 'login' ? handleLogin : handleSignup} className="space-y-8">
              {currentPage === 'signup' && (
                <input required name="name" type="text" placeholder="OPERATOR NAME" className="w-full bg-black border border-white/10 px-5 py-4 font-bold uppercase outline-none focus:border-yellow-400" />
              )}
              <input required name="email" type="email" placeholder="OPERATOR EMAIL" className="w-full bg-black border border-white/10 px-5 py-4 font-bold uppercase outline-none focus:border-yellow-400" />
              <button disabled={isAuthenticating} className="w-full py-5 bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xl uppercase italic tracking-tight rounded-sm transition-all disabled:opacity-50">
                {isAuthenticating ? <ArrowPathIcon className="w-6 h-6 animate-spin mx-auto" /> : 'CONFIRM LINK'}
              </button>
            </form>
            <div className="mt-8 text-center">
              <button onClick={() => setCurrentPage(currentPage === 'login' ? 'signup' : 'login')} className="text-[10px] font-black text-yellow-400 uppercase tracking-widest underline decoration-2 underline-offset-4">
                {currentPage === 'login' ? 'Request Enrollment' : 'Operator Login'}
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-black border-t border-white/5 py-24 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center items-center gap-3 mb-8">
            <CloudArrowUpIcon className="w-8 h-8 text-yellow-400" />
            <span className="text-2xl font-black text-white italic uppercase tracking-tighter">SnapHost Serverless</span>
          </div>
          <p className="text-white/20 text-xs font-black uppercase tracking-[0.4em]">Optimized for Netlify by {COMPANY.name}</p>
        </div>
      </footer>

      <style>{`
        @keyframes progress { 0% { left: -100%; } 100% { left: 100%; } }
      `}</style>
    </div>
  );
}
