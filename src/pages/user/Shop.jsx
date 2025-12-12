import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { products, categories } from '../../data/mockProducts';
import ProductCard from '../../components/common/ProductCard';
import SearchBar from '../../components/common/SearchBar';
import Header from '../../components/common/Header';

const Shop = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('default');
    const [showFilters, setShowFilters] = useState(false);

    const filteredProducts = useMemo(() => {
        let filtered = [...products];

        // Category filter
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(p => p.category === selectedCategory);
        }

        // Search filter
        if (searchQuery) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.category.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Sort
        switch (sortBy) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            default:
                break;
        }

        return filtered;
    }, [selectedCategory, searchQuery, sortBy]);

    const filterOptions = [
        { label: 'Default', value: 'default' },
        { label: 'Price: Low to High', value: 'price-low' },
        { label: 'Price: High to Low', value: 'price-high' },
        { label: 'Top Rated', value: 'rating' }
    ];

    return (
        <div className="page" style={{ backgroundColor: 'var(--color-gray-50)' }}>
            <Header
                title="Shop"
                showBack
                showCart
            />

            <div className="page-content">
                {/* Search Bar */}
                <SearchBar
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder="Search products..."
                    onFilterClick={() => setShowFilters(!showFilters)}
                />

                {/* Filter Bar */}
                <div style={{
                    display: 'flex',
                    gap: 'var(--spacing-2)',
                    marginTop: 'var(--spacing-4)',
                    overflowX: 'auto',
                    paddingBottom: 'var(--spacing-2)'
                }}>
                    {filterOptions.map(option => (
                        <button
                            key={option.value}
                            onClick={() => setSortBy(option.value)}
                            style={{
                                flexShrink: 0,
                                padding: 'var(--spacing-2) var(--spacing-3)',
                                fontSize: 'var(--font-size-xs)',
                                fontWeight: 'var(--font-weight-medium)',
                                color: sortBy === option.value ? 'var(--color-white)' : 'var(--color-gray-600)',
                                backgroundColor: sortBy === option.value ? 'var(--color-secondary)' : 'var(--color-white)',
                                border: '1px solid var(--color-gray-200)',
                                borderRadius: 'var(--radius-full)',
                                cursor: 'pointer',
                                transition: 'all var(--transition-fast)'
                            }}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>

                {/* Category Icons */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-around',
                    marginTop: 'var(--spacing-6)',
                    marginBottom: 'var(--spacing-6)'
                }}>
                    {categories.slice(1).map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id === selectedCategory ? 'all' : cat.id)}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 'var(--spacing-2)',
                                padding: 'var(--spacing-3)',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{
                                width: 56,
                                height: 56,
                                borderRadius: 'var(--radius-full)',
                                backgroundColor: selectedCategory === cat.id ? 'var(--color-primary)' : 'var(--color-white)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: 'var(--shadow-sm)',
                                transition: 'all var(--transition-fast)'
                            }}>
                                <span style={{
                                    fontSize: 'var(--font-size-xl)',
                                    color: selectedCategory === cat.id ? 'var(--color-white)' : 'var(--color-gray-700)'
                                }}>
                                    {cat.id === 'men' ? '👔' : cat.id === 'women' ? '👗' : cat.id === 'kids' ? '👶' : '⌚'}
                                </span>
                            </div>
                            <span style={{
                                fontSize: 'var(--font-size-xs)',
                                color: selectedCategory === cat.id ? 'var(--color-primary)' : 'var(--color-gray-600)',
                                fontWeight: 'var(--font-weight-medium)'
                            }}>
                                {cat.name}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Results Count */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 'var(--spacing-4)'
                }}>
                    <span style={{
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-gray-500)'
                    }}>
                        {filteredProducts.length} products found
                    </span>
                </div>

                {/* Products Grid */}
                <div className="product-grid">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div style={{
                        textAlign: 'center',
                        padding: 'var(--spacing-12)',
                        color: 'var(--color-gray-400)'
                    }}>
                        <p style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--spacing-2)' }}>
                            No products found
                        </p>
                        <p style={{ fontSize: 'var(--font-size-sm)' }}>
                            Try adjusting your filters
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Shop;
