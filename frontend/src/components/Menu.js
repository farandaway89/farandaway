import React, { useState, useEffect } from 'react';
import axios from 'axios';
import MenuItem from './MenuItem';
import './Menu.css';

const Menu = () => {
  const [menuData, setMenuData] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMenuData();
  }, []);

  const fetchMenuData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/menu');
      setMenuData(response.data.data);
      setError(null);
    } catch (err) {
      setError('메뉴를 불러오는데 실패했습니다.');
      console.error('Error fetching menu:', err);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', name: '전체', icon: '🍦' },
    { id: 'iceCreams', name: '아이스크림', icon: '🍨' },
    { id: 'cakes', name: '케이크', icon: '🎂' },
    { id: 'drinks', name: '음료', icon: '🥤' },
    { id: 'toppings', name: '토핑', icon: '🍫' }
  ];

  const getFilteredItems = () => {
    if (!menuData) return [];

    let items = [];

    if (selectedCategory === 'all') {
      items = [
        ...menuData.iceCreams,
        ...menuData.cakes,
        ...menuData.drinks,
        ...menuData.toppings
      ];
    } else {
      items = menuData[selectedCategory] || [];
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        item =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
      );
    }

    return items;
  };

  if (loading) {
    return (
      <div className="menu-container">
        <div className="loading">로딩 중... 🍦</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="menu-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  const filteredItems = getFilteredItems();

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h2 className="menu-title">메뉴 선택</h2>

        {/* Search Bar */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 메뉴 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-button ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <span className="category-icon">{category.icon}</span>
              <span className="category-name">{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      <div className="menu-grid">
        {filteredItems.length === 0 ? (
          <div className="no-results">
            검색 결과가 없습니다.
          </div>
        ) : (
          filteredItems.map(item => (
            <MenuItem key={`${item.id}-${item.category}`} item={item} />
          ))
        )}
      </div>

      {/* Menu Stats */}
      <div className="menu-stats">
        총 {filteredItems.length}개의 메뉴
      </div>
    </div>
  );
};

export default Menu;
