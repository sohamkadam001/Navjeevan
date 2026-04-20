"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, User, ArrowRight, ShieldCheck, Hash, BookOpen, AlertCircle, CheckCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const collegeBranches = [
    "Artificial Intelligence and Data Science",
    "Computer Science & Engineering",
    "Computer Engineering",
    "Information Technology",
    "Electronics & Telecom. Engg",
    "Electrical Engineering"
];

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [rollno, setRollno] = useState("");
    const [branch, setBranch] = useState(collegeBranches[0]);

    const [error, setError] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async () => {
        setError("");
        setSuccessMsg("");
        setIsLoading(true);

        if (isLogin) {
            if (!email || !password) {
                setError("Please enter your email and password.");
                setIsLoading(false);
                return;
            }
            try {
                const res = await fetch("/api/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email, password }),
                });
                const data = await res.json();
                if (res.ok) {
                    localStorage.setItem("navjeevan_token", data.token);
                    router.replace("/dashboard");
                } else {
                    setError(data.message || "Invalid credentials.");
                    setIsLoading(false);
                }
            } catch (err) {
                setError("Network error. Please check your connection.");
                setIsLoading(false);
            }
        } else {
            if (!name || !email || !password || !rollno || !branch) {
                setError("Please fill out all fields to initialize your profile.");
                setIsLoading(false);
                return;
            }
            try {
                const res = await fetch("/api/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name, email, password, rollno, branch }),
                });
                const data = await res.json();
                if (res.ok) {
                    setIsLoading(false);
                    setError("");
                    setSuccessMsg("Account initialized successfully! Please sign in.");
                    setIsLogin(true);
                    setPassword("");
                } else {
                    setError(data.message || "Registration failed.");
                    setIsLoading(false);
                }
            } catch (err) {
                setError("Something went wrong. Please try again.");
                setIsLoading(false);
            }
        }
    };

    return (
        <div className="min-h-screen w-full flex bg-white font-sans selection:bg-indigo-100">
            <div className="hidden lg:flex w-1/2 bg-slate-950 relative overflow-hidden flex-col justify-between p-12 text-white border-r border-slate-800">
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                    <div className="absolute w-[600px] h-[600px] bg-slate-800/30 rounded-full blur-[100px]" />
                </div>
                <Link href="/" className="relative z-10 flex items-center gap-3 cursor-pointer w-max group">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 overflow-hidden shadow-xl">
                        <img
                            src="/navjeevan.png"
                            alt="Navjeevan Logo"
                            className="w-full h-full object-cover scale-[1.4]"
                        />
                    </div>
                    <span className="font-extrabold text-2xl tracking-tighter text-white drop-shadow-md">NAVJEEVAN.</span>
                </Link>
                <div className="relative z-10 flex-1 flex flex-col items-center justify-center -mt-10">
                    <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center overflow-hidden shadow-2xl shadow-black/80 ring-1 ring-white/10 group-hover:scale-105 transition-transform duration-700">
                        <img
                            src="/navjeevan.png"
                            alt="Navjeevan College Crest"
                            className="w-full h-full object-cover scale-[1.3]"
                        />
                    </div>
                </div>
                <div className="relative z-10 max-w-md">
                    <div className="inline-flex items-center gap-2 bg-slate-800/50 border border-slate-700/50 text-slate-300 text-xs font-bold px-4 py-2 rounded-full tracking-widest uppercase mb-6 backdrop-blur-md">
                        <ShieldCheck size={16} className="text-emerald-400" /> Secure Portal
                    </div>
                    <h1 className="text-5xl font-black tracking-tight mb-5 leading-[1.1] text-white">
                        Initialize your session.
                    </h1>
                    <p className="text-slate-400 font-medium leading-relaxed text-lg">
                        Access your deployment schedules, active guilds, and development environments through the student portal.
                    </p>
                </div>

            </div>
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-slate-50 relative overflow-y-auto">
                <div className="w-full max-w-md py-12">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white border border-slate-200 rounded-[2rem] p-8 sm:p-10 shadow-2xl shadow-slate-200/50">
                        <div className="mb-8">
                            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">{isLogin ? "Welcome back." : "Create account."}</h2>
                            <p className="text-sm font-medium text-slate-500">{isLogin ? "Enter your credentials to access the dashboard." : "Register to access the Navjeevan network."}</p>
                        </div>
                        <AnimatePresence>
                            {error && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="mb-6 p-4 bg-red-50 text-red-600 text-sm font-bold rounded-xl border border-red-100 flex items-center gap-3 shadow-sm shadow-red-100">
                                    <AlertCircle size={18} className="shrink-0" /> {error}
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <AnimatePresence>
                            {successMsg && (
                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="mb-6 p-4 bg-emerald-50 text-emerald-600 text-sm font-bold rounded-xl border border-emerald-100 flex items-center gap-3 shadow-sm shadow-emerald-100">
                                    <CheckCircle size={18} className="shrink-0" /> {successMsg}
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <div className="space-y-4">
                            <AnimatePresence mode="popLayout">
                                {!isLogin && (
                                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="space-y-4 overflow-hidden">
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Full Name</label>
                                            <div className="relative">
                                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none" placeholder="First Last" />
                                            </div>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Roll Number</label>
                                            <div className="relative">
                                                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                <input type="number" value={rollno} onChange={(e) => setRollno(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none" placeholder="12345" />
                                            </div>
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Department</label>
                                            <div className="relative">
                                                <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                <select value={branch} onChange={(e) => setBranch(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none appearance-none">
                                                    {collegeBranches.map((b) => <option key={b} value={b}>{b}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none" placeholder="Email Address" />
                                </div>
                            </div>
                            <div className="space-y-1.5 pb-2">
                                <label className="text-xs font-bold text-slate-700 uppercase tracking-widest">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all outline-none" placeholder="Password" />
                                </div>
                            </div>
                            <button disabled={isLoading} type="button" onClick={handleSubmit} className="w-full bg-indigo-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:translate-y-0">
                                {isLoading ? "Processing..." : (isLogin ? "Execute Login" : "Initialize Profile")} {!isLoading && <ArrowRight size={18} />}
                            </button>
                        </div>
                        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                            <p className="text-sm font-medium text-slate-500">
                                {isLogin ? "Don't have access yet?" : "Already deployed?"}{" "}
                                <button type="button" onClick={() => { setIsLogin(!isLogin); setError(""); setSuccessMsg(""); }} className="text-indigo-600 font-bold hover:text-indigo-700 transition-colors">
                                    {isLogin ? "Request Access" : "Sign In"}
                                </button>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}