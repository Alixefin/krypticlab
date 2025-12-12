import { NavLink, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Heart, User } from 'lucide-react';

const BottomNav = () => {
    const location = useLocation();

    // Hide bottom nav on admin pages
    if (location.pathname.startsWith('/admin')) {
        return null;
    }

    const navItems = [
        { path: '/', label: 'Home', icon: Home },
        { path: '/shop', label: 'Shopping', icon: ShoppingBag },
        { path: '/wishlist', label: 'Wishlist', icon: Heart },
        { path: '/account', label: 'Account', icon: User }
    ];

    return (
        <nav className="bottom-nav">
            {navItems.map(({ path, label, icon: Icon }) => (
                <NavLink
                    key={path}
                    to={path}
                    className={({ isActive }) =>
                        `bottom-nav-item ${isActive ? 'active' : ''}`
                    }
                >
                    <Icon size={24} />
                    <span>{label}</span>
                </NavLink>
            ))}
        </nav>
    );
};

export default BottomNav;
