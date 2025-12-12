import { createContext, useContext, useReducer, useEffect } from 'react';

const WishlistContext = createContext();

const wishlistReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_ITEM':
            if (state.items.some(item => item.id === action.payload.id)) {
                return state;
            }
            return {
                ...state,
                items: [...state.items, action.payload]
            };

        case 'REMOVE_ITEM':
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload)
            };

        case 'CLEAR_WISHLIST':
            return { ...state, items: [] };

        case 'LOAD_WISHLIST':
            return { ...state, items: action.payload };

        default:
            return state;
    }
};

export const WishlistProvider = ({ children }) => {
    const [state, dispatch] = useReducer(wishlistReducer, { items: [] });

    // Load wishlist from localStorage on mount
    useEffect(() => {
        const savedWishlist = localStorage.getItem('kryptic_wishlist');
        if (savedWishlist) {
            try {
                const parsedWishlist = JSON.parse(savedWishlist);
                dispatch({ type: 'LOAD_WISHLIST', payload: parsedWishlist });
            } catch (e) {
                console.error('Error loading wishlist:', e);
            }
        }
    }, []);

    // Save wishlist to localStorage on changes
    useEffect(() => {
        localStorage.setItem('kryptic_wishlist', JSON.stringify(state.items));
    }, [state.items]);

    const addToWishlist = (product) => {
        dispatch({
            type: 'ADD_ITEM',
            payload: {
                id: product.id,
                name: product.name,
                price: product.price,
                originalPrice: product.originalPrice,
                image: product.image,
                rating: product.rating,
                reviews: product.reviews
            }
        });
    };

    const removeFromWishlist = (productId) => {
        dispatch({ type: 'REMOVE_ITEM', payload: productId });
    };

    const isInWishlist = (productId) => {
        return state.items.some(item => item.id === productId);
    };

    const clearWishlist = () => {
        dispatch({ type: 'CLEAR_WISHLIST' });
    };

    const toggleWishlist = (product) => {
        if (isInWishlist(product.id)) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    };

    return (
        <WishlistContext.Provider value={{
            items: state.items,
            addToWishlist,
            removeFromWishlist,
            isInWishlist,
            clearWishlist,
            toggleWishlist,
            wishlistCount: state.items.length
        }}>
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => {
    const context = useContext(WishlistContext);
    if (!context) {
        throw new Error('useWishlist must be used within a WishlistProvider');
    }
    return context;
};
