import { useState } from 'react';
import { Plus, Edit, Trash2, Calendar, Tag, Image } from 'lucide-react';
import { promotions as initialPromotions } from '../../data/mockProducts';
import Button from '../../components/common/Button';

const Promotions = () => {
    const [promotions, setPromotions] = useState(initialPromotions);
    const [showModal, setShowModal] = useState(false);

    const deletePromotion = (promoId) => {
        if (window.confirm('Delete this promotion?')) {
            setPromotions(promotions.filter(p => p.id !== promoId));
        }
    };

    return (
        <div>
            {/* Page Header */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 'var(--spacing-6)',
                flexWrap: 'wrap',
                gap: 'var(--spacing-4)'
            }}>
                <div>
                    <h1 style={{
                        fontSize: 'var(--font-size-2xl)',
                        fontWeight: 'var(--font-weight-bold)',
                        marginBottom: 'var(--spacing-1)'
                    }}>
                        Promotions
                    </h1>
                    <p style={{ color: 'var(--color-gray-500)' }}>
                        Manage promotional banners and discount codes
                    </p>
                </div>
                <Button
                    onClick={() => setShowModal(true)}
                    icon={<Plus size={20} />}
                >
                    Create Promotion
                </Button>
            </div>

            {/* Active Promotions */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: 'var(--spacing-4)',
                marginBottom: 'var(--spacing-8)'
            }}>
                {promotions.map(promo => (
                    <div
                        key={promo.id}
                        style={{
                            backgroundColor: 'var(--color-white)',
                            borderRadius: 'var(--radius-xl)',
                            overflow: 'hidden',
                            boxShadow: 'var(--shadow-sm)'
                        }}
                    >
                        {/* Banner Preview */}
                        <div style={{
                            height: 140,
                            background: `linear-gradient(135deg, ${promo.bgColor}, ${promo.bgColor}dd)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: 'var(--spacing-4)',
                            color: 'white'
                        }}>
                            <div>
                                <p style={{ fontSize: 'var(--font-size-sm)', opacity: 0.9 }}>
                                    {promo.subtitle}
                                </p>
                                <p style={{
                                    fontSize: 'var(--font-size-3xl)',
                                    fontWeight: 'var(--font-weight-bold)'
                                }}>
                                    {promo.discount}
                                </p>
                                <p style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                                    {promo.title}
                                </p>
                            </div>
                            <div style={{
                                width: 80,
                                height: 80,
                                borderRadius: 'var(--radius-lg)',
                                overflow: 'hidden',
                                backgroundColor: 'rgba(255,255,255,0.2)'
                            }}>
                                <img
                                    src={promo.image}
                                    alt={promo.title}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover'
                                    }}
                                />
                            </div>
                        </div>

                        {/* Actions */}
                        <div style={{
                            padding: 'var(--spacing-4)',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <span style={{
                                padding: 'var(--spacing-1) var(--spacing-3)',
                                borderRadius: 'var(--radius-full)',
                                backgroundColor: 'var(--color-success-light)',
                                color: 'var(--color-success)',
                                fontSize: 'var(--font-size-xs)',
                                fontWeight: 'var(--font-weight-semibold)'
                            }}>
                                Active
                            </span>

                            <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
                                <button
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: 'var(--radius-md)',
                                        backgroundColor: 'var(--color-info-light)',
                                        color: 'var(--color-info)',
                                        border: 'none',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <Edit size={16} />
                                </button>
                                <button
                                    onClick={() => deletePromotion(promo.id)}
                                    style={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: 'var(--radius-md)',
                                        backgroundColor: 'var(--color-danger-light)',
                                        color: 'var(--color-danger)',
                                        border: 'none',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Discount Codes Section */}
            <div style={{
                backgroundColor: 'var(--color-white)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--spacing-6)',
                boxShadow: 'var(--shadow-sm)'
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 'var(--spacing-4)'
                }}>
                    <h3 style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                        Discount Codes
                    </h3>
                    <Button variant="outline" size="sm" icon={<Tag size={16} />}>
                        Add Code
                    </Button>
                </div>

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--spacing-3)'
                }}>
                    {[
                        { code: 'KRYPTIC10', discount: '10%', uses: 45, maxUses: 100 },
                        { code: 'KRYPTIC20', discount: '20%', uses: 12, maxUses: 50 },
                        { code: 'WELCOME', discount: '15%', uses: 89, maxUses: null }
                    ].map(code => (
                        <div
                            key={code.code}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: 'var(--spacing-3)',
                                backgroundColor: 'var(--color-gray-50)',
                                borderRadius: 'var(--radius-lg)'
                            }}
                        >
                            <div>
                                <p style={{
                                    fontWeight: 'var(--font-weight-semibold)',
                                    fontFamily: 'monospace'
                                }}>
                                    {code.code}
                                </p>
                                <p style={{
                                    fontSize: 'var(--font-size-xs)',
                                    color: 'var(--color-gray-500)'
                                }}>
                                    {code.discount} off • {code.uses}{code.maxUses ? `/${code.maxUses}` : ''} uses
                                </p>
                            </div>
                            <button
                                style={{
                                    width: 32,
                                    height: 32,
                                    borderRadius: 'var(--radius-md)',
                                    backgroundColor: 'var(--color-danger-light)',
                                    color: 'var(--color-danger)',
                                    border: 'none',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Create Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 300,
                    padding: 'var(--spacing-4)'
                }}>
                    <div style={{
                        backgroundColor: 'white',
                        borderRadius: 'var(--radius-xl)',
                        padding: 'var(--spacing-6)',
                        maxWidth: 500,
                        width: '100%'
                    }}>
                        <h2 style={{
                            fontSize: 'var(--font-size-xl)',
                            fontWeight: 'var(--font-weight-bold)',
                            marginBottom: 'var(--spacing-4)'
                        }}>
                            Create Promotion
                        </h2>

                        <p style={{
                            color: 'var(--color-gray-500)',
                            marginBottom: 'var(--spacing-4)'
                        }}>
                            Promotion creation form will be implemented with backend integration.
                        </p>

                        <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
                            <Button
                                variant="outline"
                                onClick={() => setShowModal(false)}
                                style={{ flex: 1 }}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="primary"
                                onClick={() => setShowModal(false)}
                                style={{ flex: 1 }}
                            >
                                Create
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Promotions;
