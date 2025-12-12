import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, Truck, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency } from '../../utils/formatCurrency';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';

const Checkout = () => {
    const navigate = useNavigate();
    const { items, getCartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState('shipping'); // shipping, payment, confirm
    const [orderPlaced, setOrderPlaced] = useState(false);

    const [shippingData, setShippingData] = useState({
        fullName: user?.name || '',
        phone: '',
        address: '',
        city: '',
        state: 'Lagos',
        additionalInfo: ''
    });

    const [paymentMethod, setPaymentMethod] = useState('paystack');

    const subtotal = getCartTotal();
    const deliveryFee = subtotal > 50000 ? 0 : 2500;
    const total = subtotal + deliveryFee;

    const nigerianStates = [
        'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
        'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT',
        'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi',
        'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo',
        'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara'
    ];

    const handleShippingChange = (e) => {
        setShippingData({
            ...shippingData,
            [e.target.name]: e.target.value
        });
    };

    const handlePlaceOrder = async () => {
        setLoading(true);

        // Simulate order placement
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Clear cart and show success
        clearCart();
        setOrderPlaced(true);
        setLoading(false);
    };

    if (orderPlaced) {
        return (
            <div className="page" style={{
                backgroundColor: 'var(--color-white)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: 'var(--spacing-6)'
            }}>
                <div style={{
                    width: 100,
                    height: 100,
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'var(--color-success-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 'var(--spacing-6)'
                }}>
                    <Check size={48} color="var(--color-success)" />
                </div>

                <h1 style={{
                    fontSize: 'var(--font-size-2xl)',
                    fontWeight: 'var(--font-weight-bold)',
                    marginBottom: 'var(--spacing-2)'
                }}>
                    Order Placed!
                </h1>

                <p style={{
                    color: 'var(--color-gray-500)',
                    marginBottom: 'var(--spacing-6)'
                }}>
                    Thank you for shopping with Kryptic Lab. Your order has been confirmed.
                </p>

                <p style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-gray-400)',
                    marginBottom: 'var(--spacing-6)'
                }}>
                    Order ID: KL-{Date.now().toString().slice(-8)}
                </p>

                <Button onClick={() => navigate('/orders')}>
                    Track Order
                </Button>

                <button
                    onClick={() => navigate('/home')}
                    style={{
                        marginTop: 'var(--spacing-4)',
                        color: 'var(--color-primary)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontWeight: 'var(--font-weight-medium)'
                    }}
                >
                    Continue Shopping
                </button>
            </div>
        );
    }

    if (items.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="page" style={{
            backgroundColor: 'var(--color-gray-50)',
            paddingBottom: 120
        }}>
            <Header title="Checkout" showBack />

            <div className="page-content">
                {/* Progress Steps */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 'var(--spacing-4)',
                    marginBottom: 'var(--spacing-6)'
                }}>
                    {['shipping', 'payment', 'confirm'].map((s, i) => (
                        <div
                            key={s}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-2)'
                            }}
                        >
                            <div style={{
                                width: 32,
                                height: 32,
                                borderRadius: 'var(--radius-full)',
                                backgroundColor: step === s ||
                                    (step === 'payment' && s === 'shipping') ||
                                    (step === 'confirm' && s !== 'confirm')
                                    ? 'var(--color-primary)'
                                    : 'var(--color-gray-200)',
                                color: 'var(--color-white)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 'var(--font-size-sm)',
                                fontWeight: 'var(--font-weight-semibold)'
                            }}>
                                {i + 1}
                            </div>
                            <span style={{
                                fontSize: 'var(--font-size-xs)',
                                color: step === s ? 'var(--color-primary)' : 'var(--color-gray-400)',
                                textTransform: 'capitalize',
                                display: window.innerWidth > 400 ? 'block' : 'none'
                            }}>
                                {s}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Shipping Form */}
                {step === 'shipping' && (
                    <div className="card animate-fade-in">
                        <div className="card-body">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-4)' }}>
                                <MapPin size={20} color="var(--color-primary)" />
                                <h3 style={{ fontWeight: 'var(--font-weight-semibold)' }}>Shipping Address</h3>
                            </div>

                            <div className="input-group" style={{ marginBottom: 'var(--spacing-3)' }}>
                                <label className="input-label">Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={shippingData.fullName}
                                    onChange={handleShippingChange}
                                    className="input"
                                    placeholder="Enter full name"
                                    required
                                />
                            </div>

                            <div className="input-group" style={{ marginBottom: 'var(--spacing-3)' }}>
                                <label className="input-label">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={shippingData.phone}
                                    onChange={handleShippingChange}
                                    className="input"
                                    placeholder="+234 XXX XXX XXXX"
                                    required
                                />
                            </div>

                            <div className="input-group" style={{ marginBottom: 'var(--spacing-3)' }}>
                                <label className="input-label">Address</label>
                                <input
                                    type="text"
                                    name="address"
                                    value={shippingData.address}
                                    onChange={handleShippingChange}
                                    className="input"
                                    placeholder="Street address"
                                    required
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-3)', marginBottom: 'var(--spacing-3)' }}>
                                <div className="input-group">
                                    <label className="input-label">City</label>
                                    <input
                                        type="text"
                                        name="city"
                                        value={shippingData.city}
                                        onChange={handleShippingChange}
                                        className="input"
                                        placeholder="City"
                                        required
                                    />
                                </div>

                                <div className="input-group">
                                    <label className="input-label">State</label>
                                    <select
                                        name="state"
                                        value={shippingData.state}
                                        onChange={handleShippingChange}
                                        className="input"
                                        style={{ cursor: 'pointer' }}
                                    >
                                        {nigerianStates.map(state => (
                                            <option key={state} value={state}>{state}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="input-label">Additional Info (Optional)</label>
                                <input
                                    type="text"
                                    name="additionalInfo"
                                    value={shippingData.additionalInfo}
                                    onChange={handleShippingChange}
                                    className="input"
                                    placeholder="Landmark, building name, etc."
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* Payment Method */}
                {step === 'payment' && (
                    <div className="card animate-fade-in">
                        <div className="card-body">
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-4)' }}>
                                <CreditCard size={20} color="var(--color-primary)" />
                                <h3 style={{ fontWeight: 'var(--font-weight-semibold)' }}>Payment Method</h3>
                            </div>

                            {[
                                { id: 'paystack', name: 'Paystack', desc: 'Pay with card, bank transfer, or USSD' },
                                { id: 'flutterwave', name: 'Flutterwave', desc: 'Multiple payment options' },
                                { id: 'bank', name: 'Bank Transfer', desc: 'Direct bank transfer' }
                            ].map(method => (
                                <label
                                    key={method.id}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--spacing-3)',
                                        padding: 'var(--spacing-4)',
                                        marginBottom: 'var(--spacing-2)',
                                        borderRadius: 'var(--radius-lg)',
                                        border: `2px solid ${paymentMethod === method.id ? 'var(--color-primary)' : 'var(--color-gray-200)'}`,
                                        backgroundColor: paymentMethod === method.id ? 'rgba(255, 107, 53, 0.05)' : 'transparent',
                                        cursor: 'pointer',
                                        transition: 'all var(--transition-fast)'
                                    }}
                                >
                                    <input
                                        type="radio"
                                        name="payment"
                                        value={method.id}
                                        checked={paymentMethod === method.id}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        style={{ display: 'none' }}
                                    />
                                    <div style={{
                                        width: 20,
                                        height: 20,
                                        borderRadius: 'var(--radius-full)',
                                        border: `2px solid ${paymentMethod === method.id ? 'var(--color-primary)' : 'var(--color-gray-300)'}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        {paymentMethod === method.id && (
                                            <div style={{
                                                width: 10,
                                                height: 10,
                                                borderRadius: 'var(--radius-full)',
                                                backgroundColor: 'var(--color-primary)'
                                            }} />
                                        )}
                                    </div>
                                    <div>
                                        <p style={{ fontWeight: 'var(--font-weight-medium)' }}>{method.name}</p>
                                        <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-gray-500)' }}>{method.desc}</p>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>
                )}

                {/* Confirm Order */}
                {step === 'confirm' && (
                    <div className="animate-fade-in">
                        {/* Order Items */}
                        <div className="card" style={{ marginBottom: 'var(--spacing-4)' }}>
                            <div className="card-body">
                                <h3 style={{ fontWeight: 'var(--font-weight-semibold)', marginBottom: 'var(--spacing-3)' }}>
                                    Order Summary ({items.length} items)
                                </h3>
                                {items.map(item => (
                                    <div
                                        key={`${item.id}-${item.size}`}
                                        style={{
                                            display: 'flex',
                                            gap: 'var(--spacing-3)',
                                            paddingBottom: 'var(--spacing-3)',
                                            marginBottom: 'var(--spacing-3)',
                                            borderBottom: '1px solid var(--color-gray-100)'
                                        }}
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            style={{
                                                width: 50,
                                                height: 50,
                                                borderRadius: 'var(--radius-md)',
                                                objectFit: 'cover'
                                            }}
                                        />
                                        <div style={{ flex: 1 }}>
                                            <p style={{ fontSize: 'var(--font-size-sm)', fontWeight: 'var(--font-weight-medium)' }}>
                                                {item.name}
                                            </p>
                                            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-gray-500)' }}>
                                                Size: {item.size} × {item.quantity}
                                            </p>
                                        </div>
                                        <p style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                                            {formatCurrency(item.price * item.quantity)}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Shipping Info */}
                        <div className="card" style={{ marginBottom: 'var(--spacing-4)' }}>
                            <div className="card-body">
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-2)' }}>
                                    <Truck size={18} color="var(--color-gray-500)" />
                                    <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-500)' }}>Shipping to</span>
                                </div>
                                <p style={{ fontWeight: 'var(--font-weight-medium)' }}>{shippingData.fullName}</p>
                                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-600)' }}>
                                    {shippingData.address}, {shippingData.city}, {shippingData.state}
                                </p>
                                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-gray-500)' }}>
                                    {shippingData.phone}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom Actions */}
            <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                backgroundColor: 'var(--color-white)',
                padding: 'var(--spacing-4)',
                borderTop: '1px solid var(--color-gray-100)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-2)'
            }}>
                {step === 'confirm' && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-2)' }}>
                        <span style={{ fontWeight: 'var(--font-weight-semibold)' }}>Total</span>
                        <span style={{ fontWeight: 'var(--font-weight-bold)', fontSize: 'var(--font-size-lg)' }}>
                            {formatCurrency(total)}
                        </span>
                    </div>
                )}

                <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
                    {step !== 'shipping' && (
                        <Button
                            variant="outline"
                            onClick={() => setStep(step === 'confirm' ? 'payment' : 'shipping')}
                            style={{ flex: 1 }}
                        >
                            Back
                        </Button>
                    )}

                    <Button
                        variant="primary"
                        loading={loading}
                        onClick={() => {
                            if (step === 'shipping') setStep('payment');
                            else if (step === 'payment') setStep('confirm');
                            else handlePlaceOrder();
                        }}
                        style={{ flex: 1 }}
                    >
                        {step === 'confirm' ? 'Place Order' : 'Continue'}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
