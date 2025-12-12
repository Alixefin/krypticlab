import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, Star, Minus, Plus, ShoppingBag, Share2 } from 'lucide-react';
import { products } from '../../data/mockProducts';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatCurrency, calculateDiscount } from '../../utils/formatCurrency';
import Header from '../../components/common/Header';
import Button from '../../components/common/Button';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addItem } = useCart();
    const { isInWishlist, toggleWishlist } = useWishlist();

    const product = products.find(p => p.id === parseInt(id));

    const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
    const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
    const [quantity, setQuantity] = useState(1);

    if (!product) {
        return (
            <div className="page" style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 'var(--spacing-4)'
            }}>
                <p>Product not found</p>
                <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
            </div>
        );
    }

    const isWishlisted = isInWishlist(product.id);
    const discount = calculateDiscount(product.originalPrice, product.price);

    const handleAddToCart = () => {
        addItem(product, selectedSize, quantity);
        // Could show a toast notification here
    };

    const handleBuyNow = () => {
        addItem(product, selectedSize, quantity);
        navigate('/cart');
    };

    return (
        <div className="page" style={{
            backgroundColor: 'var(--color-white)',
            paddingBottom: 100
        }}>
            <Header
                showBack
                transparent
                rightAction={
                    <button
                        className="page-header-back"
                        onClick={() => toggleWishlist(product)}
                        style={{
                            backgroundColor: isWishlisted ? 'var(--color-danger-light)' : 'var(--color-gray-100)'
                        }}
                    >
                        <Heart
                            size={20}
                            fill={isWishlisted ? 'var(--color-danger)' : 'none'}
                            color={isWishlisted ? 'var(--color-danger)' : 'var(--color-gray-700)'}
                        />
                    </button>
                }
            />

            {/* Product Image */}
            <div style={{
                height: 380,
                backgroundColor: 'var(--color-gray-100)',
                position: 'relative',
                marginTop: -60
            }}>
                <img
                    src={product.image}
                    alt={product.name}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                    }}
                />

                {discount > 0 && (
                    <span
                        className="badge badge-primary"
                        style={{
                            position: 'absolute',
                            top: 80,
                            left: 'var(--spacing-4)'
                        }}
                    >
                        -{discount}% OFF
                    </span>
                )}
            </div>

            {/* Product Info */}
            <div style={{ padding: 'var(--spacing-4)' }}>
                {/* Brand & Rating */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 'var(--spacing-2)'
                }}>
                    <span style={{
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-gray-500)'
                    }}>
                        {product.brand}
                    </span>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-1)'
                    }}>
                        <Star size={16} fill="var(--color-warning)" color="var(--color-warning)" />
                        <span style={{
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 'var(--font-weight-medium)'
                        }}>
                            {product.rating}
                        </span>
                        <span style={{
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--color-gray-400)'
                        }}>
                            ({product.reviews})
                        </span>
                    </div>
                </div>

                {/* Name */}
                <h1 style={{
                    fontSize: 'var(--font-size-xl)',
                    fontWeight: 'var(--font-weight-bold)',
                    marginBottom: 'var(--spacing-2)'
                }}>
                    {product.name}
                </h1>

                {/* Price */}
                <div style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 'var(--spacing-3)',
                    marginBottom: 'var(--spacing-4)'
                }}>
                    <span style={{
                        fontSize: 'var(--font-size-2xl)',
                        fontWeight: 'var(--font-weight-bold)',
                        color: 'var(--color-primary)'
                    }}>
                        {formatCurrency(product.price)}
                    </span>
                    {product.originalPrice && (
                        <span style={{
                            fontSize: 'var(--font-size-base)',
                            color: 'var(--color-gray-400)',
                            textDecoration: 'line-through'
                        }}>
                            {formatCurrency(product.originalPrice)}
                        </span>
                    )}
                </div>

                {/* Description */}
                <p style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-gray-600)',
                    lineHeight: 'var(--line-height-relaxed)',
                    marginBottom: 'var(--spacing-6)'
                }}>
                    {product.description}
                </p>

                {/* Colors */}
                <div style={{ marginBottom: 'var(--spacing-4)' }}>
                    <p style={{
                        fontSize: 'var(--font-size-sm)',
                        fontWeight: 'var(--font-weight-medium)',
                        marginBottom: 'var(--spacing-2)'
                    }}>
                        Colors
                    </p>
                    <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
                        {product.colors.map(color => (
                            <button
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                style={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 'var(--radius-full)',
                                    backgroundColor: color,
                                    border: selectedColor === color
                                        ? '3px solid var(--color-primary)'
                                        : '2px solid var(--color-gray-200)',
                                    cursor: 'pointer',
                                    transition: 'all var(--transition-fast)'
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Sizes */}
                <div style={{ marginBottom: 'var(--spacing-4)' }}>
                    <p style={{
                        fontSize: 'var(--font-size-sm)',
                        fontWeight: 'var(--font-weight-medium)',
                        marginBottom: 'var(--spacing-2)'
                    }}>
                        Size
                    </p>
                    <div style={{ display: 'flex', gap: 'var(--spacing-2)', flexWrap: 'wrap' }}>
                        {product.sizes.map(size => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                style={{
                                    minWidth: 44,
                                    height: 44,
                                    padding: '0 var(--spacing-3)',
                                    borderRadius: 'var(--radius-lg)',
                                    backgroundColor: selectedSize === size
                                        ? 'var(--color-secondary)'
                                        : 'var(--color-white)',
                                    color: selectedSize === size
                                        ? 'var(--color-white)'
                                        : 'var(--color-gray-700)',
                                    border: selectedSize === size
                                        ? 'none'
                                        : '1px solid var(--color-gray-200)',
                                    fontSize: 'var(--font-size-sm)',
                                    fontWeight: 'var(--font-weight-medium)',
                                    cursor: 'pointer',
                                    transition: 'all var(--transition-fast)'
                                }}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Quantity */}
                <div style={{ marginBottom: 'var(--spacing-6)' }}>
                    <p style={{
                        fontSize: 'var(--font-size-sm)',
                        fontWeight: 'var(--font-weight-medium)',
                        marginBottom: 'var(--spacing-2)'
                    }}>
                        Quantity
                    </p>
                    <div className="quantity-selector" style={{ display: 'inline-flex' }}>
                        <button
                            className="quantity-btn"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        >
                            <Minus size={16} />
                        </button>
                        <span className="quantity-value">{quantity}</span>
                        <button
                            className="quantity-btn"
                            onClick={() => setQuantity(quantity + 1)}
                        >
                            <Plus size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Fixed Bottom Actions */}
            <div style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                padding: 'var(--spacing-4)',
                backgroundColor: 'var(--color-white)',
                borderTop: '1px solid var(--color-gray-100)',
                display: 'flex',
                gap: 'var(--spacing-3)',
                zIndex: 100
            }}>
                <Button
                    variant="outline"
                    onClick={handleAddToCart}
                    style={{ flex: 1 }}
                    icon={<ShoppingBag size={20} />}
                >
                    Add to Cart
                </Button>
                <Button
                    variant="primary"
                    onClick={handleBuyNow}
                    style={{ flex: 1 }}
                >
                    Buy Now
                </Button>
            </div>
        </div>
    );
};

export default ProductDetail;
