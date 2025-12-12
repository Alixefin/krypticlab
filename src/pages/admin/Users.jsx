import { Users as UsersIcon, Search, Mail, Calendar } from 'lucide-react';
import { mockUsers } from '../../data/mockProducts';
import { formatDate } from '../../utils/formatCurrency';
import { useState } from 'react';

const Users = () => {
    const [searchQuery, setSearchQuery] = useState('');

    const filteredUsers = mockUsers.filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div>
            {/* Page Header */}
            <div style={{ marginBottom: 'var(--spacing-6)' }}>
                <h1 style={{
                    fontSize: 'var(--font-size-2xl)',
                    fontWeight: 'var(--font-weight-bold)',
                    marginBottom: 'var(--spacing-1)'
                }}>
                    Customers
                </h1>
                <p style={{ color: 'var(--color-gray-500)' }}>
                    View and manage registered customers
                </p>
            </div>

            {/* Search */}
            <div style={{
                marginBottom: 'var(--spacing-6)',
                position: 'relative',
                maxWidth: 400
            }}>
                <Search
                    size={20}
                    style={{
                        position: 'absolute',
                        left: 'var(--spacing-3)',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        color: 'var(--color-gray-400)'
                    }}
                />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search customers..."
                    className="input"
                    style={{ paddingLeft: 'var(--spacing-10)' }}
                />
            </div>

            {/* Users Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'var(--spacing-4)'
            }}>
                {filteredUsers.map(user => (
                    <div
                        key={user.id}
                        style={{
                            backgroundColor: 'var(--color-white)',
                            borderRadius: 'var(--radius-xl)',
                            padding: 'var(--spacing-4)',
                            boxShadow: 'var(--shadow-sm)'
                        }}
                    >
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-3)',
                            marginBottom: 'var(--spacing-3)'
                        }}>
                            <img
                                src={user.avatar}
                                alt={user.name}
                                style={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: 'var(--radius-full)',
                                    objectFit: 'cover'
                                }}
                            />
                            <div>
                                <p style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                                    {user.name}
                                </p>
                                <p style={{
                                    fontSize: 'var(--font-size-xs)',
                                    color: 'var(--color-gray-500)'
                                }}>
                                    Customer
                                </p>
                            </div>
                        </div>

                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--spacing-2)'
                        }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-2)',
                                fontSize: 'var(--font-size-sm)',
                                color: 'var(--color-gray-600)'
                            }}>
                                <Mail size={16} color="var(--color-gray-400)" />
                                {user.email}
                            </div>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-2)',
                                fontSize: 'var(--font-size-sm)',
                                color: 'var(--color-gray-600)'
                            }}>
                                <Calendar size={16} color="var(--color-gray-400)" />
                                Joined {formatDate(user.joinedAt)}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredUsers.length === 0 && (
                <div style={{
                    textAlign: 'center',
                    padding: 'var(--spacing-12)',
                    color: 'var(--color-gray-400)'
                }}>
                    <UsersIcon size={48} style={{ marginBottom: 'var(--spacing-4)' }} />
                    <p>No customers found</p>
                </div>
            )}
        </div>
    );
};

export default Users;
