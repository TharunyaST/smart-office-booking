import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Component, ArrowRight } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();

        // Extract a display name from the email (e.g. john.doe@example.com -> John Doe)
        const namePart = email.split('@')[0];
        const formattedName = namePart.split('.').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');

        // Save mock user to localStorage
        localStorage.setItem('smartOfficeUser', JSON.stringify({
            name: formattedName || 'User',
            email: email,
            role: 'Employee'
        }));

        navigate('/dashboard');
    };

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden text-white font-sans selection:bg-primary-500 selection:text-white">
            {/* Background Effects */}
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary-600/20 blur-[150px] rounded-full mix-blend-screen pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none"></div>

            <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-blue-400 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-primary-500/30">
                    <Component className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-center text-4xl font-extrabold tracking-tight text-white mb-2">
                    Welcome Back
                </h2>
                <p className="text-center text-gray-400">
                    Enter your credentials to access the portal
                </p>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
                <div className="bg-white/[0.02] py-8 px-4 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] sm:rounded-3xl sm:px-10 border border-white/[0.05] backdrop-blur-xl">
                    <form className="space-y-6" onSubmit={handleLogin}>
                        <div>
                            <label className="block text-sm font-medium text-gray-300">
                                Email address
                            </label>
                            <div className="mt-2 text-white">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="appearance-none block w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all sm:text-sm text-white"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300">
                                Password
                            </label>
                            <div className="mt-2">
                                <input
                                    type="password"
                                    required
                                    className="appearance-none block w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all sm:text-sm text-white"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 bg-white/5 border-white/10 text-primary-500 focus:ring-primary-500 rounded transition-colors cursor-pointer"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-300 cursor-pointer">
                                    Remember me
                                </label>
                            </div>

                            <div className="text-sm">
                                <a href="#" className="font-medium text-primary-400 hover:text-primary-300 transition-colors">
                                    Forgot password?
                                </a>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                className="group w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)] text-sm font-medium text-white bg-primary-600 hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-primary-500 transition-all active:scale-[0.98]"
                            >
                                <span>Sign In</span>
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
export default Login;
