import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Eye, EyeOff, Package } from 'lucide-react';
import { products as initialProducts } from '../../data/mockProducts';
import { formatCurrency } from '../../utils/formatCurrency';
import Button from '../../components/common/Button';

const Products = () => {
    const [products, setProducts] = useState(initialProducts);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const categories = ['all', 'men', 'women', 'kids', 'accessories'];

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const toggleProductStatus = (productId) => {
        setProducts(products.map(p =>
            p.id === productId ? { ...p, inStock: !p.inStock } : p
        ));
    };

    const deleteProduct = (productId) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            setProducts(products.filter(p => p.id !== productId));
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
                        Products
                    </h1>
                    <p style={{ color: 'var(--color-gray-500)' }}>
                        Manage your product inventory
                    </p>
                </div>
                <Button
                    onClick={() => {
                        setEditingProduct(null);
                        setShowModal(true);
                    }}
                    icon={<Plus size={20} />}
                >
                    Add Product
                </Button>
            </div>

            {/* Filters */}
            <div style={{
                display: 'flex',
                gap: 'var(--spacing-4)',
                marginBottom: 'var(--spacing-6)',
                flexWrap: 'wrap'
            }}>
                {/* Search */}
                <div style={{
                    flex: 1,
                    minWidth: 250,
                    position: 'relative'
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
                        placeholder="Search products..."
                        className="input"
                        style={{ paddingLeft: 'var(--spacing-10)' }}
                    />
                </div>

                {/* Category Filter */}
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="input"
                    style={{ width: 'auto', cursor: 'pointer' }}
                >
                    {categories.map(cat => (
                        <option key={cat} value={cat}>
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            {/* Products Table */}
            <div className="table-container">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map(product => (
                            <tr key={product.id}>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            style={{
                                                width: 48,
                                                height: 48,
                                                borderRadius: 'var(--radius-md)',
                                                objectFit: 'cover'
                                            }}
                                        />
                                        <div>
                                            <p style={{ fontWeight: 'var(--font-weight-medium)' }}>
                                                {product.name}
                                            </p>
                                            <p style={{
                                                fontSize: 'var(--font-size-xs)',
                                                color: 'var(--color-gray-500)'
                                            }}>
                                                {product.brand}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ textTransform: 'capitalize' }}>
                                    {product.category}
                                </td>
                                <td style={{ fontWeight: 'var(--font-weight-semibold)' }}>
                                    {formatCurrency(product.price)}
                                </td>
                                <td>
                                    <span style={{
                                        padding: 'var(--spacing-1) var(--spacing-2)',
                                        borderRadius: 'var(--radius-md)',
                                        fontSize: 'var(--font-size-xs)',
                                        fontWeight: 'var(--font-weight-medium)',
                                        backgroundColor: product.stockQuantity < 10
                                            ? 'var(--color-warning-light)'
                                            : 'var(--color-success-light)',
                                        color: product.stockQuantity < 10
                                            ? 'var(--color-warning)'
                                            : 'var(--color-success)'
                                    }}>
                                        {product.stockQuantity} units
                                    </span>
                                </td>
                                <td>
                                    <button
                                        onClick={() => toggleProductStatus(product.id)}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 'var(--spacing-1)',
                                            padding: 'var(--spacing-1) var(--spacing-2)',
                                            borderRadius: 'var(--radius-full)',
                                            border: 'none',
                                            cursor: 'pointer',
                                            fontSize: 'var(--font-size-xs)',
                                            fontWeight: 'var(--font-weight-medium)',
                                            backgroundColor: product.inStock
                                                ? 'var(--color-success-light)'
                                                : 'var(--color-gray-100)',
                                            color: product.inStock
                                                ? 'var(--color-success)'
                                                : 'var(--color-gray-500)'
                                        }}
                                    >
                                        {product.inStock ? <Eye size={14} /> : <EyeOff size={14} />}
                                        {product.inStock ? 'Active' : 'Hidden'}
                                    </button>
                                </td>
                                <td>
                                    <div style={{ display: 'flex', gap: 'var(--spacing-2)' }}>
                                        <button
                                            onClick={() => {
                                                setEditingProduct(product);
                                                setShowModal(true);
                                            }}
                                            style={{
                                                width: 32,
                                                height: 32,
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
                                            onClick={() => deleteProduct(product.id)}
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
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {filteredProducts.length === 0 && (
                    <div style={{
                        padding: 'var(--spacing-12)',
                        textAlign: 'center',
                        color: 'var(--color-gray-400)'
                    }}>
                        <Package size={48} style={{ marginBottom: 'var(--spacing-4)' }} />
                        <p>No products found</p>
                    </div>
                )}
            </div>

            {/* Add/Edit Modal Placeholder */}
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
                        width: '100%',
                        maxHeight: '90vh',
                        overflowY: 'auto'
                    }}>
                        <h2 style={{
                            fontSize: 'var(--font-size-xl)',
                            fontWeight: 'var(--font-weight-bold)',
                            marginBottom: 'var(--spacing-4)'
                        }}>
                            {editingProduct ? 'Edit Product' : 'Add New Product'}
                        </h2>

                        <p style={{
                            color: 'var(--color-gray-500)',
                            marginBottom: 'var(--spacing-4)'
                        }}>
                            Product form will be implemented with backend integration.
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
                                {editingProduct ? 'Save Changes' : 'Add Product'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
