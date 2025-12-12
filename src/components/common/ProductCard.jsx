import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import { formatCurrency, calculateDiscount } from '../../utils/formatCurrency';

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const { isInWishlist, toggleWishlist } = useWishlist();
    const { addItem } = useCart();

    const isWishlisted = isInWishlist(product.id);
    const discount = calculateDiscount(product.originalPrice, product.price);

    const handleWishlistClick = (e) => {
        e.stopPropagation();
        toggleWishlist(product);
    };

    const handleAddToCart = (e) => {
        e.stopPropagation();
        addItem(product, product.sizes[0]);
    };

    return (
        <article
            className="product-card"
            onClick={() => navigate(`/product/${product.id}`)}
            style={{ cursor: 'pointer' }}
        >
            <div className="product-card-image">
                <img src={product.image} alt={product.name} loading="lazy" />

                {discount > 0 && (
                    <span
                        className="badge badge-primary"
                        style={{
                            position: 'absolute',
                            top: 'var(--spacing-3)',
                            left: 'var(--spacing-3)'
                        }}
                    >
                        -{discount}%
                    </span>
                )}

                <button
                    className={`product-card-wishlist ${isWishlisted ? 'active' : ''}`}
                    onClick={handleWishlistClick}
                    aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                    <Heart
                        size={18}
                        fill={isWishlisted ? 'var(--color-danger)' : 'none'}
                        color={isWishlisted ? 'var(--color-danger)' : 'var(--color-gray-400)'}
                    />
                </button>

                <button
                    className="product-card-cart"
                    onClick={handleAddToCart}
                    aria-label="Add to cart"
                >
                    <ShoppingBag size={18} />
                </button>
            </div>

            <div className="product-card-content">
                <p className="product-card-brand">{product.brand}</p>
                <h3 className="product-card-name">{product.name}</h3>

                <div className="product-card-rating">
                    <Star size={14} fill="var(--color-warning)" color="var(--color-warning)" />
                    <span>{product.rating} ({product.reviews})</span>
                </div>

                <div className="product-card-price">
                    <span className="product-card-price-current">
                        {formatCurrency(product.price)}
                    </span>
                    {product.originalPrice && (
                        <span className="product-card-price-old">
                            {formatCurrency(product.originalPrice)}
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
};

export default ProductCard;
