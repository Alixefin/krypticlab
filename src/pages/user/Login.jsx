import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';

const Login = () => {
    const navigate = useNavigate();
    const { attemptLogin, isAuthenticated } = useAuth();

    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Redirect if already authenticated
    if (isAuthenticated) {
        navigate('/home');
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = await attemptLogin(formData.email, formData.password);

        if (result.success) {
            navigate('/home');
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
            padding: 'var(--spacing-6)',
            backgroundColor: 'var(--color-white)'
        }}>
            {/* Logo/Brand */}
            <div style={{
                textAlign: 'center',
                marginTop: 'var(--spacing-12)',
                marginBottom: 'var(--spacing-10)'
            }}>
                <h1 style={{
                    fontSize: 'var(--font-size-3xl)',
                    fontWeight: 'var(--font-weight-extrabold)',
                    color: 'var(--color-secondary)',
                    marginBottom: 'var(--spacing-2)'
                }}>
                    KRYPTIC <span style={{ color: 'var(--color-primary)' }}>LAB</span>
                </h1>
                <p style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-gray-500)'
                }}>
                    Welcome back! Sign in to continue.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ flex: 1 }}>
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
                            placeholder="Enter your email"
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
                            placeholder="Enter your password"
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

                <div style={{
                    textAlign: 'right',
                    marginBottom: 'var(--spacing-6)'
                }}>
                    <Link
                        to="/forgot-password"
                        style={{
                            fontSize: 'var(--font-size-sm)',
                            color: 'var(--color-primary)',
                            fontWeight: 'var(--font-weight-medium)'
                        }}
                    >
                        Forgot Password?
                    </Link>
                </div>

                <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={loading}
                >
                    Sign In
                </Button>

                {/* Divider */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-4)',
                    margin: 'var(--spacing-6) 0'
                }}>
                    <div style={{
                        flex: 1,
                        height: 1,
                        backgroundColor: 'var(--color-gray-200)'
                    }} />
                    <span style={{
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-gray-400)'
                    }}>
                        or continue with
                    </span>
                    <div style={{
                        flex: 1,
                        height: 1,
                        backgroundColor: 'var(--color-gray-200)'
                    }} />
                </div>

                {/* Social Login */}
                <div style={{
                    display: 'flex',
                    gap: 'var(--spacing-4)'
                }}>
                    <Button
                        variant="outline"
                        fullWidth
                        style={{ flex: 1 }}
                    >
                        <img
                            src="https://www.google.com/favicon.ico"
                            alt="Google"
                            style={{ width: 20, height: 20 }}
                        />
                        Google
                    </Button>
                    <Button
                        variant="outline"
                        fullWidth
                        style={{ flex: 1 }}
                    >
                        <img
                            src="https://www.apple.com/favicon.ico"
                            alt="Apple"
                            style={{ width: 20, height: 20 }}
                        />
                        Apple
                    </Button>
                </div>
            </form>

            {/* Sign Up Link */}
            <div style={{
                textAlign: 'center',
                paddingTop: 'var(--spacing-6)',
                paddingBottom: 'var(--spacing-4)'
            }}>
                <span style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-gray-500)'
                }}>
                    Don't have an account?{' '}
                    <Link
                        to="/signup"
                        style={{
                            color: 'var(--color-primary)',
                            fontWeight: 'var(--font-weight-semibold)'
                        }}
                    >
                        Sign Up
                    </Link>
                </span>
            </div>
        </div>
    );
};

export default Login;
