import { useNavigate } from 'react-router-dom';
import { Instagram, Twitter, Facebook } from 'lucide-react';
import { products } from '../../data/mockProducts';
import { formatCurrency } from '../../utils/formatCurrency';
import Header from '../../components/common/Header';
import logo from '../../assets/images/logo.png';

const Home = () => {
    const navigate = useNavigate();

    // Get products by category for sections
    const shirts = products.filter(p =>
        p.category === 'men' || p.category === 'women'
    ).slice(0, 4);

    const allProducts = products.slice(0, 8);

    // Simple product card component matching reference design
    const SimpleProductCard = ({ product }) => (
        <div
            className="simple-product-card"
            onClick={() => navigate(`/product/${product.id}`)}
        >
            <div className="simple-product-card-image">
                <img src={product.image} alt={product.name} loading="lazy" />
            </div>
            <h3 className="simple-product-card-name">
                KRYPTIC-{product.name.split(' ').slice(-1)[0]}
            </h3>
            <p className="simple-product-card-price">
                {formatCurrency(product.price)}
            </p>
        </div>
    );

    return (
        <div className="page-no-bottom" style={{ backgroundColor: '#fff', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            {/* Header */}
            <Header />

            {/* Main Content */}
            <main style={{ flex: 1 }}>
                {/* Hero Banner */}
                <div className="hero-banner">
                    <img
                        src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=1600&h=800&fit=crop"
                        alt="Kryptic Lab Collection"
                    />
                    <div className="hero-banner-overlay">
                        {/* Hero Content for Desktop */}
                        <div className="hero-banner-content desktop-only" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                            <h1 className="hero-banner-title">
                                Premium Nigerian Streetwear
                            </h1>
                            <p className="hero-banner-subtitle">
                                Elevate your style with our curated collection
                            </p>
                            <button
                                className="hero-banner-btn"
                                onClick={() => navigate('/shop')}
                            >
                                Shop Now
                            </button>
                        </div>
                    </div>
                </div>

                {/* Shop Shirts Section */}
                <section className="shop-section">
                    <h2 className="shop-section-title">SHOP SHIRTS</h2>
                    <div className="product-grid">
                        {shirts.map(product => (
                            <SimpleProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>

                {/* Shop All Section */}
                <section className="shop-section" style={{ paddingTop: 0 }}>
                    <h2 className="shop-section-title">NEW ARRIVALS</h2>
                    <div className="product-grid">
                        {allProducts.slice(4, 8).map(product => (
                            <SimpleProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>

                {/* View All Button */}
                <div className="view-all-btn-container" style={{
                    padding: 'var(--spacing-4)',
                    paddingTop: 0,
                    paddingBottom: 'var(--spacing-8)'
                }}>
                    <button
                        onClick={() => navigate('/shop')}
                        style={{
                            width: '100%',
                            padding: 'var(--spacing-4)',
                            backgroundColor: '#000',
                            color: '#fff',
                            border: 'none',
                            borderRadius: 'var(--radius-lg)',
                            fontSize: 'var(--font-size-base)',
                            fontWeight: 600,
                            cursor: 'pointer',
                            transition: 'opacity 0.2s'
                        }}
                        onMouseOver={(e) => e.target.style.opacity = '0.9'}
                        onMouseOut={(e) => e.target.style.opacity = '1'}
                    >
                        View All Products
                    </button>
                </div>
            </main>

            {/* Footer */}
            <footer className="site-footer">
                <div className="footer-content">
                    {/* Brand Section */}
                    <div className="footer-brand">
                        <img src={logo} alt="Kryptic Lab" className="footer-logo" />
                        <p className="footer-tagline">
                            Premium Nigerian streetwear inspired by culture, crafted for the modern generation.
                        </p>
                        <div className="social-icons">
                            <a href="#" className="social-icon" aria-label="Instagram">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="social-icon" aria-label="Twitter">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="social-icon" aria-label="Facebook">
                                <Facebook size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h4>Shop</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); navigate('/shop'); }}>All Products</a>
                            <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); navigate('/shop'); }}>Men</a>
                            <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); navigate('/shop'); }}>Women</a>
                            <a href="#" className="footer-link" onClick={(e) => { e.preventDefault(); navigate('/shop'); }}>Accessories</a>
                        </div>
                    </div>

                    {/* Company */}
                    <div className="footer-section">
                        <h4>Company</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link">About Us</a>
                            <a href="#" className="footer-link">Contact</a>
                            <a href="#" className="footer-link">Careers</a>
                            <a href="#" className="footer-link">Press</a>
                        </div>
                    </div>

                    {/* Support */}
                    <div className="footer-section">
                        <h4>Support</h4>
                        <div className="footer-links">
                            <a href="#" className="footer-link">FAQ</a>
                            <a href="#" className="footer-link">Shipping</a>
                            <a href="#" className="footer-link">Returns</a>
                            <a href="#" className="footer-link">Size Guide</a>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <p className="footer-copyright">
                        © {new Date().getFullYear()} Kryptic Lab. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Home;
