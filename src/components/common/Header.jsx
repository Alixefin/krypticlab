import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X, Home, Store, Heart, User, Search } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import logo from '../../assets/images/logo.png';

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { getCartCount } = useCart();
    const [menuOpen, setMenuOpen] = useState(false);

    const cartCount = getCartCount();

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/shop', label: 'Shop' },
        { path: '/wishlist', label: 'Wishlist' },
        { path: '/account', label: 'Account' },
    ];

    const menuLinks = [
        { path: '/', label: 'Home', icon: Home },
        { path: '/shop', label: 'Shop', icon: Store },
        { path: '/wishlist', label: 'Wishlist', icon: Heart },
        { path: '/account', label: 'Account', icon: User },
    ];

    const isActive = (path) => {
        if (path === '/') {
            return location.pathname === '/';
        }
        return location.pathname.startsWith(path);
    };

    return (
        <>
            {/* Header */}
            <header className="brand-header">
                {/* Mobile Menu Button */}
                <button
                    className="brand-header-icon menu-toggle mobile-only"
                    onClick={() => setMenuOpen(true)}
                    aria-label="Open menu"
                >
                    <Menu size={24} />
                </button>

                {/* Desktop Navigation - Left Side */}
                <nav className="desktop-nav">
                    <div className="desktop-nav-links">
                        {navLinks.slice(0, 2).map(link => (
                            <a
                                key={link.path}
                                className={`desktop-nav-link ${isActive(link.path) ? 'active' : ''}`}
                                onClick={() => navigate(link.path)}
                                style={{ cursor: 'pointer' }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </nav>

                {/* Logo - Center */}
                <img
                    src={logo}
                    alt="Kryptic Lab"
                    className="brand-header-logo"
                    onClick={() => navigate('/')}
                    style={{ cursor: 'pointer' }}
                />

                {/* Desktop Navigation - Right Side */}
                <nav className="desktop-nav">
                    <div className="desktop-nav-links">
                        {navLinks.slice(2).map(link => (
                            <a
                                key={link.path}
                                className={`desktop-nav-link ${isActive(link.path) ? 'active' : ''}`}
                                onClick={() => navigate(link.path)}
                                style={{ cursor: 'pointer' }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </nav>

                {/* Cart Icon */}
                <button
                    className="brand-header-icon brand-header-cart"
                    onClick={() => navigate('/cart')}
                    aria-label="Shopping cart"
                >
                    <ShoppingBag size={24} />
                    {cartCount > 0 && (
                        <span className="brand-header-cart-badge">
                            {cartCount > 9 ? '9+' : cartCount}
                        </span>
                    )}
                </button>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`}
                onClick={() => setMenuOpen(false)}
            />

            {/* Mobile Menu Drawer */}
            <nav className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
                <div className="mobile-menu-header">
                    <img src={logo} alt="Kryptic Lab" className="mobile-menu-logo" />
                    <button
                        className="mobile-menu-close"
                        onClick={() => setMenuOpen(false)}
                        aria-label="Close menu"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="mobile-menu-nav">
                    {menuLinks.map(link => {
                        const Icon = link.icon;
                        return (
                            <a
                                key={link.path}
                                className={`mobile-menu-link ${isActive(link.path) ? 'active' : ''}`}
                                onClick={() => {
                                    navigate(link.path);
                                    setMenuOpen(false);
                                }}
                            >
                                <Icon size={20} />
                                {link.label}
                            </a>
                        );
                    })}
                </div>
            </nav>
        </>
    );
};

export default Header;
