import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';

const Signup = () => {
    const navigate = useNavigate();
    const { attemptSignup, isAuthenticated } = useAuth();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (isAuthenticated) {
        navigate('/home');
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        const result = await attemptSignup(formData.name, formData.email, formData.password);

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
                marginTop: 'var(--spacing-8)',
                marginBottom: 'var(--spacing-8)'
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
                    Create your account to get started.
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
                    <label className="input-label">Full Name</label>
                    <div className="input-icon-wrapper">
                        <User size={20} className="input-icon" />
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                            className="input"
                            required
                        />
                    </div>
                </div>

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

                <div className="input-group" style={{ marginBottom: 'var(--spacing-4)' }}>
                    <label className="input-label">Password</label>
                    <div className="input-icon-wrapper" style={{ position: 'relative' }}>
                        <Lock size={20} className="input-icon" />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Create a password"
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

                <div className="input-group" style={{ marginBottom: 'var(--spacing-6)' }}>
                    <label className="input-label">Confirm Password</label>
                    <div className="input-icon-wrapper" style={{ position: 'relative' }}>
                        <Lock size={20} className="input-icon" />
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Confirm your password"
                            className="input"
                            style={{ paddingRight: 'var(--spacing-12)' }}
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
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
                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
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
                    Create Account
                </Button>

                {/* Terms */}
                <p style={{
                    fontSize: 'var(--font-size-xs)',
                    color: 'var(--color-gray-400)',
                    textAlign: 'center',
                    marginTop: 'var(--spacing-4)'
                }}>
                    By signing up, you agree to our{' '}
                    <Link to="/terms" style={{ color: 'var(--color-primary)' }}>
                        Terms of Service
                    </Link>
                    {' '}and{' '}
                    <Link to="/privacy" style={{ color: 'var(--color-primary)' }}>
                        Privacy Policy
                    </Link>
                </p>
            </form>

            {/* Login Link */}
            <div style={{
                textAlign: 'center',
                paddingTop: 'var(--spacing-6)',
                paddingBottom: 'var(--spacing-4)'
            }}>
                <span style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-gray-500)'
                }}>
                    Already have an account?{' '}
                    <Link
                        to="/login"
                        style={{
                            color: 'var(--color-primary)',
                            fontWeight: 'var(--font-weight-semibold)'
                        }}
                    >
                        Sign In
                    </Link>
                </span>
            </div>
        </div>
    );
};

export default Signup;
