import { useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';
import Header from '../../components/common/Header';
import SearchBar from '../../components/common/SearchBar';
import Button from '../../components/common/Button';
import { useState } from 'react';
import { products } from '../../data/mockProducts';

const Wishlist = () => {
    const navigate = useNavigate();
    const { items, removeFromWishlist } = useWishlist();
    const { addItem } = useCart();
    const [searchQuery, setSearchQuery] = useState('');

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddToCart = (item) => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            addItem(product, product.sizes[0]);
            removeFromWishlist(item.id);
        }
    };

    if (items.length === 0) {
        return (
            <div className="page" style={{ backgroundColor: 'var(--color-white)' }}>
                <Header title="My Wishlist" showBack showCart />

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
                        <Heart size={48} color="var(--color-gray-400)" />
                    </div>
                    <h2 style={{
                        fontSize: 'var(--font-size-xl)',
                        fontWeight: 'var(--font-weight-semibold)',
                        marginBottom: 'var(--spacing-2)'
                    }}>
                        Your wishlist is empty
                    </h2>
                    <p style={{
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-gray-500)',
                        marginBottom: 'var(--spacing-6)'
                    }}>
                        Save your favorite items here for later
                    </p>
                    <Button onClick={() => navigate('/shop')}>
                        Browse Products
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="page" style={{ backgroundColor: 'var(--color-white)' }}>
            <Header title="My Wishlist" showBack showCart />

            <div className="page-content">
                {/* Search */}
                <SearchBar
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder="Search..."
                    showFilter={false}
                />

                {/* Wishlist Grid */}
                <div
                    className="product-grid"
                    style={{ marginTop: 'var(--spacing-6)' }}
                >
                    {filteredItems.map(item => (
                        <div
                            key={item.id}
                            style={{
                                backgroundColor: 'var(--color-white)',
                                borderRadius: 'var(--radius-xl)',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                        >
                            <div
                                style={{
                                    position: 'relative',
                                    aspectRatio: '1',
                                    backgroundColor: 'var(--color-gray-100)',
                                    cursor: 'pointer'
                                }}
                                onClick={() => navigate(`/product/${item.id}`)}
                            >
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeFromWishlist(item.id);
                                    }}
                                    style={{
                                        position: 'absolute',
                                        top: 'var(--spacing-2)',
                                        right: 'var(--spacing-2)',
                                        width: 32,
                                        height: 32,
                                        borderRadius: 'var(--radius-full)',
                                        backgroundColor: 'var(--color-danger-light)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: 'none',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <Heart
                                        size={16}
                                        fill="var(--color-danger)"
                                        color="var(--color-danger)"
                                    />
                                </button>

                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleAddToCart(item);
                                    }}
                                    style={{
                                        position: 'absolute',
                                        bottom: 'var(--spacing-2)',
                                        right: 'var(--spacing-2)',
                                        width: 36,
                                        height: 36,
                                        borderRadius: 'var(--radius-lg)',
                                        backgroundColor: 'var(--color-primary)',
                                        color: 'var(--color-white)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        border: 'none',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <ShoppingBag size={18} />
                                </button>
                            </div>

                            <div style={{ padding: 'var(--spacing-3)' }}>
                                <h4 style={{
                                    fontSize: 'var(--font-size-sm)',
                                    fontWeight: 'var(--font-weight-medium)',
                                    marginBottom: 'var(--spacing-1)',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis'
                                }}>
                                    {item.name}
                                </h4>

                                <div style={{ display: 'flex', gap: 'var(--spacing-2)', alignItems: 'baseline' }}>
                                    <span style={{
                                        fontSize: 'var(--font-size-base)',
                                        fontWeight: 'var(--font-weight-bold)',
                                        color: 'var(--color-primary)'
                                    }}>
                                        {formatCurrency(item.price)}
                                    </span>
                                    {item.originalPrice && (
                                        <span style={{
                                            fontSize: 'var(--font-size-xs)',
                                            color: 'var(--color-gray-400)',
                                            textDecoration: 'line-through'
                                        }}>
                                            {formatCurrency(item.originalPrice)}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredItems.length === 0 && searchQuery && (
                    <div style={{
                        textAlign: 'center',
                        padding: 'var(--spacing-8)',
                        color: 'var(--color-gray-400)'
                    }}>
                        No matching items found
                    </div>
                )}
            </div>
        </div>
    );
};

export default Wishlist;
