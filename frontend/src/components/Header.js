import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { getTotalItems, orderStep } = useCart();

  const isMenuPage = location.pathname === '/';
  const isCartPage = location.pathname === '/cart';
  const isCheckoutPage = location.pathname === '/checkout';

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          {!isMenuPage && (
            <button
              className="back-button"
              onClick={() => navigate(-1)}
              aria-label="뒤로 가기"
            >
              ← 뒤로
            </button>
          )}
          <h1 className="logo" onClick={() => navigate('/')}>
            🍦 BASKIN ROBBINS 31
          </h1>
        </div>

        <div className="header-right">
          {isMenuPage && (
            <button
              className="cart-button"
              onClick={() => navigate('/cart')}
              aria-label="장바구니"
            >
              🛒 장바구니 ({getTotalItems()})
            </button>
          )}
        </div>
      </div>

      {/* Order Steps Indicator */}
      {(isMenuPage || isCartPage || isCheckoutPage) && (
        <div className="order-steps">
          <div className={`step ${isMenuPage ? 'active' : 'completed'}`}>
            <span className="step-number">1</span>
            <span className="step-label">메뉴 선택</span>
          </div>
          <div className="step-divider"></div>
          <div className={`step ${isCartPage ? 'active' : isCheckoutPage ? 'completed' : ''}`}>
            <span className="step-number">2</span>
            <span className="step-label">장바구니</span>
          </div>
          <div className="step-divider"></div>
          <div className={`step ${isCheckoutPage ? 'active' : ''}`}>
            <span className="step-number">3</span>
            <span className="step-label">주문 완료</span>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
