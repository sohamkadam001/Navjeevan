"use client";
import ChatAssistant from "@/components/ChatAssistant";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import {
  ArrowRight, BrainCircuit, MapPin, LogIn, Code2,
  Globe, Users, ChevronRight, GraduationCap, Calendar, Compass,
  Check, Star, Quote,Target, Zap, Shield,
  Cpu, Network, Database, Terminal, Radio, Server,
  Trophy, FileText, Code, Rocket, User, BookOpen, Award,
  Clock, Mic, TerminalSquare, Layers, Tent, ChevronsDown
} from "lucide-react";
import Link from "next/link";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const HomeSection = ({ setActiveTab }: { setActiveTab: (tab: string) => void }) => (
  <motion.div initial="hidden" animate="visible" exit={{ opacity: 0 }} className="w-full flex flex-col">
    <div className="w-full min-h-[90vh] flex items-center relative bg-white overflow-hidden border-b border-slate-100">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/30 to-transparent z-10" />
        <img
          src="/college-entrance.jpg"
          alt="Engineering Tech Lab"
          className="w-full h-full object-cover object-right md:object-center brightness-75"
        />
      </div>

      <motion.div variants={staggerContainer} className="max-w-4xl px-8 md:px-16 relative z-20 mt-20">
        <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-slate-50 text-slate-500 border border-slate-200 text-xs font-semibold px-4 py-1.5 rounded-full mb-8 tracking-widest uppercase shadow-sm">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Established 2006
        </motion.div>

        <motion.h1 variants={fadeUp} className="text-6xl md:text-[6rem] font-bold tracking-tighter text-slate-900 leading-[1.05] mb-8">
          Engineering of <br />
          <span className="text-blue-600">Excellence.</span>
        </motion.h1>

        <motion.p variants={fadeUp} className="text-xl text-slate-900 max-w-2xl leading-relaxed mb-12 font-medium">
          Navjeevan Education Society's College of Engineering is a sanctuary for visionary developers and builders. We shape the future through rigorous, industry-aligned software engineering.
        </motion.p>

        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4">
          <button onClick={() => setActiveTab("programmes")} className="w-full sm:w-auto bg-blue-600 text-white font-medium px-8 py-4 rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
            Explore Programs <ArrowRight size={18} />
          </button>
          <button
            onClick={() => setActiveTab("tour")}
            className="w-full sm:w-auto bg-white border border-slate-200 text-slate-700 font-medium px-8 py-4 rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
          >
            <Compass size={18} /> Campus Tour
          </button>
        </motion.div>
      </motion.div>
    </div>

    <div className="w-full max-w-[1400px] mx-auto py-24 px-8 md:px-12 flex flex-col gap-32">
      <motion.div variants={fadeUp} className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
        {[
          { label: "Placement Rate", value: "98%" },
          { label: "Industry Partners", value: "50+" },
          { label: "Advanced Labs", value: "12" },
          { label: "Average CTC", value: "12 LPA" },
        ].map((stat, i) => (
          <div key={i} className="flex flex-col items-center justify-center text-center p-8 rounded-3xl bg-slate-50 border border-slate-100 transition-all hover:shadow-lg hover:border-blue-100">
            <span className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter mb-3">{stat.value}</span>
            <span className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</span>
          </div>
        ))}
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 pr-0 md:pr-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
            Not just a degree.<br />
            <span className="text-blue-600">A deployment.</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            We don't do traditional exams. Our students are evaluated based on the systems they build, the code they ship, and the problems they solve. By your second year, you won't just be studying engineering—you will be working as one.
          </p>
          <ul className="space-y-5 pt-4">
            {[
              "1-Year Paid Industry Internship included in curriculum.",
              "Mentorship from Senior Google & Microsoft Engineers.",
              "Direct Pipeline to High-Paying AI Startups."
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4 text-slate-700 font-medium">
                <div className="mt-1 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                  <Check size={14} strokeWidth={3} />
                </div>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full h-[500px] bg-slate-100 rounded-[2rem] border border-slate-200 overflow-hidden relative shadow-2xl shadow-slate-200/50">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
            alt="Students collaborating"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-600/5 mix-blend-multiply" />
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="flex flex-col items-center text-center space-y-16 py-20 border-y border-slate-100/50">
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em]">Career Outcomes</h3>
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">Where our alumni build.</h2>
          <p className="text-slate-500 font-medium max-w-xl mx-auto">
            Navjeevan engineers are currently shaping the future at the world's leading technology organizations.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 md:gap-16 items-center justify-items-center w-full opacity-100 ">
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-7 w-auto object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg" alt="Microsoft" className="h-7 w-auto object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg" alt="AWS" className="h-8 w-auto object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" alt="Meta" className="h-6 w-auto object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-8 w-auto object-contain" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Vercel_logo_black.svg" alt="Vercel" className="h-6 w-auto object-contain" />
        </div>

        <div className="pt-8 flex items-center gap-4 text-slate-400 text-xs font-bold uppercase tracking-widest">
          <div className="h-px w-8 bg-slate-200" />
          Direct Placement Pipeline
          <div className="h-px w-8 bg-slate-200" />
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight">The Builders' Verdict</h2>
            <p className="text-lg text-slate-500 leading-relaxed">Hear from the students who chose to build real systems instead of just memorizing textbooks.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Rahul S.", role: "SDE-1 @ Stripe", text: "The MERN stack rigorous training in the 2nd year completely changed my trajectory. I bypassed standard placements and landed an off-campus remote role.", img: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=150&h=150&fit=crop" },
            { name: "Priya M.", role: "Web3 Developer", text: "While other colleges were teaching ancient C++ turbo compilers, Navjeevan had us writing Solidity smart contracts. The curriculum is actually living in the present.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop" },
            { name: "Amit K.", role: "AI Researcher", text: "The applied AI labs here gave me the compute power and mentorship to train my own LLMs. It feels less like a college and more like an incubator.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" }
          ].map((review, i) => (
            <div key={i} className="bg-white border border-slate-200 p-8 rounded-3xl hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 flex flex-col justify-between">
              <div>
                <Quote className="text-blue-200 mb-6" size={32} />
                <p className="text-slate-700 leading-relaxed font-medium mb-8">"{review.text}"</p>
              </div>
              <div className="flex items-center gap-4">
                <img src={review.img} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <div className="font-bold text-slate-900">{review.name}</div>
                  <div className="text-sm text-blue-600 font-semibold">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>

    <div className="w-full bg-slate-900 py-24 px-8 md:px-16 mt-12 border-t border-slate-800">
      <div className="max-w-4xl mx-auto text-center space-y-10">
        <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tighter">Ready to start compiling?</h2>
        <p className="text-xl text-slate-400 font-medium max-w-2xl mx-auto">
          Stop studying technology and start building it. Applications for the 2026 batch are now strictly limited.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button className="w-full sm:w-auto bg-blue-600 text-white font-medium px-10 py-5 rounded-2xl hover:bg-blue-500 transition-all flex items-center justify-center gap-2 text-lg shadow-lg shadow-blue-900/50">
            Apply for 2026 <ArrowRight size={20} />
          </button>
          <button className="w-full sm:w-auto bg-slate-800 text-white font-medium px-10 py-5 rounded-2xl hover:bg-slate-700 transition-all flex items-center justify-center gap-2 text-lg border border-slate-700">
            View Fee Structure
          </button>
        </div>
      </div>
    </div>
  </motion.div>
);

const AboutSection = () => (
  <motion.div initial="hidden" animate="visible" exit={{ opacity: 0 }} variants={staggerContainer} className="w-full flex flex-col">
    <div className="w-full max-w-[1400px] mx-auto pt-32 px-8 md:px-12 flex flex-col gap-24">
      <motion.div variants={fadeUp} className="max-w-4xl">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 border border-blue-100 text-xs font-bold px-4 py-1.5 rounded-full mb-8 tracking-widest uppercase">
          Our Story
        </div>
        <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[1.05] mb-8">
          Rewriting the rules of <br className="hidden md:block" /> technical education.
        </h2>
        <p className="text-xl text-slate-500 leading-relaxed font-medium max-w-2xl">
          Navjeevan Education Society was founded with a singular, rebellious vision: to tear down outdated academic models and build an institution that mirrors the relentless pace of the modern tech industry.
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 relative h-[500px] lg:h-[650px] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100">
          <img
            src="/about-section.jpg"
            alt="Modern College Campus Architecture"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex items-end p-10">
            <div className="text-white">
              <div className="flex items-center gap-2 text-sm font-bold tracking-widest uppercase mb-3 text-blue-400">
                <MapPin size={16} /> Ganesh Nagar Campus
              </div>
              <h3 className="text-3xl font-bold tracking-tight">A State-of-the-Art Facility</h3>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2 space-y-8 lg:pl-10">
          <h3 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
            A Historic Milestone:<br />
            <span className="text-blue-600">Bhandup's First Engineering College.</span>
          </h3>
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
            <p>
              For decades, the brilliant minds of this region had to endure grueling commutes across Mumbai to access premium technical education. The Navjeevan Education Society has finally bridged that gap.
            </p>
            <p>
              We are incredibly proud to establish the very first College of Engineering right here in Bhandup. This isn't just a building; it is a meticulously designed innovation hub built to empower local talent and transform the surrounding community into a thriving technological ecosystem.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-slate-200">
            <div>
              <div className="text-4xl font-black text-slate-900 mb-2">10+</div>
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Acres of Campus</div>
            </div>
            <div>
              <div className="text-4xl font-black text-slate-900 mb-2">24/7</div>
              <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">Lab Access</div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="pt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
              <Target size={26} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Zero Legacy Code</h3>
            <p className="text-slate-600 leading-relaxed">
              We have aggressively eliminated outdated languages from our syllabus. You learn exactly what tier-1 tech companies deploy today, focusing on modern stacks and scalable architectures.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-10 rounded-3xl shadow-xl shadow-slate-900/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-bl-[100px] -mr-8 -mt-8 transition-transform group-hover:scale-110 duration-500"></div>
            <div className="w-14 h-14 bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-2xl flex items-center justify-center mb-8 relative z-10">
              <Zap size={26} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 tracking-tight relative z-10">Startup Incubator</h3>
            <p className="text-slate-400 leading-relaxed relative z-10">
              Don't just do "projects". Build real products. Our on-campus incubator provides seed funding, cloud computing credits, and legal support for student startups.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-100 p-10 rounded-3xl hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500">
            <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
              <Shield size={26} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Guaranteed Outcomes</h3>
            <p className="text-slate-600 leading-relaxed">
              Because our curriculum is mapped directly to modern industry requirements, our students enter the workforce not as freshers, but as highly capable junior engineers.
            </p>
          </div>
        </div>
      </motion.div>
    </div>

    <motion.div variants={fadeUp} className="w-full bg-blue-600 mt-32 py-32 px-8">
      <div className="max-w-[1400px] mx-auto text-center">
        <Quote size={48} className="text-blue-400 mx-auto mb-10 opacity-50" />
        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-[1.1] max-w-5xl mx-auto">
          "We do not teach syntax. We engineer architects capable of building the next iteration of the internet."
        </h2>
        <p className="text-blue-200 font-bold tracking-widest uppercase mt-12 text-sm">
          — The Navjeevan Mandate
        </p>
      </div>
    </motion.div>

    <div className="w-full max-w-[1400px] mx-auto py-32 px-8 md:px-12">
      <motion.div variants={fadeUp} className="mb-16">
        <h2 className="text-4xl font-bold text-slate-900 tracking-tight mb-4">The Engineering Ecosystem</h2>
        <p className="text-lg text-slate-500 max-w-2xl">Our labs aren't just rows of computers. They are enterprise-grade environments designed to simulate high-traffic, real-world deployment scenarios.</p>
      </motion.div>

      <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 rounded-[2rem] overflow-hidden border border-slate-200">

        <div className="bg-white p-12 hover:bg-slate-50 transition-colors">
          <Network size={32} className="text-blue-600 mb-6" />
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Distributed Systems Lab</h3>
          <p className="text-slate-600 leading-relaxed">
            Engineered for high-concurrency testing. Students have the infrastructure to deploy real-time WebSocket architectures and implement robust Redis-based distributed locking mechanisms to handle enterprise-scale traffic natively.
          </p>
        </div>

        <div className="bg-white p-12 hover:bg-slate-50 transition-colors">
          <Terminal size={32} className="text-blue-600 mb-6" />
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Modern Full-Stack Sandbox</h3>
          <p className="text-slate-600 leading-relaxed">
            Specialized environments for mastering the React, Express, and Node.js ecosystems. We focus heavily on Next.js and TypeScript integration, ensuring pixel-perfect frontend delivery backed by highly optimized backend routing.
          </p>
        </div>

        <div className="bg-white p-12 hover:bg-slate-50 transition-colors">
          <Cpu size={32} className="text-blue-600 mb-6" />
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Applied AI & Compute Center</h3>
          <p className="text-slate-600 leading-relaxed">
            Stop relying solely on APIs. Our compute clusters allow students to train their own localized models, dive deep into Machine Learning algorithms, and integrate intelligent LLM layers directly into their software projects.
          </p>
        </div>

        <div className="bg-white p-12 hover:bg-slate-50 transition-colors">
          <Database size={32} className="text-blue-600 mb-6" />
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Web3 & Decentralization Grid</h3>
          <p className="text-slate-600 leading-relaxed">
            A dedicated on-campus node sandbox for drafting, testing, and deploying decentralized applications. Students master Solidity and blockchain architecture to prepare for the fast-growing decentralized web market.
          </p>
        </div>
      </motion.div>
    </div>
  </motion.div>
);

const ProgrammesSection = () => {
  const departments = [
    {
      icon: BrainCircuit,
      title: "Artificial Intelligence & Data Science",
      choiceCode: "0372399510",
      img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
      desc: "Master neural networks, deep learning, and big data analytics to build intelligent, autonomous systems and predictive models."
    },
    {
      icon: Code2,
      title: "Computer Science & Engineering",
      choiceCode: "0372324210",
      img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      desc: "Core software development, complex algorithms, and scalable system architecture. The foundation of modern internet infrastructure."
    },
    {
      icon: Cpu,
      title: "Computer Engineering",
      choiceCode: "0372324510",
      img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      desc: "Bridge the gap between hardware and software. Design robust microprocessors, embedded systems, and advanced computer architectures."
    },
    {
      icon: Server,
      title: "Information Technology",
      choiceCode: "0372324610",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
      desc: "Enterprise network management, cloud computing deployments, cybersecurity, and secure distributed database administration."
    },
    {
      icon: Radio,
      title: "Electronics & Telecom. Engg",
      choiceCode: "0372337210",
      img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80",
      desc: "Architect the next generation of communication. Dive into 5G/6G networks, IoT signal processing, and advanced telecommunication protocols."
    },
    {
      icon: Zap,
      title: "Electrical Engineering",
      choiceCode: "0372329310",
      img: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
      desc: "Powering the future. Focus on renewable energy grids, power electronics, automated control systems, and large-scale electrical networks."
    }
  ];

  return (
    <motion.div initial="hidden" animate="visible" exit={{ opacity: 0 }} variants={staggerContainer} className="w-full max-w-[1400px] mx-auto py-32 px-8 md:px-12">
      <motion.div variants={fadeUp} className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">Academic Departments</h2>
          <p className="text-lg text-slate-500 max-w-2xl">Industry-aligned degree programs engineered for the modern technological landscape.</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-xl font-bold text-sm">
          <Users size={16} /> Standard Intake: 60 Seats / Dept
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {departments.map((dept, i) => (
          <motion.div key={i} variants={fadeUp} className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1 group flex flex-col h-full cursor-pointer">
            <div className="h-48 w-full relative overflow-hidden">
              <img src={dept.img} alt={dept.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-sm">
                  <dept.icon size={20} />
                </div>
                <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white font-mono text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
                  CODE: {dept.choiceCode}
                </div>
              </div>
            </div>

            <div className="p-8 flex-1 flex flex-col relative z-10 bg-white">
              <h3 className="text-2xl font-bold text-slate-900 mb-3 leading-tight tracking-tight">{dept.title}</h3>
              <p className="text-slate-500 mb-8 leading-relaxed text-sm">{dept.desc}</p>

              <div className="flex items-center justify-between mt-auto pt-6 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Intake: <span className="text-slate-700">60 Seats</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-blue-600 font-bold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  Syllabus <ChevronRight size={16} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const AdmissionsSection = () => {
  const steps = [
    {
      title: "The Benchmark: MHT-CET",
      desc: "Excellence is our baseline. Securing a seat requires a minimum 95th percentile in the MHT-CET examination. We strictly onboard the most dedicated and capable analytical minds.",
      icon: Trophy,
      tag: "> 95 %ile",
      active: true
    },
    {
      title: "Digital Portfolio Submission",
      desc: "Standardized scores aren't everything. Submit your GitHub profile, open-source contributions, or technical write-ups. We want to see what you've actually built, not just what you've memorized.",
      icon: FileText,
      tag: "Code > Talk",
      active: false
    },
    {
      title: "The Interview",
      desc: "Shortlisted candidates undergo a 30-minute technical screening with our senior faculty and alumni. Expect questions on system logic, core problem-solving, and your intrinsic passion for engineering.",
      icon: Code,
      tag: "Logic Test",
      active: false
    },
    {
      title: "Deployment & Onboarding",
      desc: "Welcome to the ecosystem. Receive your institutional credentials, lab access keys, and immediately begin your Year 1 intensive bootcamp. The build phase starts on Day One.",
      icon: Rocket,
      tag: "Day 01",
      active: false
    }
  ];

  return (
    <motion.div initial="hidden" animate="visible" exit={{ opacity: 0 }} variants={staggerContainer} className="w-full max-w-[1400px] mx-auto py-32 px-8 md:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
        <div className="lg:col-span-5 relative">
          <motion.div variants={fadeUp} className="sticky top-32 space-y-8">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 border border-blue-100 text-xs font-bold px-4 py-1.5 rounded-full tracking-widest uppercase">
              Intake 2026
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.1]">
              The Selection Pipeline.
            </h2>
            <p className="text-lg text-slate-500 leading-relaxed font-medium">
              We process over 15,000 applications annually for just 360 highly coveted seats. Experience a frictionless, fully digital, and rigorously merit-based enrollment architecture.
            </p>
            <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
              <div className="flex items-center gap-4 text-slate-700 font-bold text-sm uppercase tracking-widest border-b border-slate-200 pb-4">
                <Calendar size={18} className="text-blue-600" /> Key Deadlines
              </div>
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-slate-500">Early Action:</span>
                <span className="text-slate-900">June 15, 2026</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-slate-500">Standard Round:</span>
                <span className="text-slate-900">August 05, 2026</span>
              </div>
            </div>
            <button className="w-full bg-blue-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
              Initiate Application <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>

        <div className="lg:col-span-7">
          <motion.div variants={fadeUp} className="relative">
            <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-slate-100"></div>
            <div className="space-y-12">
              {steps.map((step, i) => (
                <div key={i} className="relative pl-24 group">
                  <div className={`absolute left-0 top-0 w-16 h-16 rounded-2xl border-4 border-white flex items-center justify-center shadow-sm transition-all duration-500 ${step.active
                    ? "bg-blue-600 text-white scale-110 shadow-blue-600/30"
                    : "bg-slate-50 text-slate-400 group-hover:bg-slate-200 group-hover:scale-110"
                    }`}>
                    <step.icon size={24} />
                  </div>

                  <div className="bg-white border border-slate-100 p-8 rounded-3xl hover:shadow-xl hover:shadow-slate-200/50 hover:border-slate-200 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                      <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{step.title}</h3>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ${step.active ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-600"
                        }`}>
                        {step.tag}
                      </span>
                    </div>
                    <p className="text-slate-500 leading-relaxed text-sm md:text-base">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
const FacultySection = () => {
  const [activeGroup, setActiveGroup] = useState("A");
  const groupA = [
    { subject: "Engineering Mathematics-I", faculty: "Dr. D. F. Shastrakar / Mr. Prasad Parab" },
    { subject: "Engg. Chemistry / Chemistry Lab", faculty: "Dr. Ajay Bhoir / Smt. Rajeshree Chauhan" },
    { subject: "Engg. Mechanics / Mechanics Lab", faculty: "Er. Bhagyashri Thele" },
    { subject: "Comm. Skills / Comm. Skills Lab", faculty: "Mrs. Deepali Y. Patil" },
    { subject: "Programming for Problem Solving", faculty: "Mr. Mahesh Pimpalkar" },
    { subject: "Workshop Practices", faculty: "Mr. P. J. Bhoite" },
    { subject: "Co-curricular Courses (CC)", faculty: "Dr. M.S. Kimmatkar" },
  ];
  const groupB = [
    { subject: "Engineering Mathematics-I", faculty: "Dr. D. F. Shastrakar / Mr. Prasad Parab" },
    { subject: "Engg. Physics / Physics Lab", faculty: "Mr. Pratap Singh" },
    { subject: "Energy & Environmental Engg.", faculty: "Dr. Ajay Bhoir / Smt. Rajeshree Chauhan" },
    { subject: "Engg. Graphics / Graphics Lab", faculty: "Mr. S. M. Kamdi" },
    { subject: "Basic Civil & Mech. Engg.", faculty: "Er. Bhagyashri Thele" },
    { subject: "Basic Electrical & Electronics", faculty: "Dr. M.S. Kimmatkar / Mr. Amol Satam" },
    { subject: "Indian Knowledge System (IKS)", faculty: "Mrs. Deepali Y. Patil" },
  ];

  const currentFaculty = activeGroup === "A" ? groupA : groupB;

  return (
    <motion.div initial="hidden" animate="visible" exit={{ opacity: 0 }} variants={staggerContainer} className="w-full max-w-[1400px] mx-auto py-32 px-8 md:px-12 flex flex-col gap-24">
      <motion.div variants={fadeUp} className="w-full bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-slate-800 relative">
        <div className="w-full lg:w-2/5 relative min-h-[400px] lg:min-h-full bg-slate-800">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1000&auto=format&fit=crop"
            alt="Er. Bhagyashri Thele"
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-90 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-blue-600/20 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent lg:bg-gradient-to-r" />
        </div>
        <div className="w-full lg:w-3/5 p-10 lg:p-16 flex flex-col justify-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-slate-800/80 text-blue-400 border border-slate-700/50 text-xs font-bold px-4 py-1.5 rounded-full mb-8 tracking-widest uppercase w-max backdrop-blur-md">
            <Quote size={14} /> From the Principal's Desk
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter mb-8 leading-[1.1]">
            "We do not just cover the syllabus. We engineer the architects of tomorrow."
          </h2>
          <div className="space-y-6 text-slate-400 leading-relaxed font-medium text-lg mb-12">
            <p>
              At Navjeevan Education Society, we recognize that technology is evolving faster than traditional academics can keep up. My mission for this institution is simple: to completely bridge the gap between textbook theory and real-world deployment.
            </p>
            <p>
              We have cultivated an environment of rigorous discipline, relentless innovation, and hands-on building. When you join us, you aren't just a student—you are a junior engineer preparing to deploy systems that will shape the modern internet.
            </p>
          </div>
          <div className="border-t border-slate-800 pt-8">
            <div className="text-2xl font-bold text-white mb-1 tracking-tight">Er. Bhagyashri Thele</div>
            <div className="text-sm font-bold text-blue-500 uppercase tracking-widest">Principal & First Year Incharge</div>
          </div>
        </div>
      </motion.div>

      <div className="space-y-12">
        <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-blue-600 font-bold mb-4 tracking-widest uppercase text-sm">
            <Star size={16} /> Foundation Program
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">First Year Faculty & Subjects</h2>
          <p className="text-lg text-slate-500 leading-relaxed font-medium">Learn directly from distinguished academics and industry veterans driving the foundational curriculum.</p>
        </motion.div>

        <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto border-b border-slate-200 pb-16">
          <div className="flex items-center gap-6 p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:shadow-lg hover:border-blue-200 transition-all">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-600/30 shrink-0">
              <Award size={28} />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-1">First Year Coordinator</div>
              <div className="text-xl font-bold text-slate-900">Dr. D. F. Shastrakar</div>
            </div>
          </div>
          <div className="flex items-center gap-6 p-6 rounded-3xl bg-slate-50 border border-slate-200 hover:shadow-lg hover:border-slate-300 transition-all">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center text-white shadow-lg shadow-slate-800/30 shrink-0">
              <User size={28} />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">First Year Incharge</div>
              <div className="text-xl font-bold text-slate-900">Er. Bhagyashri Thele</div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div variants={fadeUp} className="flex flex-col items-center gap-8 -mt-8">
        <div className="bg-slate-100 p-1.5 rounded-full inline-flex border border-slate-200 shadow-inner w-full sm:w-auto overflow-x-auto hide-scrollbar">
          <button
            onClick={() => setActiveGroup("A")}
            className={`px-8 py-3 rounded-full text-sm font-bold transition-all whitespace-nowrap ${activeGroup === "A" ? "bg-white text-blue-600 shadow-md border border-slate-200/50" : "text-slate-500 hover:text-slate-900"}`}
          >
            Group A (Batches A1 - A2)
          </button>
          <button
            onClick={() => setActiveGroup("B")}
            className={`px-8 py-3 rounded-full text-sm font-bold transition-all whitespace-nowrap ${activeGroup === "B" ? "bg-white text-blue-600 shadow-md border border-slate-200/50" : "text-slate-500 hover:text-slate-900"}`}
          >
            Group B (Batches B1 - B2)
          </button>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          <AnimatePresence mode="popLayout">
            {currentFaculty.map((item, idx) => (
              <motion.div
                key={`${activeGroup}-${idx}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="bg-white border border-slate-200 p-6 rounded-3xl hover:border-blue-300 hover:shadow-xl hover:shadow-slate-200/50 transition-all flex flex-col justify-between min-h-[160px]"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">
                    <BookOpen size={14} className="text-blue-500" /> Subject
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 leading-tight mb-4">{item.subject}</h3>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <div className="text-sm font-semibold text-slate-600">{item.faculty}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>

    </motion.div>
  );
};
const EventsSection = () => {
  const upcomingEvents = [
    { title: "Y-Combinator Alumni Panel", date: "Oct 12, 2026", time: "18:00 IST", type: "Guest Lecture", img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80", icon: Mic },
    { title: "AWS Cloud Architecture", date: "Oct 18, 2026", time: "10:00 IST", type: "Hands-on Workshop", img: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80", icon: Server },
    { title: "Open Source Hack Night", date: "Nov 02, 2026", time: "09:00 IST", type: "Community Build", img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80", icon: Code2 }
  ];
  return (
    <motion.div initial="hidden" animate="visible" exit={{ opacity: 0 }} variants={staggerContainer} className="w-full max-w-[1400px] mx-auto py-32 px-8 md:px-12 flex flex-col gap-16">
      <motion.div variants={fadeUp} className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-6">The Build Schedule.</h2>
        <p className="text-lg text-slate-500 leading-relaxed font-medium">Hackathons, architecture workshops, and exclusive panels with industry leaders. See what's happening on campus.</p>
      </motion.div>

      <motion.div variants={fadeUp} className="w-full bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-slate-800 relative group cursor-pointer">
        <div className="w-full lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-blue-600/20 text-blue-400 border border-blue-500/30 text-xs font-bold px-4 py-1.5 rounded-full mb-8 tracking-widest uppercase w-max">
            <Tent size={14} /> Flagship Hackathon
          </div>
          <h3 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4 leading-[1.1]">
            DEPLOY 2026
          </h3>
          <p className="text-slate-400 leading-relaxed font-medium text-lg mb-8">
            Our annual 48-hour continuous deployment hackathon. Build a minimum viable product, pitch to real VC investors, and compete for a ₹5,000,000 seed grant.
          </p>
          <div className="flex flex-wrap items-center gap-6 border-t border-slate-800 pt-8">
            <div className="flex items-center gap-2 text-slate-300 font-medium">
              <Calendar size={18} className="text-blue-500" /> Dec 10 - 12, 2026
            </div>
            <div className="flex items-center gap-2 text-slate-300 font-medium">
              <MapPin size={18} className="text-blue-500" /> Main Innovation Hub
            </div>
          </div>
        </div>
        <div className="w-full lg:w-1/2 relative min-h-[300px] lg:min-h-full bg-slate-800 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop"
            alt="Hackathon"
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent lg:bg-gradient-to-r" />
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="pt-8 border-t border-slate-100">
        <h3 className="text-2xl font-bold text-slate-900 tracking-tight mb-8">Upcoming Sessions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {upcomingEvents.map((event, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-[2rem] overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex flex-col h-full">
              <div className="h-48 w-full relative overflow-hidden">
                <img src={event.img} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-slate-900 text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-widest shadow-sm">
                  {event.type}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h4 className="text-xl font-bold text-slate-900 mb-6 leading-tight">{event.title}</h4>
                <div className="mt-auto space-y-3 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-500">
                    <Calendar size={16} className="text-blue-600" /> {event.date}
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-slate-500">
                    <Clock size={16} className="text-blue-600" /> {event.time}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

    </motion.div>
  );
};

const ClubsSection = () => {
  const clubs = [
    { title: "Turing Society", focus: "Algorithmic Research & CP", icon: TerminalSquare, img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80", desc: "The competitive programming elite. We train for ACM-ICPC, master advanced data structures, and dissect complex mathematical algorithms." },
    { title: "0xBuilders", focus: "Web3 & Decentralization", icon: Layers, img: "https://images.unsplash.com/photo-1639762681485-074b7f4e0027?auto=format&fit=crop&w=800&q=80", desc: "Dedicated to the decentralized frontier. We write Solidity, audit smart contracts, and build DApps on Ethereum and Solana testnets." },
    { title: "Neural Syndicate", focus: "Applied Machine Learning", icon: BrainCircuit, img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80", desc: "A research-focused collective training localized LLMs, exploring neural architectures, and participating in global Kaggle competitions." },
    { title: "Cloud Native Guild", focus: "DevOps & Infrastructure", icon: Network, img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80", desc: "Masters of the pipeline. We specialize in Docker, Kubernetes orchestration, CI/CD automation, and scalable AWS architectures." }
  ];
  return (
    <motion.div initial="hidden" animate="visible" exit={{ opacity: 0 }} variants={staggerContainer} className="w-full max-w-[1400px] mx-auto py-32 px-8 md:px-12 flex flex-col gap-16">
      <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">Student Guilds</h2>
          <p className="text-lg text-slate-500">Self-governed technical communities. Join a guild to find your tribe, build specialized skills, and ship open-source projects.</p>
        </div>
        <div className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md">
          <Users size={16} /> 12 Active Guilds
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {clubs.map((club, i) => (
          <motion.div key={i} variants={fadeUp} className="relative rounded-[2.5rem] overflow-hidden group flex flex-col h-full cursor-pointer min-h-[350px] border border-slate-800 shadow-2xl">
            <div className="absolute inset-0 bg-slate-900 z-0">
              <img src={club.img} alt={club.title} className="w-full h-full object-cover opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-700 mix-blend-luminosity" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
            </div>
            <div className="relative z-10 p-10 flex flex-col h-full">
              <div className="flex items-start justify-between mb-8">
                <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-sm">
                  <club.icon size={28} />
                </div>
                <div className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm uppercase tracking-widest">
                  {club.focus}
                </div>
              </div>
              <div className="flex-1 mt-12">
                <h3 className="text-3xl font-black text-white mb-4 tracking-tight group-hover:text-blue-400 transition-colors">{club.title}</h3>
                <p className="text-slate-300 leading-relaxed text-base max-w-md">{club.desc}</p>
              </div>
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((num) => (
                    <div key={num} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-300 flex items-center justify-center text-[10px] font-bold text-slate-700 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${num + i * 4}`} alt="Avatar" className="w-full h-full object-cover" />
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] font-bold text-white">
                    +40
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm text-blue-400 font-bold opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  Join Guild <ChevronRight size={16} />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
const CampusTourSection = () => {
  const tourStops = [
    {
      id: "01",
      titlePre: "The",
      titleHighlight: "Grand Entrance",
      desc: "A sophisticated gateway featuring structural glass and soaring columns. The official entry point to Navjeevan's ecosystem.",
      images: ["/college-entrance.jpg"],
      annotation: "Follow me!",
      align: "left"
    },
    {
      id: "02",
      titlePre: "The",
      titleHighlight: "Canteen",
      desc: "High-end culinary space with sustainable sourcing and ergonomic workstations. Designed for networking and rapid refueling.",
      images: ["/canteen.jpeg"],
      annotation: "Network here",
      align: "right"
    },
    {
      id: "03",
      titlePre: "The",
      titleHighlight: "Innovation Lab",
      desc: "State-of-the-art tech meets glassmorphic workstations. Hub for rapid prototyping and hardware-software integration.",
      images: [
        "/lab.webp",
      ],
      annotation: "Innovate!",
      align: "left"
    },
    {
      id: "04",
      titlePre: "The",
      titleHighlight: "Ultimate Classrooms",
      desc: "Minimalist architecture with floor-to-ceiling bookshelves and soft focus lighting. A sanctuary for deep work and research.",
      images: ["/classroom.jpg"],
      annotation: "",
      align: "right"
    }
  ];
  return (
    <motion.div initial="hidden" animate="visible" exit={{ opacity: 0 }} variants={staggerContainer} className="w-full min-h-screen bg-slate-50 flex flex-col pt-40 pb-32 overflow-hidden">
      <motion.div variants={fadeUp} className="text-center max-w-5xl mx-auto px-8 mb-32 relative z-10">
        <h2 className="text-[4rem] md:text-[6.5rem] font-extrabold text-[#1a1a1a] tracking-[-0.04em] leading-[1.05] mb-10">
          The <span className="relative inline-block whitespace-nowrap mx-1">
            <svg
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[125%] h-[150%] text-indigo-300 pointer-events-none z-0"
              viewBox="0 0 200 100"
              preserveAspectRatio="none"
            >
              <ellipse cx="100" cy="50" rx="95" ry="40" fill="none" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />
            </svg>
            <span className="relative z-10 font-serif italic tracking-tight pr-1">Blueprint</span>

          </span> of<br />Your Future.
        </h2>
        <p className="text-xl md:text-2xl text-slate-500 leading-relaxed font-medium max-w-3xl mx-auto mb-16">
          A hand-curated journey through Navjeevan's architectural landmarks and academic hubs.
        </p>
        <div className="flex flex-col items-center text-indigo-600 gap-2">
          <span className="text-2xl" style={{ fontFamily: "'Caveat', 'Comic Sans MS', cursive" }}>
            Start exploring
          </span>
          <ChevronsDown className="animate-bounce mt-1" size={24} />
        </div>
      </motion.div>
      <div className="w-full max-w-[1200px] mx-auto px-8 md:px-12 relative">
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2 z-0"></div>
        <div className="space-y-24 md:space-y-40">
          {tourStops.map((stop, index) => (
            <motion.div key={stop.id} variants={fadeUp} className={`relative flex flex-col md:flex-row items-center w-full ${stop.align === "right" ? "md:justify-end" : "md:justify-start"}`}>
              <div className="absolute left-8 md:left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 bg-white border-2 border-indigo-600 rotate-45 z-10 hidden md:block"></div>
              {index < tourStops.length - 1 && (
                <div className={`absolute top-1/2 -translate-y-2 z-0 hidden md:block ${stop.align === "left" ? "left-1/2" : "right-1/2"
                  }`}>
                  {stop.align === "left" ? (
                    <div className="relative">
                      <svg className="w-[150px] h-[600px] text-indigo-300" viewBox="0 0 150 600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M 0 0 C 150 200, 150 400, 0 600" strokeDasharray="6 6" />
                        <path d="M 15 585 L 0 600 L 5 575" strokeDasharray="none" />
                      </svg>
                      {stop.annotation && (
                        <span className="absolute top-[200px] left-[100px] text-indigo-400 italic font-serif text-2xl rotate-12 whitespace-nowrap">
                          {stop.annotation}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="relative -translate-x-full">
                      <svg className="w-[150px] h-[600px] text-indigo-300" viewBox="0 0 150 600" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M 150 0 C 0 200, 0 400, 150 600" strokeDasharray="6 6" />
                        <path d="M 135 585 L 150 600 L 145 575" strokeDasharray="none" />
                      </svg>
                      {stop.annotation && (
                        <span className="absolute top-[200px] right-[100px] text-indigo-400 italic font-serif text-2xl -rotate-12 whitespace-nowrap">
                          {stop.annotation}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              )}
              <div className={`w-full md:w-[45%] pl-16 md:pl-0 relative z-20`}>
                <div className="bg-white p-8 md:p-12 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col h-full rounded-sm">

                  <div className="bg-indigo-500 text-white text-[10px] font-bold px-3 py-1.5 uppercase tracking-widest w-max mb-6">
                    Stop {stop.id}
                  </div>

                  <h3 className="text-3xl font-bold text-slate-900 tracking-tight mb-4">
                    {stop.titlePre} <span className="border-b-2 border-indigo-200 pb-1">{stop.titleHighlight}</span>
                  </h3>

                  <p className="text-slate-500 leading-relaxed font-medium mb-10 text-sm md:text-base">
                    {stop.desc}
                  </p>

                  <div className={`grid gap-4 ${stop.images.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                    {stop.images.map((img, i) => (
                      <div key={i} className="rounded-xl overflow-hidden shadow-inner border border-slate-100 bg-slate-100 aspect-[4/3]">
                        <img src={img} alt={stop.titleHighlight} className="w-full h-full object-cover transition-all duration-700" />
                      </div>
                    ))}
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.div>
  );
};
export default function LandingSPA() {
  const [activeTab, setActiveTab] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== "undefined") {
        setIsScrolled(window.scrollY > 50);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const tabs = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "programmes", label: "Programmes" },
    { id: "admissions", label: "Admissions" },
    { id: "faculty", label: "Faculty" },
    { id: "events", label: "Events" },
    { id: "clubs", label: "Clubs" },
  ];

  return (
    <main className="relative min-h-screen bg-white flex flex-col items-center selection:bg-blue-100 selection:text-blue-900">
      <nav
        className={`fixed left-1/2 -translate-x-1/2 z-50 flex items-center justify-between w-full bg-white/90 backdrop-blur-3xl [transition:max-width_0.6s_ease,top_0.4s_ease,padding_0.5s_ease,border-radius_0.4s_ease,box-shadow_0.4s_ease] ${isScrolled
          ? "top-4 px-6 py-2 shadow-lg shadow-slate-200/50 rounded-2xl max-w-[1250px] border border-slate-200/60"
          : "top-0 px-4 md:px-16 lg:px-32 py-5 max-w-full rounded-none border-b border-slate-200 shadow-none"
          }`}
      >
        <div
          onClick={() => setActiveTab("home")}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-14 h-14 shrink-0 rounded-full overflow-hidden flex items-center justify-center drop-shadow-md">
            <img
              src="/navjeevan.png"
              alt="Navjeevan Logo"
              className="w-full h-full object-cover scale-[1.4]"
            />
          </div>
          <div className="flex flex-col justify-center hidden sm:flex">
            <span className="font-extrabold text-[1.35rem] tracking-tighter text-slate-900 leading-none mb-0.5 whitespace-nowrap">
              NAVJEEVAN.
            </span>
            <span className={`font-bold text-slate-500 uppercase tracking-widest leading-none whitespace-nowrap transition-all duration-300 ${isScrolled ? "text-[0.55rem]" : "text-[0.6rem]"
              }`}>
              Education Society's College of Engineering
            </span>
          </div>
        </div>
        <div className="hidden lg:flex flex-1 items-center justify-center gap-5 xl:gap-8 px-4">
          {tabs.map((tab) => (
            <div key={tab.id} className="relative flex items-center shrink-0">
              <button
                onClick={() => {
                  window.scrollTo(0, 0);
                  setActiveTab(tab.id);
                }}
                className={`text-sm font-bold cursor-pointer transition-colors pb-1 ${activeTab === tab.id
                  ? "text-black border-b-2 border-black"
                  : "text-neutral-600 hover:text-black"
                  }`}
              >
                {tab.label}
              </button>
            </div>
          ))}
        </div>
        <div className="flex justify-end shrink-0">
          <Link href="/dashboard">
            <button className="flex items-center gap-2 bg-blue-600 text-white text-sm px-6 py-2.5 rounded-xl cursor-pointer font-semibold hover:bg-blue-700 transition-colors shadow-sm whitespace-nowrap">
              Student Login <LogIn size={16} />
            </button>
          </Link>
        </div>

      </nav>
      <div className="w-full flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {activeTab === "home" && <HomeSection key="home" setActiveTab={setActiveTab} />}
          {activeTab === "about" && <AboutSection key="about" />}
          {activeTab === "programmes" && <ProgrammesSection key="programmes" />}
          {activeTab === "admissions" && <AdmissionsSection key="admissions" />}
          {activeTab === "faculty" && <FacultySection key="faculty" />}
          {activeTab === "events" && <EventsSection key="events" />}
          {activeTab === "clubs" && <ClubsSection key="clubs" />}
          {activeTab === "tour" && <CampusTourSection key="tour" />}
        </AnimatePresence>
      </div>

      <footer className="w-full bg-slate-900 border-t border-slate-800 pt-20 pb-10 mt-auto">
        <div className="max-w-[1400px] mx-auto px-8 md:px-12">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shrink-0 overflow-hidden shadow-lg shadow-black/20">
                  <img
                    src="/navjeevan.png"
                    alt="Navjeevan Logo"
                    className="w-full h-full object-cover scale-[1.4]"
                  />
                </div>
                <span className="font-black text-xl tracking-tighter text-white">
                  Navjeevan Education Society's  College of Engineering
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                A sanctuary for visionary developers and builders. Shaping the next generation of engineers through code and deployment.
              </p>
              <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                <MapPin size={14} className="text-blue-500" />
                Ganesh Nagar, Bhandup-(W), Mumbai, 400078
              </div>
            </div>
            <div className="space-y-6">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Programmes</h4>
              <ul className="space-y-4">
                {["Computer Science", "Applied AI & ML", "Electronics & Telecom. Engg", "Information Technology"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-400 hover:text-blue-500 text-sm transition-colors font-medium">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Resources</h4>
              <ul className="space-y-4">
                {["Admissions 2026", "Placements", "Campus Tour", "Student Portal", "Fee Structure"].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-400 hover:text-blue-500 text-sm transition-colors font-medium">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Stay Connected</h4>
              <div className="flex gap-4">
                {[Globe, Users, GraduationCap].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
              <p className="text-slate-500 text-xs leading-relaxed">
                For urgent admission inquiries: <br />
                <span className="text-slate-300 font-semibold">+91 22 2345 6789</span>
              </p>
            </div>
          </div>
          <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-xs font-medium">
              © 2026 Navjeevan Education Society. All rights reserved.
            </p>
            <div className="flex items-center gap-8">
              <a href="#" className="text-slate-500 hover:text-slate-300 text-xs font-medium transition-colors">Privacy Policy</a>
              <a href="#" className="text-slate-500 hover:text-slate-300 text-xs font-medium transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
      <ChatAssistant />
    </main>
  );
}