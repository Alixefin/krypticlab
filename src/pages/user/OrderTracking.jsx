import { useState } from 'react';
import { Package, Truck, Check, MapPin, Clock } from 'lucide-react';
import { mockOrders } from '../../data/mockProducts';
import { formatCurrency, formatDateTime, getStatusColor } from '../../utils/formatCurrency';
import Header from '../../components/common/Header';

const OrderTracking = () => {
    const [selectedOrder, setSelectedOrder] = useState(null);

    const orders = mockOrders;

    const getStatusIcon = (status) => {
        switch (status) {
            case 'processing':
                return <Clock size={16} />;
            case 'shipped':
                return <Truck size={16} />;
            case 'delivered':
                return <Check size={16} />;
            default:
                return <Package size={16} />;
        }
    };

    const getStatusBadgeStyle = (status) => {
        const colors = {
            pending: { bg: 'var(--color-warning-light)', text: 'var(--color-warning)' },
            processing: { bg: 'var(--color-info-light)', text: 'var(--color-info)' },
            shipped: { bg: 'rgba(255, 107, 53, 0.1)', text: 'var(--color-primary)' },
            delivered: { bg: 'var(--color-success-light)', text: 'var(--color-success)' },
            cancelled: { bg: 'var(--color-danger-light)', text: 'var(--color-danger)' }
        };
        return colors[status] || colors.pending;
    };

    const trackingSteps = [
        { status: 'pending', label: 'Order Placed', icon: Package },
        { status: 'processing', label: 'Processing', icon: Clock },
        { status: 'shipped', label: 'Shipped', icon: Truck },
        { status: 'delivered', label: 'Delivered', icon: Check }
    ];

    const getStepStatus = (orderStatus, stepStatus) => {
        const statusOrder = ['pending', 'processing', 'shipped', 'delivered'];
        const orderIndex = statusOrder.indexOf(orderStatus);
        const stepIndex = statusOrder.indexOf(stepStatus);

        if (stepIndex < orderIndex) return 'completed';
        if (stepIndex === orderIndex) return 'current';
        return 'pending';
    };

    if (selectedOrder) {
        const order = orders.find(o => o.id === selectedOrder);

        return (
            <div className="page" style={{ backgroundColor: 'var(--color-gray-50)' }}>
                <Header
                    title={`Order ${order.id}`}
                    showBack
                />

                <div className="page-content">
                    {/* Order Status */}
                    <div className="card" style={{ marginBottom: 'var(--spacing-4)' }}>
                        <div className="card-body">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-4)' }}>
                                <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-500)' }}>
                                    {formatDateTime(order.createdAt)}
                                </span>
                                <span
                                    style={{
                                        padding: 'var(--spacing-1) var(--spacing-3)',
                                        borderRadius: 'var(--radius-full)',
                                        fontSize: 'var(--font-size-xs)',
                                        fontWeight: 'var(--font-weight-semibold)',
                                        backgroundColor: getStatusBadgeStyle(order.status).bg,
                                        color: getStatusBadgeStyle(order.status).text,
                                        textTransform: 'capitalize'
                                    }}
                                >
                                    {order.status}
                                </span>
                            </div>

                            {/* Tracking Timeline */}
                            <div style={{ marginTop: 'var(--spacing-4)' }}>
                                {trackingSteps.map((step, index) => {
                                    const stepStatus = getStepStatus(order.status, step.status);
                                    const Icon = step.icon;

                                    return (
                                        <div
                                            key={step.status}
                                            style={{
                                                display: 'flex',
                                                gap: 'var(--spacing-3)'
                                            }}
                                        >
                                            <div style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center'
                                            }}>
                                                <div style={{
                                                    width: 32,
                                                    height: 32,
                                                    borderRadius: 'var(--radius-full)',
                                                    backgroundColor: stepStatus === 'pending'
                                                        ? 'var(--color-gray-200)'
                                                        : stepStatus === 'current'
                                                            ? 'var(--color-primary)'
                                                            : 'var(--color-success)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    color: 'var(--color-white)'
                                                }}>
                                                    <Icon size={16} />
                                                </div>
                                                {index < trackingSteps.length - 1 && (
                                                    <div style={{
                                                        width: 2,
                                                        height: 40,
                                                        backgroundColor: stepStatus === 'pending' || stepStatus === 'current'
                                                            ? 'var(--color-gray-200)'
                                                            : 'var(--color-success)'
                                                    }} />
                                                )}
                                            </div>
                                            <div style={{ flex: 1, paddingBottom: 'var(--spacing-4)' }}>
                                                <p style={{
                                                    fontWeight: 'var(--font-weight-medium)',
                                                    color: stepStatus === 'pending' ? 'var(--color-gray-400)' : 'var(--color-gray-900)'
                                                }}>
                                                    {step.label}
                                                </p>
                                                {stepStatus !== 'pending' && (
                                                    <p style={{
                                                        fontSize: 'var(--font-size-xs)',
                                                        color: 'var(--color-gray-500)'
                                                    }}>
                                                        {stepStatus === 'current' ? 'In progress...' : 'Completed'}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Shipping Address */}
                    <div className="card" style={{ marginBottom: 'var(--spacing-4)' }}>
                        <div className="card-body">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-3)' }}>
                                <MapPin size={18} color="var(--color-primary)" />
                                <h3 style={{ fontWeight: 'var(--font-weight-semibold)' }}>Shipping Address</h3>
                            </div>
                            <p style={{ fontWeight: 'var(--font-weight-medium)' }}>{order.shippingAddress.name}</p>
                            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-600)' }}>
                                {order.shippingAddress.address}
                            </p>
                            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-600)' }}>
                                {order.shippingAddress.city}, {order.shippingAddress.state}
                            </p>
                            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-500)' }}>
                                {order.shippingAddress.phone}
                            </p>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="card">
                        <div className="card-body">
                            <h3 style={{ fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--spacing-3)' }}>
                                Order Items
                            </h3>
                            {order.items.map((item, index) => (
                                <div
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        paddingBottom: 'var(--spacing-2)',
                                        marginBottom: 'var(--spacing-2)',
                                        borderBottom: index < order.items.length - 1 ? '1px solid var(--color-gray-100)' : 'none'
                                    }}
                                >
                                    <span style={{ fontSize: 'var(--font-size-sm)' }}>
                                        Product #{item.productId} × {item.quantity}
                                    </span>
                                    <span style={{ fontWeight: 'var(--font-weight-medium)' }}>
                                        {formatCurrency(item.price * item.quantity)}
                                    </span>
                                </div>
                            ))}
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                paddingTop: 'var(--spacing-2)',
                                borderTop: '2px solid var(--color-gray-200)'
                            }}>
                                <span style={{ fontWeight: 'var(--font-weight-semibold)' }}>Total</span>
                                <span style={{ fontWeight: 'var(--font-weight-bold)', color: 'var(--color-primary)' }}>
                                    {formatCurrency(order.total)}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Back Button */}
                    <button
                        onClick={() => setSelectedOrder(null)}
                        style={{
                            width: '100%',
                            marginTop: 'var(--spacing-4)',
                            padding: 'var(--spacing-3)',
                            backgroundColor: 'transparent',
                            border: '1px solid var(--color-gray-300)',
                            borderRadius: 'var(--radius-lg)',
                            cursor: 'pointer',
                            fontWeight: 'var(--font-weight-medium)'
                        }}
                    >
                        Back to Orders
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="page" style={{ backgroundColor: 'var(--color-gray-50)' }}>
            <Header title="My Orders" showBack showCart />

            <div className="page-content">
                {orders.length === 0 ? (
                    <div style={{
                        textAlign: 'center',
                        padding: 'var(--spacing-12)',
                        color: 'var(--color-gray-400)'
                    }}>
                        <Package size={48} style={{ marginBottom: 'var(--spacing-4)' }} />
                        <p>No orders yet</p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-3)' }}>
                        {orders.map(order => (
                            <div
                                key={order.id}
                                className="card"
                                onClick={() => setSelectedOrder(order.id)}
                                style={{ cursor: 'pointer' }}
                            >
                                <div className="card-body">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-3)' }}>
                                        <div>
                                            <p style={{ fontWeight: 'var(--font-weight-semibold)' }}>{order.id}</p>
                                            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-gray-500)' }}>
                                                {formatDateTime(order.createdAt)}
                                            </p>
                                        </div>
                                        <span
                                            style={{
                                                padding: 'var(--spacing-1) var(--spacing-3)',
                                                borderRadius: 'var(--radius-full)',
                                                fontSize: 'var(--font-size-xs)',
                                                fontWeight: 'var(--font-weight-semibold)',
                                                backgroundColor: getStatusBadgeStyle(order.status).bg,
                                                color: getStatusBadgeStyle(order.status).text,
                                                textTransform: 'capitalize'
                                            }}
                                        >
                                            {order.status}
                                        </span>
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-500)' }}>
                                            {order.items.length} item(s)
                                        </span>
                                        <span style={{ fontWeight: 'var(--font-weight-bold)' }}>
                                            {formatCurrency(order.total)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderTracking;
