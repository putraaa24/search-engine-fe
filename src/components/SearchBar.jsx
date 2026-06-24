import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/SearchBar.css';

export function SearchBar({ defaultValue = '', autoFocus = false, onSearch }) {
  const [query, setQuery] = useState(defaultValue);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    if (onSearch) {
      onSearch(trimmed);
    } else {
      navigate(`/res?q=${encodeURIComponent(trimmed)}`);
    }
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <form className="searchbar" onSubmit={handleSubmit}>
      <div className={`searchbar__field ${isFocused ? 'is-focused' : ''}`}>
        <svg
          className="searchbar__icon"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <line
            x1="16.5"
            y1="16.5"
            x2="21"
            y2="21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <input
          ref={inputRef}
          type="text"
          className="searchbar__input"
          placeholder="Cari sesuatu…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoFocus={autoFocus}
          autoComplete="off"
        />

        {query && (
          <button
            type="button"
            className="searchbar__clear"
            onClick={handleClear}
            aria-label="Hapus pencarian"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <line
                x1="6"
                y1="6"
                x2="18"
                y2="18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="18"
                y1="6"
                x2="6"
                y2="18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}

        <span className="searchbar__beam" />
      </div>

      <button type="submit" className="searchbar__submit">
        Cari
      </button>
    </form>
  );
}
