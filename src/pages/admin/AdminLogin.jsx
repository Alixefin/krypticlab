import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';

const AdminLogin = () => {
    const navigate = useNavigate();
    const { attemptAdminLogin, isAdminAuthenticated } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (isAdminAuthenticated) {
        navigate('/admin/dashboard');
        return null;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await attemptAdminLogin(formData.email, formData.password);

        if (result.success) {
            navigate('/admin/dashboard');
        } else {
            setError(result.error);
        }

        setLoading(false);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--spacing-6)',
            backgroundColor: 'var(--color-secondary)'
        }}>
            <div style={{
                width: '100%',
                maxWidth: 400,
                backgroundColor: 'var(--color-white)',
                borderRadius: 'var(--radius-2xl)',
                padding: 'var(--spacing-8)',
                boxShadow: 'var(--shadow-xl)'
            }}>
                {/* Logo */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: 'var(--spacing-8)'
                }}>
                    <div style={{
                        width: 64,
                        height: 64,
                        borderRadius: 'var(--radius-xl)',
                        backgroundColor: 'var(--color-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto var(--spacing-4)'
                    }}>
                        <Shield size={32} color="white" />
                    </div>
                    <h1 style={{
                        fontSize: 'var(--font-size-xl)',
                        fontWeight: 'var(--font-weight-bold)',
                        color: 'var(--color-secondary)',
                        marginBottom: 'var(--spacing-2)'
                    }}>
                        Admin Portal
                    </h1>
                    <p style={{
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-gray-500)'
                    }}>
                        KRYPTIC LAB Management System
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    {error && (
                        <div style={{
                            padding: 'var(--spacing-3)',
                            backgroundColor: 'var(--color-danger-light)',
                            color: 'var(--color-danger)',
                            borderRadius: 'var(--radius-lg)',
                            marginBottom: 'var(--spacing-4)',
                            fontSize: 'var(--font-size-sm)'
                        }}>
                            {error}
                        </div>
                    )}

                    <div className="input-group" style={{ marginBottom: 'var(--spacing-4)' }}>
                        <label className="input-label">Email Address</label>
                        <div className="input-icon-wrapper">
                            <Mail size={20} className="input-icon" />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="admin@krypticlab.com"
                                className="input"
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group" style={{ marginBottom: 'var(--spacing-6)' }}>
                        <label className="input-label">Password</label>
                        <div className="input-icon-wrapper" style={{ position: 'relative' }}>
                            <Lock size={20} className="input-icon" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter password"
                                className="input"
                                style={{ paddingRight: 'var(--spacing-12)' }}
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: 'var(--spacing-4)',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--color-gray-400)',
                                    cursor: 'pointer'
                                }}
                            >
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </button>
                        </div>
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        fullWidth
                        loading={loading}
                    >
                        Sign In to Dashboard
                    </Button>
                </form>

                {/* Demo Credentials */}
                <div style={{
                    marginTop: 'var(--spacing-6)',
                    padding: 'var(--spacing-3)',
                    backgroundColor: 'var(--color-gray-50)',
                    borderRadius: 'var(--radius-lg)',
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--color-gray-500)',
                    textAlign: 'center'
                }}>
                    <p style={{ marginBottom: 'var(--spacing-1)' }}>Demo Credentials:</p>
                    <p><strong>Email:</strong> admin@krypticlab.com</p>
                    <p><strong>Password:</strong> admin123</p>
                </div>

                {/* Back Link */}
                <button
                    onClick={() => navigate('/')}
                    style={{
                        display: 'block',
                        width: '100%',
                        marginTop: 'var(--spacing-4)',
                        padding: 'var(--spacing-3)',
                        textAlign: 'center',
                        color: 'var(--color-gray-500)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 'var(--font-size-sm)'
                    }}
                >
                    Back to Store
                </button>
            </div>
        </div>
    );
};

export default AdminLogin;
