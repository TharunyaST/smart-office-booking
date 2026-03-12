import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Building2, Zap, Shield } from 'lucide-react';

const Landing = () => {
    return (
        <div className="relative min-h-screen bg-slate-950 overflow-hidden text-white font-sans selection:bg-primary-500 selection:text-white">
            {/* Background Gradients */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600/30 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none"></div>

            {/* Navbar */}
            <nav className="relative z-10 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-blue-400 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
                        <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        SmartOffice
                    </span>
                </div>
                <div>
                    <Link
                        to="/login"
                        className="text-sm font-medium text-gray-300 hover:text-white transition-colors px-4 py-2"
                    >
                        Sign In
                    </Link>
                    <Link
                        to="/login"
                        className="ml-4 text-sm font-medium bg-white text-slate-900 px-5 py-2.5 rounded-full hover:bg-gray-100 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]"
                    >
                        Get Started
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <main className="relative z-10 flex flex-col items-center justify-center px-4 pt-32 pb-20 text-center max-w-5xl mx-auto">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
                    <Sparkles className="w-4 h-4 text-primary-400" />
                    <span className="text-sm font-medium text-gray-300">The next generation workspace</span>
                </div>

                <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-tight">
                    Elevate Your <br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-blue-400 to-primary-600">
                        Work Experience
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
                    Intelligently manage seating, optimize meeting rooms, and unlock deeper analytics with our state-of-the-art intelligent office platform.
                </p>

                <div className="flex flex-col sm:flex-row gap-6">
                    <Link
                        to="/login"
                        className="group relative flex items-center justify-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-full font-semibold transition-all shadow-[0_0_40px_-10px_rgba(37,99,235,1)] hover:shadow-[0_0_60px_-15px_rgba(37,99,235,1)]"
                    >
                        <span>Enter Workspace</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </main>

            {/* Features Grid */}
            <section className="relative z-10 max-w-7xl mx-auto px-8 py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    { icon: Zap, title: "Lightning Fast", desc: "Instant booking and real-time updates across all your devices." },
                    { icon: Building2, title: "Smart Layouts", desc: "Interactive office maps to find the perfect spot instantly." },
                    { icon: Shield, title: "Secure Access", desc: "Enterprise-grade security protecting your organization's data." }
                ].map((feature, i) => (
                    <div key={i} className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-sm hover:bg-white/[0.04] transition-colors">
                        <div className="w-12 h-12 rounded-2xl bg-primary-500/20 flex items-center justify-center mb-6">
                            <feature.icon className="w-6 h-6 text-primary-400" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3 text-gray-100">{feature.title}</h3>
                        <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default Landing;
