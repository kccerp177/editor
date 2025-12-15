import React, { useState, useEffect, useRef } from 'react';
import { apartmentApi } from '../services/api';
import { useDebounce } from '../hooks/useDebounce';
import './AddressSearch.css';

const AddressSearch = ({ onSelectAddress }) => {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  const debouncedQuery = useDebounce(query, 300);

  // 자동완성 검색
  useEffect(() => {
    if (debouncedQuery.trim().length === 0) {
      setSearchResults([]);
      setIsDropdownOpen(false);
      return;
    }

    setIsLoading(true);
    apartmentApi.searchAddress(debouncedQuery)
      .then(function(results) {
        setSearchResults(results);
        setIsDropdownOpen(results.length > 0);
        setSelectedIndex(-1);
        setIsLoading(false);
      })
      .catch(function(error) {
        console.error('Search failed:', error);
        setSearchResults([]);
        setIsLoading(false);
      });
  }, [debouncedQuery]);

  // 외부 클릭 감지
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        inputRef.current &&
        !inputRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSelectResult = (result) => {
    setQuery(result.displayText);
    setIsDropdownOpen(false);
    onSelectAddress(result.id);
  };

  const handleKeyDown = (e) => {
    if (!isDropdownOpen || searchResults.length === 0) {
      if (e.key === 'Enter' && query.trim()) {
        // 엔터 입력 시 첫 번째 결과 선택
        if (searchResults.length > 0) {
          handleSelectResult(searchResults[0]);
        }
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < searchResults.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSelectResult(searchResults[selectedIndex]);
        } else if (searchResults.length > 0) {
          handleSelectResult(searchResults[0]);
        }
        break;
      case 'Escape':
        setIsDropdownOpen(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const handleSearchClick = () => {
    if (searchResults.length > 0) {
      handleSelectResult(searchResults[0]);
    }
  };

  return (
    <div className="address-search">
      <div className="search-input-wrapper">
        <input
          ref={inputRef}
          type="text"
          className="search-input"
          placeholder="주소 또는 아파트명을 입력하세요"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (searchResults.length > 0) {
              setIsDropdownOpen(true);
            }
          }}
        />
        <button
          className="search-button"
          onClick={handleSearchClick}
          disabled={searchResults.length === 0}
        >
          검색
        </button>
      </div>

      {isDropdownOpen && (
        <div ref={dropdownRef} className="search-dropdown">
          {isLoading ? (
            <div className="dropdown-item loading">검색 중...</div>
          ) : (
            searchResults.map((result, index) => (
              <div
                key={result.id}
                className={`dropdown-item ${
                  index === selectedIndex ? 'selected' : ''
                }`}
                onClick={() => handleSelectResult(result)}
                onMouseEnter={() => setSelectedIndex(index)}
              >
                <div className="complex-name">{result.complexName}</div>
                <div className="address-text">{result.roadAddress}</div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AddressSearch;
