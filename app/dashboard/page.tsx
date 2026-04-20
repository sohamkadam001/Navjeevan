"use client";

import { useState, useEffect } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { LayoutDashboard, BookOpen, FileCode2, Layers, Settings, Bell, Search, LogOut, Clock, TrendingUp, CheckCircle, AlertCircle, Terminal, Calendar, MapPin, ChevronRight, Zap, Users, Cpu, Database, BrainCircuit, MessageSquare, MoreHorizontal, PlayCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { jwtDecode } from "jwt-decode";

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.2 } }
};
const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

interface UserJwtPayload {
    id: string;
    email: string;
    name: string;
    branch: string;
    exp: number;
    iat: number;
}

export default function StudentDashboard() {
    const [activeMenu, setActiveMenu] = useState("overview");
    const [isAuthorized, setIsAuthorized] = useState(false);
    const [userData, setUserData] = useState<UserJwtPayload | null>(null);
    const router = useRouter();
    useEffect(() => {
        const token = localStorage.getItem("navjeevan_token");
        if (!token) {
            router.replace("/login");
            return;
        }
        try {
            const decoded = jwtDecode<UserJwtPayload>(token);
            if (decoded.exp * 1000 < Date.now()) {
                localStorage.removeItem("navjeevan_token");
                router.replace("/login");
                return;
            }
            setUserData(decoded);
            setIsAuthorized(true);
        } catch (error) {
            localStorage.removeItem("navjeevan_token");
            router.replace("/login");
        }
    }, [router]);
    const handleLogout = () => {
        localStorage.removeItem("navjeevan_token");
        router.replace("/login");
    };
    if (!isAuthorized || !userData) {
        return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white text-sm font-bold tracking-widest uppercase">Verifying Session...</div>;
    }
    const stats = { cgpa: "9.24", attendance: "94%", credits: "42/160" };

    const schedule = [
        { time: "09:00 AM", subject: "Engineering Mathematics", location: "Lecture Hall-1 ", type: "Lecture" },
        { time: "11:30 AM", subject: "Engineering Mechanics", location: "Lecture Hall-2", type: "Lecture" },
        { time: "02:00 PM", subject: "C Programming", location: "Lab-2", type: "Lab" },
    ];
    const assignments = [
        { id: 1, title: "Yoga Education", course: "Yoga Education", due: "Today, 11:59 PM", status: "urgent", progress: 80 },
        { id: 2, title: "Engineering Chemistry Practical", course: "Engineering Chemistry", due: "Tomorrow", status: "pending", progress: 45 },
        { id: 3, title: "Engineering Mechanics Assignment", course: "Engineering Mechanics", due: "Oct 24", status: "completed", progress: 100 },
        { id: 4, title: "Communication Skills Assignment", course: "Communication Skills", due: "Oct 26", status: "pending", progress: 10 },
    ];
    const courses = [
        { title: "Engineering Mechanics", code: "CSE-201", instructor: "Er. Bhagyashri Thele", progress: 65, icon: Database, color: "text-blue-500", bg: "bg-blue-50" },
        { title: "C Programming", code: "CSE-204", instructor: "Prof.Mahesh Pimpalkar", progress: 10, icon: Cpu, color: "text-purple-500", bg: "bg-purple-50" },
        { title: "Communication Skills", code: "CSE-208", instructor: "Mrs. Deepali Y. Patil", progress: 85, icon: BrainCircuit, color: "text-emerald-500", bg: "bg-emerald-50" },
    ];
    const guilds = [
        { name: "Doubt Solving Session", members: 124, active: 12, topic: "Engg.Mathematics", icon: BrainCircuit },
        { name: "PYQ Solving", members: 89, active: 5, topic: "The Toughest Problems", icon: Layers },
        { name: "The Cultural Fest", members: 210, active: 34, topic: "The Fest", icon: Terminal },
    ];
    const renderOverview = () => (
        <motion.div initial="hidden" animate="visible" exit="exit" variants={staggerContainer} className="flex flex-col gap-8">

            <motion.div variants={fadeUp} className="bg-slate-900 rounded-[2rem] p-10 flex flex-col md:flex-row items-center justify-between relative overflow-hidden shadow-2xl shadow-slate-900/20">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
                <div className="relative z-10 space-y-4">
                    <div className="inline-flex items-center gap-2 bg-white/10 text-indigo-300 border border-white/10 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest backdrop-blur-sm">
                        <Zap size={14} /> Semester 2 Active
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Welcome back, {userData.name.split(' ')[0]}.</h1>
                    <p className="text-slate-400 font-medium">You have 1 urgent assignment and 3 classes scheduled for today.</p>
                </div>
                <div className="relative z-10 mt-8 md:mt-0 flex gap-4">
                    <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/30 flex items-center gap-2">
                        <PlayCircle size={18} /> Join Active Session
                    </button>
                </div>
            </motion.div>
            <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: "Current CGPA", value: stats.cgpa, trend: "+0.15 from last sem", icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
                    { label: "Attendance", value: stats.attendance, trend: "Above 75% threshold", icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50" },
                    { label: "Credits Earned", value: stats.credits, trend: "On track for graduation", icon: Layers, color: "text-amber-600", bg: "bg-amber-50" },
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${stat.bg} ${stat.color}`}>
                            <stat.icon size={24} />
                        </div>
                        <div className="text-3xl font-black text-slate-900 tracking-tight mb-1">{stat.value}</div>
                        <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">{stat.label}</div>
                        <div className="text-xs font-medium text-slate-500">{stat.trend}</div>
                    </div>
                ))}
            </motion.div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <motion.div variants={fadeUp} className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold text-slate-900 tracking-tight">Today's Schedule</h3>
                        <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700">View Calendar</button>
                    </div>
                    <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                        {schedule.map((item, i) => (
                            <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-indigo-100 text-indigo-600 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm relative z-10">
                                    <Clock size={16} />
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:border-indigo-100 transition-all">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">{item.time}</span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{item.type}</span>
                                    </div>
                                    <h4 className="text-sm font-bold text-slate-900 mb-1">{item.subject}</h4>
                                    <div className="flex items-center gap-1 text-xs text-slate-500 font-medium"><MapPin size={12} /> {item.location}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
                <motion.div variants={fadeUp} className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold text-slate-900 tracking-tight">Submission's</h3>
                        <button onClick={() => setActiveMenu("assignments")} className="text-sm font-bold text-indigo-600 hover:text-indigo-700">View All</button>
                    </div>
                    <div className="space-y-4 flex-1">
                        {assignments.slice(0, 3).map((task) => (
                            <div key={task.id} className="group flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-slate-300 transition-colors cursor-pointer">
                                <div className="flex items-start gap-4">
                                    <div className={`mt-1 flex-shrink-0 ${task.status === 'urgent' ? 'text-red-500' : task.status === 'completed' ? 'text-emerald-500' : 'text-slate-400'}`}>
                                        {task.status === 'completed' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                                    </div>
                                    <div>
                                        <h4 className={`text-sm font-bold mb-1 ${task.status === 'completed' ? 'text-slate-500 line-through' : 'text-slate-900'}`}>{task.title}</h4>
                                        <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                                            <span className="flex items-center gap-1"><BookOpen size={12} /> {task.course}</span>
                                            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                            <span className={`flex items-center gap-1 ${task.status === 'urgent' ? 'text-red-600 font-bold' : ''}`}><Calendar size={12} /> {task.due}</span>
                                        </div>
                                    </div>
                                </div>
                                <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-600 transition-colors" />
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
    const renderCourses = () => (
        <motion.div initial="hidden" animate="visible" exit="exit" variants={staggerContainer} className="flex flex-col gap-6">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">My Courses</h2>
                    <p className="text-slate-500 text-sm font-medium mt-1">Manage your active semester curriculum.</p>
                </div>
                <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors">Browse Catalog</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course, i) => (
                    <motion.div key={i} variants={fadeUp} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer group overflow-hidden relative">
                        <div className={`absolute top-0 left-0 w-full h-1.5 ${course.bg.replace('bg-', 'bg-').replace('50', '500')}`}></div>
                        <div className="flex items-start justify-between mb-6 mt-2">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${course.bg} ${course.color}`}>
                                <course.icon size={24} />
                            </div>
                            <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg">{course.code}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                        <p className="text-sm font-medium text-slate-500 mb-6">{course.instructor}</p>

                        <div className="space-y-2">
                            <div className="flex justify-between text-xs font-bold">
                                <span className="text-slate-700">Course Progress</span>
                                <span className={course.color}>{course.progress}%</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                                <div className={`h-full rounded-full ${course.bg.replace('bg-', 'bg-').replace('50', '500')}`} style={{ width: `${course.progress}%` }}></div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
    const renderAssignments = () => (
        <motion.div initial="hidden" animate="visible" exit="exit" variants={staggerContainer} className="flex flex-col gap-6">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Assignments Matrix</h2>
                    <p className="text-slate-500 text-sm font-medium mt-1">Track and submit your current deliverables.</p>
                </div>
            </div>
            <motion.div variants={fadeUp} className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-slate-100 bg-slate-50 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <div className="col-span-6 md:col-span-5 pl-4">Task Name</div>
                    <div className="col-span-3 hidden md:block">Course</div>
                    <div className="col-span-4 md:col-span-3">Status & Due Date</div>
                    <div className="col-span-2 md:col-span-1 text-right pr-4">Action</div>
                </div>
                <div className="divide-y divide-slate-100">
                    {assignments.map((task) => (
                        <div key={task.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-slate-50 transition-colors">
                            <div className="col-span-6 md:col-span-5 pl-4">
                                <div className="font-bold text-slate-900 text-sm mb-1">{task.title}</div>
                                <div className="w-full max-w-[200px] bg-slate-100 rounded-full h-1.5 mt-2">
                                    <div className={`h-full rounded-full ${task.progress === 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`} style={{ width: `${task.progress}%` }}></div>
                                </div>
                            </div>
                            <div className="col-span-3 hidden md:block">
                                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                                    <BookOpen size={12} /> {task.course}
                                </span>
                            </div>
                            <div className="col-span-4 md:col-span-3">
                                <div className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg mb-1 ${task.status === 'urgent' ? 'bg-red-50 text-red-600' :
                                    task.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                                    }`}>
                                    {task.status === 'completed' ? <CheckCircle size={12} /> : <Clock size={12} />}
                                    {task.status === 'urgent' ? 'Urgent' : task.status === 'completed' ? 'Done' : 'In Progress'}
                                </div>
                                <div className="text-xs font-medium text-slate-500">{task.due}</div>
                            </div>
                            <div className="col-span-2 md:col-span-1 flex justify-end pr-4">
                                <button className="text-slate-400 hover:text-indigo-600 transition-colors p-2 hover:bg-indigo-50 rounded-lg">
                                    <MoreHorizontal size={20} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </motion.div>
    );

    const renderGuilds = () => (
        <motion.div initial="hidden" animate="visible" exit="exit" variants={staggerContainer} className="flex flex-col gap-6">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Active Guilds</h2>
                    <p className="text-slate-500 text-sm font-medium mt-1">Collaborate with peers in specialized tech communities.</p>
                </div>
                <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-md shadow-indigo-600/20">+ Create Guild</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {guilds.map((guild, i) => (
                    <motion.div key={i} variants={fadeUp} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-slate-900 text-white mb-6 shadow-md">
                            <guild.icon size={24} />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mb-2">{guild.name}</h3>
                        <p className="text-sm font-medium text-slate-500 mb-6 flex-1">Currently discussing: <span className="text-indigo-600 font-bold">{guild.topic}</span></p>

                        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                            <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                                <span className="flex items-center gap-1.5"><Users size={14} /> {guild.members}</span>
                                <span className="flex items-center gap-1.5 text-emerald-600"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> {guild.active} online</span>
                            </div>
                            <button className="text-slate-400 hover:text-indigo-600 transition-colors bg-slate-50 hover:bg-indigo-50 p-2 rounded-xl">
                                <MessageSquare size={18} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );

    return (
        <div className="min-h-screen bg-slate-50 flex selection:bg-indigo-100 selection:text-indigo-900 font-sans">
            <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col hidden md:flex sticky top-0 h-screen border-r border-slate-800">
                <div className="h-20 flex items-center px-8 border-b border-slate-800">
                    <Link href="/" className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-600/20">
                            <Terminal size={16} className="text-white" />
                        </div>
                        <span className="font-extrabold text-lg tracking-tighter text-white leading-none">NAVJEEVAN.</span>
                    </Link>
                </div>
                <nav className="flex-1 px-4 py-8 space-y-2">
                    {[
                        { id: "overview", icon: LayoutDashboard, label: "Overview" },
                        { id: "courses", icon: BookOpen, label: "My Courses" },
                        { id: "assignments", icon: FileCode2, label: "Assignments" },
                        { id: "guilds", icon: Layers, label: "Active Guilds" },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveMenu(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeMenu === item.id ? "bg-indigo-600/10 text-indigo-400" : "hover:bg-slate-800 hover:text-white"
                                }`}
                        >
                            <item.icon size={18} /> {item.label}
                        </button>
                    ))}
                </nav>
                <div className="p-4 border-t border-slate-800">
                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-slate-800 hover:text-white transition-all">
                        <Settings size={18} /> Settings
                    </button>
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-all mt-1">
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </aside>
            <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">

                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-40">
                    <div className="relative w-96 hidden lg:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input type="text" placeholder="Search courses, assignments, or students..." className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all outline-none" />
                    </div>

                    <div className="flex items-center gap-6 ml-auto">
                        <button className="relative text-slate-400 hover:text-slate-600 transition-colors">
                            <Bell size={20} />
                            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                            <div className="text-right hidden sm:block">
                                <div className="text-sm font-bold text-slate-900">{userData.name}</div>
                                <div className="text-xs font-medium text-slate-500">{userData.branch}</div>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold border-2 border-white shadow-sm uppercase">
                                {userData.name.charAt(0)}
                            </div>
                        </div>
                    </div>
                </header>
                <div className="p-8 max-w-7xl mx-auto w-full flex flex-col gap-8">
                    <AnimatePresence mode="wait">
                        {activeMenu === "overview" && <motion.div key="overview">{renderOverview()}</motion.div>}
                        {activeMenu === "courses" && <motion.div key="courses">{renderCourses()}</motion.div>}
                        {activeMenu === "assignments" && <motion.div key="assignments">{renderAssignments()}</motion.div>}
                        {activeMenu === "guilds" && <motion.div key="guilds">{renderGuilds()}</motion.div>}
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
}