import { Search, SlidersHorizontal } from 'lucide-react';

const SearchBar = ({
    value,
    onChange,
    placeholder = "Search...",
    onFilterClick,
    showFilter = true
}) => {
    return (
        <div className="search-bar">
            <Search size={20} className="search-bar-icon" />
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
            />
            {showFilter && (
                <button
                    className="search-bar-filter"
                    onClick={onFilterClick}
                    aria-label="Open filters"
                >
                    <SlidersHorizontal size={18} />
                </button>
            )}
        </div>
    );
};

export default SearchBar;
