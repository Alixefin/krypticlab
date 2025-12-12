import { useState } from 'react';
import { Search, Eye, Truck, CheckCircle, XCircle, Clock } from 'lucide-react';
import { mockOrders } from '../../data/mockProducts';
import { formatCurrency, formatDateTime } from '../../utils/formatCurrency';

const Orders = () => {
    const [orders, setOrders] = useState(mockOrders);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedOrder, setSelectedOrder] = useState(null);

    const statuses = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'];

    const filteredOrders = orders.filter(order => {
        const matchesSearch =
            order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.shippingAddress.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const updateOrderStatus = (orderId, newStatus) => {
        setOrders(orders.map(o =>
            o.id === orderId ? { ...o, status: newStatus } : o
        ));
        if (selectedOrder?.id === orderId) {
            setSelectedOrder({ ...selectedOrder, status: newStatus });
        }
    };

    const getStatusBadge = (status) => {
        const styles = {
            pending: { bg: 'var(--color-warning-light)', text: 'var(--color-warning)', icon: Clock },
            processing: { bg: 'var(--color-info-light)', text: 'var(--color-info)', icon: Clock },
            shipped: { bg: 'rgba(255, 107, 53, 0.1)', text: 'var(--color-primary)', icon: Truck },
            delivered: { bg: 'var(--color-success-light)', text: 'var(--color-success)', icon: CheckCircle },
            cancelled: { bg: 'var(--color-danger-light)', text: 'var(--color-danger)', icon: XCircle }
        };
        return styles[status] || styles.pending;
    };

    return (
        <div>
            {/* Page Header */}
            <div style={{ marginBottom: 'var(--spacing-6)' }}>
                <h1 style={{
                    fontSize: 'var(--font-size-2xl)',
                    fontWeight: 'var(--font-weight-bold)',
                    marginBottom: 'var(--spacing-1)'
                }}>
                    Orders
                </h1>
                <p style={{ color: 'var(--color-gray-500)' }}>
                    Manage and track customer orders
                </p>
            </div>

            {/* Filters */}
            <div style={{
                display: 'flex',
                gap: 'var(--spacing-4)',
                marginBottom: 'var(--spacing-6)',
                flexWrap: 'wrap'
            }}>
                {/* Search */}
                <div style={{
                    flex: 1,
                    minWidth: 250,
                    position: 'relative'
                }}>
                    <Search
                        size={20}
                        style={{
                            position: 'absolute',
                            left: 'var(--spacing-3)',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            color: 'var(--color-gray-400)'
                        }}
                    />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by order ID or customer..."
                        className="input"
                        style={{ paddingLeft: 'var(--spacing-10)' }}
                    />
                </div>

                {/* Status Filter */}
                <div style={{ display: 'flex', gap: 'var(--spacing-2)', overflowX: 'auto' }}>
                    {statuses.map(status => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            style={{
                                padding: 'var(--spacing-2) var(--spacing-4)',
                                borderRadius: 'var(--radius-full)',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: 'var(--font-size-sm)',
                                fontWeight: 'var(--font-weight-medium)',
                                textTransform: 'capitalize',
                                backgroundColor: statusFilter === status
                                    ? 'var(--color-secondary)'
                                    : 'var(--color-white)',
                                color: statusFilter === status
                                    ? 'var(--color-white)'
                                    : 'var(--color-gray-600)',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Orders Table */}
            <div className="table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Payment</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredOrders.map(order => {
                            const StatusIcon = getStatusBadge(order.status).icon;
                            return (
                                <tr key={order.id}>
                                    <td style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                                        {order.id}
                                    </td>
                                    <td>
                                        <div>
                                            <p>{order.shippingAddress.name}</p>
                                            <p style={{
                                                fontSize: 'var(--font-size-xs)',
                                                color: 'var(--color-gray-500)'
                                            }}>
                                                {order.shippingAddress.city}
                                            </p>
                                        </div>
                                    </td>
                                    <td style={{ fontSize: 'var(--font-size-sm)' }}>
                                        {formatDateTime(order.createdAt)}
                                    </td>
                                    <td>
                                        {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                                    </td>
                                    <td style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                                        {formatCurrency(order.total)}
                                    </td>
                                    <td>
                                        <span style={{
                                            padding: 'var(--spacing-1) var(--spacing-2)',
                                            borderRadius: 'var(--radius-full)',
                                            fontSize: 'var(--font-size-xs)',
                                            fontWeight: 'var(--font-weight-medium)',
                                            backgroundColor: order.paymentStatus === 'completed'
                                                ? 'var(--color-success-light)'
                                                : 'var(--color-warning-light)',
                                            color: order.paymentStatus === 'completed'
                                                ? 'var(--color-success)'
                                                : 'var(--color-warning)',
                                            textTransform: 'capitalize'
                                        }}>
                                            {order.paymentStatus}
                                        </span>
                                    </td>
                                    <td>
                                        <span style={{
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: 'var(--spacing-1)',
                                            padding: 'var(--spacing-1) var(--spacing-2)',
                                            borderRadius: 'var(--radius-full)',
                                            fontSize: 'var(--font-size-xs)',
                                            fontWeight: 'var(--font-weight-medium)',
                                            backgroundColor: getStatusBadge(order.status).bg,
                                            color: getStatusBadge(order.status).text,
                                            textTransform: 'capitalize'
                                        }}>
                                            <StatusIcon size={12} />
                                            {order.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
                                            <button
                                                onClick={() => setSelectedOrder(order)}
                                                style={{
                                                    width: 32,
                                                    height: 32,
                                                    borderRadius: 'var(--radius-md)',
                                                    backgroundColor: 'var(--color-gray-100)',
                                                    color: 'var(--color-gray-600)',
                                                    border: 'none',
                                                    cursor: 'pointer',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center'
                                                }}
                                            >
                                                <Eye size={16} />
                                            </button>
                                            <select
                                                value={order.status}
                                                onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                                                style={{
                                                    padding: 'var(--spacing-1) var(--spacing-2)',
                                                    borderRadius: 'var(--radius-md)',
                                                    border: '1px solid var(--color-gray-200)',
                                                    fontSize: 'var(--font-size-xs)',
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="processing">Processing</option>
                                                <option value="shipped">Shipped</option>
                                                <option value="delivered">Delivered</option>
                                                <option value="cancelled">Cancelled</option>
                                            </select>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                {filteredOrders.length === 0 && (
                    <div style={{
                        padding: 'var(--spacing-12)',
                        textAlign: 'center',
                        color: 'var(--color-gray-400)'
                    }}>
                        <p>No orders found</p>
                    </div>
                )}
            </div>

            {/* Order Detail Modal */}
            {selectedOrder && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 300,
                    padding: 'var(--spacing-4)'
                }}>
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: 'var(--radius-xl)',
                        padding: 'var(--spacing-6)',
                        maxWidth: 500,
                        width: '100%',
                        maxHeight: '90vh',
                        overflowY: 'auto'
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: 'var(--spacing-4)'
                        }}>
                            <h2 style={{
                                fontSize: 'var(--font-size-xl)',
                                fontWeight: 'var(--font-weight-bold)'
                            }}>
                                Order {selectedOrder.id}
                            </h2>
                            <button
                                onClick={() => setSelectedOrder(null)}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: 'var(--color-gray-400)',
                                    fontSize: 'var(--font-size-xl)'
                                }}
                            >
                                ×
                            </button>
                        </div>

                        {/* Customer Info */}
                        <div style={{
                            padding: 'var(--spacing-4)',
                            backgroundColor: 'var(--color-gray-50)',
                            borderRadius: 'var(--radius-lg)',
                            marginBottom: 'var(--spacing-4)'
                        }}>
                            <h4 style={{
                                fontWeight: 'var(--font-weight-semibold)',
                                marginBottom: 'var(--spacing-2)'
                            }}>
                                Shipping Details
                            </h4>
                            <p>{selectedOrder.shippingAddress.name}</p>
                            <p style={{ color: 'var(--color-gray-600)', fontSize: 'var(--font-size-sm)' }}>
                                {selectedOrder.shippingAddress.address}
                            </p>
                            <p style={{ color: 'var(--color-gray-600)', fontSize: 'var(--font-size-sm)' }}>
                                {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}
                            </p>
                            <p style={{ color: 'var(--color-gray-500)', fontSize: 'var(--font-size-sm)' }}>
                                {selectedOrder.shippingAddress.phone}
                            </p>
                        </div>

                        {/* Order Items */}
                        <div style={{ marginBottom: 'var(--spacing-4)' }}>
                            <h4 style={{
                                fontWeight: 'var(--font-weight-semibold)',
                                marginBottom: 'var(--spacing-2)'
                            }}>
                                Items
                            </h4>
                            {selectedOrder.items.map((item, index) => (
                                <div
                                    key={index}
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        padding: 'var(--spacing-2) 0',
                                        borderBottom: '1px solid var(--color-gray-100)'
                                    }}
                                >
                                    <span>Product #{item.productId} × {item.quantity}</span>
                                    <span style={{ fontWeight: 'var(--font-weight-medium)' }}>
                                        {formatCurrency(item.price * item.quantity)}
                                    </span>
                                </div>
                            ))}
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: 'var(--spacing-3) 0',
                                fontWeight: 'var(--font-weight-bold)'
                            }}>
                                <span>Total</span>
                                <span style={{ color: 'var(--color-primary)' }}>
                                    {formatCurrency(selectedOrder.total)}
                                </span>
                            </div>
                        </div>

                        {/* Status Update */}
                        <div style={{ marginBottom: 'var(--spacing-4)' }}>
                            <h4 style={{
                                fontWeight: 'var(--font-weight-semibold)',
                                marginBottom: 'var(--spacing-2)'
                            }}>
                                Update Status
                            </h4>
                            <select
                                value={selectedOrder.status}
                                onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value)}
                                className="input"
                                style={{ width: '100%' }}
                            >
                                <option value="pending">Pending</option>
                                <option value="processing">Processing</option>
                                <option value="shipped">Shipped</option>
                                <option value="delivered">Delivered</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>

                        <button
                            onClick={() => setSelectedOrder(null)}
                            className="btn btn-primary"
                            style={{ width: '100%' }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orders;
