import {
    ShoppingCart,
    Package,
    Users,
    DollarSign,
    TrendingUp,
    AlertTriangle,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import { products, mockOrders, adminStats } from '../../data/mockProducts';
import { formatCurrency, formatDateTime } from '../../utils/formatCurrency';

const Dashboard = () => {
    const lowStockProducts = products.filter(p => p.stockQuantity < 10);
    const recentOrders = mockOrders.slice(0, 5);

    const stats = [
        {
            label: 'Total Revenue',
            value: formatCurrency(adminStats.totalRevenue),
            icon: DollarSign,
            color: 'var(--color-success)',
            bgColor: 'var(--color-success-light)',
            trend: '+12%',
            trendUp: true
        },
        {
            label: 'Total Orders',
            value: adminStats.totalOrders,
            icon: ShoppingCart,
            color: 'var(--color-primary)',
            bgColor: 'rgba(255, 107, 53, 0.1)',
            trend: '+8%',
            trendUp: true
        },
        {
            label: 'Products',
            value: products.length,
            icon: Package,
            color: 'var(--color-info)',
            bgColor: 'var(--color-info-light)',
            trend: '+3',
            trendUp: true
        },
        {
            label: 'Customers',
            value: adminStats.totalUsers,
            icon: Users,
            color: 'var(--color-secondary)',
            bgColor: 'var(--color-gray-100)',
            trend: '+15%',
            trendUp: true
        }
    ];

    const getStatusBadge = (status) => {
        const styles = {
            pending: { bg: 'var(--color-warning-light)', text: 'var(--color-warning)' },
            processing: { bg: 'var(--color-info-light)', text: 'var(--color-info)' },
            shipped: { bg: 'rgba(255, 107, 53, 0.1)', text: 'var(--color-primary)' },
            delivered: { bg: 'var(--color-success-light)', text: 'var(--color-success)' }
        };
        return styles[status] || styles.pending;
    };

    return (
        <div>
            {/* Page Header */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 'var(--spacing-6)'
            }}>
                <div>
                    <h1 style={{
                        fontSize: 'var(--font-size-2xl)',
                        fontWeight: 'var(--font-weight-bold)',
                        marginBottom: 'var(--spacing-1)'
                    }}>
                        Dashboard
                    </h1>
                    <p style={{ color: 'var(--color-gray-500)' }}>
                        Welcome back! Here's what's happening today.
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 'var(--spacing-4)',
                marginBottom: 'var(--spacing-6)'
            }}>
                {stats.map(stat => (
                    <div key={stat.label} className="stats-card">
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start'
                        }}>
                            <div
                                className="stats-card-icon"
                                style={{
                                    backgroundColor: stat.bgColor,
                                    color: stat.color
                                }}
                            >
                                <stat.icon size={24} />
                            </div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-1)',
                                color: stat.trendUp ? 'var(--color-success)' : 'var(--color-danger)',
                                fontSize: 'var(--font-size-sm)',
                                fontWeight: 'var(--font-weight-medium)'
                            }}>
                                {stat.trendUp ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                {stat.trend}
                            </div>
                        </div>
                        <div className="stats-card-value">{stat.value}</div>
                        <div className="stats-card-label">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Two Column Layout */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                gap: 'var(--spacing-6)'
            }}>
                {/* Recent Orders */}
                <div className="table-container">
                    <div style={{
                        padding: 'var(--spacing-4)',
                        borderBottom: '1px solid var(--color-gray-100)'
                    }}>
                        <h3 style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                            Recent Orders
                        </h3>
                    </div>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>Customer</th>
                                <th>Status</th>
                                <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map(order => (
                                <tr key={order.id}>
                                    <td style={{ fontWeight: 'var(--font-weight-medium)' }}>
                                        {order.id}
                                    </td>
                                    <td>{order.shippingAddress.name}</td>
                                    <td>
                                        <span style={{
                                            display: 'inline-block',
                                            padding: 'var(--spacing-1) var(--spacing-2)',
                                            borderRadius: 'var(--radius-full)',
                                            fontSize: 'var(--font-size-xs)',
                                            fontWeight: 'var(--font-weight-medium)',
                                            backgroundColor: getStatusBadge(order.status).bg,
                                            color: getStatusBadge(order.status).text,
                                            textTransform: 'capitalize'
                                        }}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                                        {formatCurrency(order.total)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Low Stock Alert */}
                <div style={{
                    backgroundColor: 'var(--color-white)',
                    borderRadius: 'var(--radius-xl)',
                    boxShadow: 'var(--shadow-sm)',
                    overflow: 'hidden'
                }}>
                    <div style={{
                        padding: 'var(--spacing-4)',
                        borderBottom: '1px solid var(--color-gray-100)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-2)'
                    }}>
                        <AlertTriangle size={20} color="var(--color-warning)" />
                        <h3 style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                            Low Stock Alert
                        </h3>
                        <span style={{
                            marginLeft: 'auto',
                            padding: 'var(--spacing-1) var(--spacing-2)',
                            borderRadius: 'var(--radius-full)',
                            backgroundColor: 'var(--color-warning-light)',
                            color: 'var(--color-warning)',
                            fontSize: 'var(--font-size-xs)',
                            fontWeight: 'var(--font-weight-semibold)'
                        }}>
                            {lowStockProducts.length} items
                        </span>
                    </div>

                    <div style={{ padding: 'var(--spacing-4)' }}>
                        {lowStockProducts.length === 0 ? (
                            <p style={{
                                textAlign: 'center',
                                color: 'var(--color-gray-400)',
                                padding: 'var(--spacing-6)'
                            }}>
                                All products are well stocked!
                            </p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                                {lowStockProducts.map(product => (
                                    <div
                                        key={product.id}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--spacing-3)',
                                            padding: 'var(--spacing-3)',
                                            backgroundColor: 'var(--color-gray-50)',
                                            borderRadius: 'var(--radius-lg)'
                                        }}
                                    >
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            style={{
                                                width: 48,
                                                height: 48,
                                                borderRadius: 'var(--radius-md)',
                                                objectFit: 'cover'
                                            }}
                                        />
                                        <div style={{ flex: 1 }}>
                                            <p style={{
                                                fontWeight: 'var(--font-weight-medium)',
                                                fontSize: 'var(--font-size-sm)'
                                            }}>
                                                {product.name}
                                            </p>
                                            <p style={{
                                                fontSize: 'var(--font-size-xs)',
                                                color: 'var(--color-gray-500)'
                                            }}>
                                                {product.category}
                                            </p>
                                        </div>
                                        <div style={{
                                            padding: 'var(--spacing-1) var(--spacing-2)',
                                            borderRadius: 'var(--radius-md)',
                                            backgroundColor: product.stockQuantity < 5
                                                ? 'var(--color-danger-light)'
                                                : 'var(--color-warning-light)',
                                            color: product.stockQuantity < 5
                                                ? 'var(--color-danger)'
                                                : 'var(--color-warning)',
                                            fontSize: 'var(--font-size-xs)',
                                            fontWeight: 'var(--font-weight-semibold)'
                                        }}>
                                            {product.stockQuantity} left
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
