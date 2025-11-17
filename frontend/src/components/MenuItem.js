import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import './MenuItem.css';

const MenuItem = ({ item }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(null);
  const [showSizeSelector, setShowSizeSelector] = useState(false);

  const isIceCream = item.category === 'iceCream';
  const isCake = item.category === 'cake';

  const handleAddToCart = () => {
    if (isIceCream && !selectedSize) {
      setShowSizeSelector(true);
      return;
    }

    const cartItem = {
      id: item.id,
      name: item.name,
      category: item.category,
      image: item.image,
      price: isIceCream ? item.prices[selectedSize] : (item.price || 0),
      selectedSize: isIceCream ? selectedSize : null
    };

    addToCart(cartItem);
    setShowSizeSelector(false);
    setSelectedSize(null);

    // Show feedback
    const button = document.querySelector(`[data-item-id="${item.id}"]`);
    if (button) {
      button.textContent = '✓ 추가됨!';
      setTimeout(() => {
        button.textContent = '🛒 담기';
      }, 1000);
    }
  };

  const selectSize = (size) => {
    setSelectedSize(size);
    const cartItem = {
      id: item.id,
      name: item.name,
      category: item.category,
      image: item.image,
      price: item.prices[size],
      selectedSize: size
    };
    addToCart(cartItem);
    setShowSizeSelector(false);
    setSelectedSize(null);
  };

  const getSizeLabel = (size) => {
    const labels = {
      single: '싱글',
      double: '더블',
      pint: '파인트',
      quarter: '쿼터',
      halfGallon: '하프갤런'
    };
    return labels[size] || size;
  };

  return (
    <div className="menu-item">
      <div className="item-image">{item.image}</div>
      <div className="item-info">
        <h3 className="item-name">{item.name}</h3>
        <p className="item-description">{item.description}</p>

        {isIceCream ? (
          <>
            <div className="price-range">
              ₩{item.prices.single.toLocaleString()} ~
            </div>
            {showSizeSelector && (
              <div className="size-selector">
                {Object.keys(item.prices).map(size => (
                  <button
                    key={size}
                    className="size-option"
                    onClick={() => selectSize(size)}
                  >
                    <span className="size-label">{getSizeLabel(size)}</span>
                    <span className="size-price">
                      ₩{item.prices[size].toLocaleString()}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="item-price">₩{item.price.toLocaleString()}</div>
        )}

        <button
          className="add-to-cart-button"
          onClick={handleAddToCart}
          data-item-id={item.id}
        >
          🛒 담기
        </button>
      </div>
    </div>
  );
};

export default MenuItem;
