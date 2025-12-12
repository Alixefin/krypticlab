import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Button from '../../components/common/Button';

const Welcome = () => {
    const navigate = useNavigate();

    const images = [
        'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300&h=400&fit=crop',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=400&fit=crop',
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=300&h=400&fit=crop',
        'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=300&h=400&fit=crop',
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=300&h=400&fit=crop',
        'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=400&fit=crop'
    ];

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--color-secondary)'
        }}>
            {/* Image Grid */}
            <div style={{
                flex: 1,
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 'var(--spacing-2)',
                padding: 'var(--spacing-2)',
                opacity: 0.9
            }}>
                {images.map((img, index) => (
                    <div
                        key={index}
                        style={{
                            borderRadius: 'var(--radius-lg)',
                            overflow: 'hidden',
                            aspectRatio: index % 3 === 1 ? '3/4' : '3/5'
                        }}
                        className="animate-fade-in"
                    >
                        <img
                            src={img}
                            alt={`Fashion ${index + 1}`}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }}
                            loading="lazy"
                        />
                    </div>
                ))}
            </div>

            {/* Content Card */}
            <div
                style={{
                    backgroundColor: 'var(--color-secondary)',
                    borderRadius: 'var(--radius-2xl) var(--radius-2xl) 0 0',
                    padding: 'var(--spacing-8) var(--spacing-6)',
                    color: 'var(--color-white)',
                    marginTop: '-20px',
                    position: 'relative',
                    zIndex: 10
                }}
                className="animate-slide-up"
            >
                {/* Pagination Dots */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: 'var(--spacing-2)',
                    marginBottom: 'var(--spacing-6)'
                }}>
                    <div style={{
                        width: 24,
                        height: 4,
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'var(--color-primary)'
                    }} />
                    <div style={{
                        width: 8,
                        height: 4,
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'var(--color-gray-600)'
                    }} />
                    <div style={{
                        width: 8,
                        height: 4,
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'var(--color-gray-600)'
                    }} />
                </div>

                <h1 style={{
                    fontSize: 'var(--font-size-2xl)',
                    fontWeight: 'var(--font-weight-bold)',
                    textAlign: 'center',
                    marginBottom: 'var(--spacing-4)',
                    lineHeight: 'var(--line-height-tight)'
                }}>
                    Transform Your Wardrobe With Kryptic Lab's Trendy Fashion Pieces
                </h1>

                <p style={{
                    fontSize: 'var(--font-size-sm)',
                    color: 'var(--color-gray-400)',
                    textAlign: 'center',
                    marginBottom: 'var(--spacing-8)',
                    lineHeight: 'var(--line-height-relaxed)'
                }}>
                    Kryptic Lab offers a curated collection of stylish, high-quality pieces
                    inspired by Nigerian culture. From casual essentials to statement outfits.
                </p>

                <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={() => navigate('/login')}
                    icon={<ChevronRight size={20} />}
                    style={{
                        flexDirection: 'row-reverse',
                        gap: 'var(--spacing-3)'
                    }}
                >
                    Get Started
                </Button>
            </div>
        </div>
    );
};

export default Welcome;
