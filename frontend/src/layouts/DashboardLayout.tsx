import React from 'react';
import { Package, LayoutDashboard, Settings, LogOut, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();

    const navigation = [
        { name: 'Dashboard', href: '/', icon: LayoutDashboard },
        { name: 'Products', href: '/products', icon: Package },
    ];

    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* Background Orbs */}
            <div className="fixed top-20 left-20 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="fixed bottom-20 right-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: '1s' }} />

            {/* Sidebar */}
            <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="fixed inset-y-4 left-4 z-50 w-64 glass-panel rounded-2xl flex flex-col"
            >
                <div className="flex h-20 items-center justify-center border-b border-white/10">
                    <span className="text-2xl font-bold tracking-wider bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent neon-text">
                        NEXUS
                    </span>
                </div>

                <nav className="mt-6 px-3 space-y-2 flex-1">
                    {navigation.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                className={`relative flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 overflow-hidden ${isActive
                                    ? 'text-white shadow-lg shadow-violet-500/20'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                                    }`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute inset-0 bg-gradient-to-r from-violet-600/50 to-cyan-600/50 -z-10"
                                        initial={false}
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <item.icon className={`mr-3 h-5 w-5 ${isActive ? 'text-cyan-300' : ''}`} />
                                {item.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button className="flex items-center w-full px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
                        <LogOut className="mr-3 h-5 w-5" />
                        Sign Out
                    </button>
                </div>
            </motion.div>

            {/* Main Content */}
            <div className="pl-72 pr-4 py-4 min-h-screen">
                {/* Header */}
                <motion.header
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="glass-panel h-16 rounded-2xl mb-6 flex items-center justify-end px-8"
                >
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-white">Admin User</p>
                            <p className="text-xs text-gray-400">Product Manager</p>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white font-bold shadow-lg shadow-violet-500/30">
                            A
                        </div>
                    </div>
                </motion.header>

                <motion.main
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                >
                    {children}
                </motion.main>
            </div>
        </div>
    );
};

export default Layout;
