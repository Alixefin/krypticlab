import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';

const Cart = () => {
    const navigate = useNavigate();
    const { items, updateQuantity, removeItem, getCartTotal, clearCart } = useCart();
    const [discountCode, setDiscountCode] = useState('');
    const [discount, setDiscount] = useState(0);

    const subtotal = getCartTotal();
    const deliveryFee = subtotal > 50000 ? 0 : 2500; // Free delivery over ₦50,000
    const total = subtotal - discount + deliveryFee;

    const handleApplyDiscount = () => {
        // Mock discount codes
        if (discountCode.toUpperCase() === 'KRYPTIC10') {
            setDiscount(subtotal * 0.1);
        } else if (discountCode.toUpperCase() === 'KRYPTIC20') {
            setDiscount(subtotal * 0.2);
        } else {
            setDiscount(0);
        }
    };

    if (items.length === 0) {
        return (
            <div className="page" style={{ backgroundColor: 'var(--color-white)' }}>
                <Header title="My Cart" showBack />

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 'calc(100vh - 200px)',
                    padding: 'var(--spacing-6)',
                    textAlign: 'center'
                }}>
                    <div style={{
                        width: 120,
                        height: 120,
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'var(--color-gray-100)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 'var(--spacing-6)'
                    }}>
                        <ShoppingBag size={48} color="var(--color-gray-400)" />
                    </div>
                    <h2 style={{
                        fontSize: 'var(--font-size-xl)',
                        fontWeight: 'var(--font-weight-semibold)',
                        marginBottom: 'var(--spacing-2)'
                    }}>
                        Your cart is empty
                    </h2>
                    <p style={{
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-gray-500)',
                        marginBottom: 'var(--spacing-6)'
                    }}>
                        Looks like you haven't added any items yet
                    </p>
                    <Button onClick={() => navigate('/shop')}>
                        Start Shopping
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="page" style={{
            backgroundColor: 'var(--color-gray-50)',
            paddingBottom: 180
        }}>
            <Header
                title="My Cart"
                showBack
                showCart={false}
            />

            <div className="page-content">
                {/* Cart Items */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--spacing-3)'
                }}>
                    {items.map((item, index) => (
                        <div
                            key={`${item.id}-${item.size}`}
                            className="cart-item"
                            style={{
                                animation: `fadeIn 0.3s ease ${index * 0.1}s both`
                            }}
                        >
                            <div className="cart-item-image">
                                <img src={item.image} alt={item.name} />
                            </div>

                            <div className="cart-item-content">
                                <div>
                                    <h4 className="cart-item-name">{item.name}</h4>
                                    <p className="cart-item-size">Size: {item.size}</p>
                                </div>

                                <div className="cart-item-bottom">
                                    <span className="cart-item-price">
                                        {formatCurrency(item.price)}
                                    </span>

                                    <div className="quantity-selector">
                                        <button
                                            className="quantity-btn"
                                            onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                                        >
                                            <Minus size={14} />
                                        </button>
                                        <span className="quantity-value">{item.quantity}</span>
                                        <button
                                            className="quantity-btn"
                                            onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                                        >
                                            <Plus size={14} />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => removeItem(item.id, item.size)}
                                style={{
                                    position: 'absolute',
                                    top: 'var(--spacing-2)',
                                    right: 'var(--spacing-2)',
                                    width: 32,
                                    height: 32,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    backgroundColor: 'var(--color-danger-light)',
                                    borderRadius: 'var(--radius-md)',
                                    border: 'none',
                                    cursor: 'pointer',
                                    color: 'var(--color-danger)'
                                }}
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Discount Code */}
                <div style={{
                    marginTop: 'var(--spacing-6)',
                    display: 'flex',
                    gap: 'var(--spacing-2)'
                }}>
                    <input
                        type="text"
                        value={discountCode}
                        onChange={(e) => setDiscountCode(e.target.value)}
                        placeholder="Enter Discount Code"
                        className="input"
                        style={{ flex: 1 }}
                    />
                    <Button
                        variant="outline"
                        onClick={handleApplyDiscount}
                    >
                        Apply
                    </Button>
                </div>

                {discount > 0 && (
                    <p style={{
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-success)',
                        marginTop: 'var(--spacing-2)'
                    }}>
                        Discount applied: {formatCurrency(discount)}
                    </p>
                )}
            </div>

            {/* Order Summary - Fixed at bottom */}
            <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                backgroundColor: 'var(--color-white)',
                borderRadius: 'var(--radius-2xl) var(--radius-2xl) 0 0',
                boxShadow: 'var(--shadow-lg)',
                padding: 'var(--spacing-4)',
                zIndex: 100
            }}>
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--spacing-2)',
                    marginBottom: 'var(--spacing-4)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--color-gray-500)' }}>Sub total:</span>
                        <span style={{ fontWeight: 'var(--font-weight-medium)' }}>
                            {formatCurrency(subtotal)}
                        </span>
                    </div>

                    {discount > 0 && (
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ color: 'var(--color-success)' }}>Discount:</span>
                            <span style={{
                                fontWeight: 'var(--font-weight-medium)',
                                color: 'var(--color-success)'
                            }}>
                                -{formatCurrency(discount)}
                            </span>
                        </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: 'var(--color-gray-500)' }}>Delivery:</span>
                        <span style={{ fontWeight: 'var(--font-weight-medium)' }}>
                            {deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}
                        </span>
                    </div>

                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        paddingTop: 'var(--spacing-2)',
                        borderTop: '1px solid var(--color-gray-200)'
                    }}>
                        <span style={{
                            fontWeight: 'var(--font-weight-semibold)',
                            fontSize: 'var(--font-size-lg)'
                        }}>
                            Total:
                        </span>
                        <span style={{
                            fontWeight: 'var(--font-weight-bold)',
                            fontSize: 'var(--font-size-lg)'
                        }}>
                            {formatCurrency(total)}
                        </span>
                    </div>
                </div>

                <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={() => navigate('/checkout')}
                >
                    Checkout
                </Button>
            </div>
        </div>
    );
};

export default Cart;
