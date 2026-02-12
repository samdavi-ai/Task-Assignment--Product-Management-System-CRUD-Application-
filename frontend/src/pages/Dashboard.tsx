import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, DollarSign, AlertTriangle, TrendingUp } from 'lucide-react';
import { getProducts } from '../services/productService';
import type { Product } from '../types';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';

const Dashboard: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const data = await getProducts(0, 100); // Get first 100 products
            setProducts(data.content);
        } catch (error) {
            console.error('Failed to fetch products:', error);
        } finally {
            setLoading(false);
        }
    };

    const totalProducts = products.length;
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    const lowStockProducts = products.filter(p => p.quantity < 10).length;
    const activeProducts = products.filter(p => p.status === 'ACTIVE').length;

    const stats = [
        {
            title: 'Total Products',
            value: totalProducts,
            icon: Package,
            color: 'from-violet-500 to-purple-500',
            bgColor: 'bg-violet-500/10',
            borderColor: 'border-violet-500/30'
        },
        {
            title: 'Total Inventory Value',
            value: `$${totalValue.toFixed(2)}`,
            icon: DollarSign,
            color: 'from-cyan-500 to-blue-500',
            bgColor: 'bg-cyan-500/10',
            borderColor: 'border-cyan-500/30'
        },
        {
            title: 'Low Stock Items',
            value: lowStockProducts,
            icon: AlertTriangle,
            color: 'from-orange-500 to-red-500',
            bgColor: 'bg-orange-500/10',
            borderColor: 'border-orange-500/30'
        },
        {
            title: 'Active Products',
            value: activeProducts,
            icon: TrendingUp,
            color: 'from-green-500 to-emerald-500',
            bgColor: 'bg-green-500/10',
            borderColor: 'border-green-500/30'
        }
    ];

    const recentProducts = products.slice(0, 8);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold neon-text mb-2">Dashboard</h1>
                    <p className="text-gray-400">Overview of your product inventory</p>
                </div>
                <Button onClick={() => navigate('/products')}>
                    View All Products
                </Button>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <GlassCard key={index} className={`p-6 border ${stat.borderColor}`}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">{stat.title}</p>
                                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                                </div>
                                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                                    <Icon className={`w-6 h-6 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent' }} />
                                </div>
                            </div>
                        </GlassCard>
                    );
                })}
            </div>

            {/* Recent Products */}
            <div>
                <h2 className="text-2xl font-bold text-white mb-4">Recent Products</h2>
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="w-12 h-12 border-4 border-violet-500 border-t-transparent rounded-full animate-spin" />
                    </div>
                ) : recentProducts.length === 0 ? (
                    <GlassCard className="p-12 text-center">
                        <Package className="w-16 h-16 mx-auto mb-4 text-gray-500" />
                        <p className="text-gray-400 mb-4">No products yet</p>
                        <Button onClick={() => navigate('/products')}>Add Your First Product</Button>
                    </GlassCard>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {recentProducts.map((product) => (
                            <GlassCard key={product.id} className="p-4 hover:scale-105 transition-transform cursor-pointer" onClick={() => navigate('/products')}>
                                <div className="aspect-square mb-3 rounded-lg overflow-hidden bg-white/5">
                                    {product.imageUrl ? (
                                        <img
                                            src={`http://localhost:8080${product.imageUrl}`}
                                            alt={product.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Package className="w-12 h-12 text-gray-600" />
                                        </div>
                                    )}
                                </div>
                                <h3 className="font-semibold text-white mb-1 truncate">{product.name}</h3>
                                <p className="text-sm text-gray-400 mb-2 truncate">{product.category}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-bold text-violet-400">${product.price.toFixed(2)}</span>
                                    <span className={`text-xs px-2 py-1 rounded-full ${product.quantity < 10 ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'}`}>
                                        {product.quantity} in stock
                                    </span>
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
