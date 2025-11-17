import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, getTotalAmount, getTotalItems } = useCart();

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('장바구니가 비어있습니다.');
      return;
    }
    navigate('/checkout');
  };

  const getSizeLabel = (size) => {
    const labels = {
      single: '싱글',
      double: '더블',
      pint: '파인트',
      quarter: '쿼터',
      halfGallon: '하프갤런'
    };
    return labels[size] || '';
  };

  return (
    <div className="cart-container">
      <div className="cart-content">
        <h2 className="cart-title">장바구니</h2>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-icon">🛒</div>
            <p>장바구니가 비어있습니다.</p>
            <button className="continue-shopping" onClick={() => navigate('/')}>
              메뉴 보러가기
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item, index) => (
                <div key={`${item.id}-${item.selectedSize}-${index}`} className="cart-item">
                  <div className="cart-item-image">{item.image}</div>
                  <div className="cart-item-details">
                    <h4 className="cart-item-name">
                      {item.name}
                      {item.selectedSize && (
                        <span className="cart-item-size"> ({getSizeLabel(item.selectedSize)})</span>
                      )}
                    </h4>
                    <p className="cart-item-price">₩{item.price.toLocaleString()}</p>
                  </div>

                  <div className="cart-item-controls">
                    <div className="quantity-control">
                      <button
                        className="quantity-button"
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                        aria-label="수량 감소"
                      >
                        −
                      </button>
                      <span className="quantity-display">{item.quantity}</span>
                      <button
                        className="quantity-button"
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                        aria-label="수량 증가"
                      >
                        +
                      </button>
                    </div>

                    <div className="cart-item-total">
                      ₩{(item.price * item.quantity).toLocaleString()}
                    </div>

                    <button
                      className="remove-button"
                      onClick={() => removeFromCart(item.id, item.selectedSize)}
                      aria-label="삭제"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>총 상품 개수</span>
                <span>{getTotalItems()}개</span>
              </div>
              <div className="summary-row total">
                <span>총 결제 금액</span>
                <span className="total-amount">₩{getTotalAmount().toLocaleString()}</span>
              </div>
            </div>

            <div className="cart-actions">
              <button className="continue-shopping-button" onClick={() => navigate('/')}>
                계속 쇼핑하기
              </button>
              <button className="checkout-button" onClick={handleCheckout}>
                주문하기
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
