import { useNavigate } from 'react-router-dom';
import {
    User,
    Bell,
    Mail,
    MapPin,
    LogOut,
    ChevronRight,
    Package,
    HelpCircle,
    Settings
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Header from '../../components/common/Header';

const Account = () => {
    const navigate = useNavigate();
    const { user, logout, isAuthenticated } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!isAuthenticated) {
        navigate('/login');
        return null;
    }

    const menuItems = [
        {
            section: 'Settings',
            items: [
                { icon: User, label: 'Account Details', path: '/account/details' },
                { icon: Bell, label: 'Notifications', path: '/account/notifications' },
                { icon: Mail, label: 'Email Preferences', path: '/account/email' },
                { icon: MapPin, label: 'Saved Addresses', path: '/account/addresses' }
            ]
        },
        {
            section: 'Orders',
            items: [
                { icon: Package, label: 'Order History', path: '/orders' },
                { icon: Package, label: 'Track Order', path: '/orders/track' }
            ]
        },
        {
            section: 'Support',
            items: [
                { icon: HelpCircle, label: 'Help Center', path: '/help' },
                { icon: Mail, label: 'Contact Us', path: '/contact' }
            ]
        }
    ];

    return (
        <div className="page" style={{ backgroundColor: 'var(--color-gray-50)' }}>
            <Header title="Account" showBack showCart />

            <div className="page-content">
                {/* Profile Card */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-4)',
                    padding: 'var(--spacing-4)',
                    backgroundColor: 'var(--color-white)',
                    borderRadius: 'var(--radius-xl)',
                    marginBottom: 'var(--spacing-6)'
                }}>
                    <div style={{
                        width: 64,
                        height: 64,
                        borderRadius: 'var(--radius-full)',
                        overflow: 'hidden',
                        border: '3px solid var(--color-primary)'
                    }}>
                        <img
                            src={user?.avatar || `https://ui-avatars.com/api/?name=User&background=FF6B35&color=fff`}
                            alt="Profile"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>

                    <div style={{ flex: 1 }}>
                        <h2 style={{
                            fontSize: 'var(--font-size-lg)',
                            fontWeight: 'var(--font-weight-semibold)',
                            marginBottom: 'var(--spacing-1)'
                        }}>
                            {user?.name || 'User'}
                        </h2>
                        <p style={{
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--color-gray-500)'
                        }}>
                            {user?.email || 'email@example.com'}
                        </p>
                    </div>

                    <button
                        onClick={() => navigate('/account/edit')}
                        style={{
                            padding: 'var(--spacing-2) var(--spacing-3)',
                            backgroundColor: 'var(--color-primary)',
                            color: 'var(--color-white)',
                            borderRadius: 'var(--radius-lg)',
                            border: 'none',
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 'var(--font-weight-medium)',
                            cursor: 'pointer'
                        }}
                    >
                        Edit
                    </button>
                </div>

                {/* Menu Sections */}
                {menuItems.map(section => (
                    <div key={section.section} style={{ marginBottom: 'var(--spacing-6)' }}>
                        <h3 style={{
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 'var(--font-weight-semibold)',
                            color: 'var(--color-gray-400)',
                            marginBottom: 'var(--spacing-3)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px'
                        }}>
                            {section.section}
                        </h3>

                        <div style={{
                            backgroundColor: 'var(--color-white)',
                            borderRadius: 'var(--radius-xl)',
                            overflow: 'hidden'
                        }}>
                            {section.items.map((item, index) => (
                                <button
                                    key={item.label}
                                    onClick={() => navigate(item.path)}
                                    style={{
                                        width: '100%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 'var(--spacing-3)',
                                        padding: 'var(--spacing-4)',
                                        backgroundColor: 'transparent',
                                        border: 'none',
                                        borderBottom: index < section.items.length - 1
                                            ? '1px solid var(--color-gray-100)'
                                            : 'none',
                                        cursor: 'pointer',
                                        textAlign: 'left',
                                        transition: 'background-color var(--transition-fast)'
                                    }}
                                >
                                    <div style={{
                                        width: 40,
                                        height: 40,
                                        borderRadius: 'var(--radius-lg)',
                                        backgroundColor: 'var(--color-gray-100)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <item.icon size={20} color="var(--color-gray-600)" />
                                    </div>

                                    <span style={{
                                        flex: 1,
                                        fontSize: 'var(--font-size-base)',
                                        color: 'var(--color-gray-700)'
                                    }}>
                                        {item.label}
                                    </span>

                                    <ChevronRight size={20} color="var(--color-gray-400)" />
                                </button>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 'var(--spacing-2)',
                        padding: 'var(--spacing-4)',
                        backgroundColor: 'var(--color-danger-light)',
                        color: 'var(--color-danger)',
                        borderRadius: 'var(--radius-xl)',
                        border: 'none',
                        fontSize: 'var(--font-size-base)',
                        fontWeight: 'var(--font-weight-semibold)',
                        cursor: 'pointer',
                        marginTop: 'var(--spacing-4)'
                    }}
                >
                    <LogOut size={20} />
                    Log Out
                </button>

                {/* App Version */}
                <p style={{
                    textAlign: 'center',
                    color: 'var(--color-gray-400)',
                    fontSize: 'var(--font-size-xs)',
                    marginTop: 'var(--spacing-6)'
                }}>
                    Kryptic Lab v1.0.0
                </p>
            </div>
        </div>
    );
};

export default Account;
