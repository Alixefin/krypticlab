import { NavLink, useNavigate, useLocation, Outlet } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Tag,
    Users,
    Bell,
    LogOut,
    Menu,
    X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const AdminLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { admin, adminLogout, isAdminAuthenticated } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    if (!isAdminAuthenticated) {
        navigate('/admin/login');
        return null;
    }

    const handleLogout = () => {
        adminLogout();
        navigate('/admin/login');
    };

    const navItems = [
        { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/admin/products', label: 'Products', icon: Package },
        { path: '/admin/orders', label: 'Orders', icon: ShoppingCart },
        { path: '/admin/promotions', label: 'Promotions', icon: Tag },
        { path: '/admin/users', label: 'Users', icon: Users }
    ];

    return (
        <div className="admin-layout">
            {/* Mobile Header */}
            <div style={{
                display: 'none',
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                height: 60,
                backgroundColor: 'var(--color-secondary)',
                padding: '0 var(--spacing-4)',
                alignItems: 'center',
                justifyContent: 'space-between',
                zIndex: 200
            }}
                className="mobile-header"
            >
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        cursor: 'pointer'
                    }}
                >
                    {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
                <span style={{ color: 'white', fontWeight: 'var(--font-weight-semibold)' }}>
                    Kryptic Lab Admin
                </span>
                <Bell size={24} color="white" />
            </div>

            {/* Sidebar */}
            <aside
                className="admin-sidebar"
                style={{
                    transform: sidebarOpen ? 'translateX(0)' : undefined
                }}
            >
                {/* Logo */}
                <div style={{
                    marginBottom: 'var(--spacing-8)'
                }}>
                    <h2 style={{
                        fontSize: 'var(--font-size-xl)',
                        fontWeight: 'var(--font-weight-bold)'
                    }}>
                        KRYPTIC <span style={{ color: 'var(--color-primary)' }}>LAB</span>
                    </h2>
                    <p style={{
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--color-gray-400)',
                        marginTop: 'var(--spacing-1)'
                    }}>
                        Admin Dashboard
                    </p>
                </div>

                {/* Navigation */}
                <nav>
                    {navItems.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `admin-nav-item ${isActive ? 'active' : ''}`
                            }
                            onClick={() => setSidebarOpen(false)}
                        >
                            <item.icon size={20} />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Bottom Section */}
                <div style={{
                    marginTop: 'auto',
                    paddingTop: 'var(--spacing-6)',
                    borderTop: '1px solid var(--color-secondary-light)'
                }}>
                    {/* Admin Profile */}
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-3)',
                        marginBottom: 'var(--spacing-4)'
                    }}>
                        <div style={{
                            width: 40,
                            height: 40,
                            borderRadius: 'var(--radius-full)',
                            backgroundColor: 'var(--color-primary)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 'var(--font-weight-semibold)'
                        }}>
                            {admin?.name?.charAt(0) || 'A'}
                        </div>
                        <div>
                            <p style={{
                                fontWeight: 'var(--font-weight-medium)',
                                fontSize: 'var(--font-size-sm)'
                            }}>
                                {admin?.name || 'Admin'}
                            </p>
                            <p style={{
                                fontSize: 'var(--font-size-xs)',
                                color: 'var(--color-gray-400)'
                            }}>
                                {admin?.email || 'admin@email.com'}
                            </p>
                        </div>
                    </div>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="admin-nav-item"
                        style={{ width: '100%' }}
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="admin-content">
                <Outlet />
            </main>

            {/* Mobile Overlay */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        zIndex: 99
                    }}
                />
            )}

            <style>{`
        @media (max-width: 768px) {
          .mobile-header {
            display: flex !important;
          }
          .admin-sidebar {
            position: fixed;
            top: 0;
            left: 0;
            bottom: 0;
            z-index: 100;
            transform: translateX(-100%);
            transition: transform 0.3s ease;
          }
          .admin-content {
            padding-top: 80px;
          }
        }
      `}</style>
        </div>
    );
};

export default AdminLayout;
