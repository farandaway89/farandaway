import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './OrderComplete.css';

const OrderComplete = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { resetOrder } = useCart();
  const { orderNumber, totalAmount } = location.state || {};

  useEffect(() => {
    // Auto redirect after 30 seconds
    const timer = setTimeout(() => {
      handleNewOrder();
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  const handleNewOrder = () => {
    resetOrder();
    navigate('/');
  };

  if (!orderNumber) {
    return (
      <div className="order-complete-container">
        <div className="no-order">
          <h2>주문 정보가 없습니다</h2>
          <button onClick={() => navigate('/')}>처음으로</button>
        </div>
      </div>
    );
  }

  return (
    <div className="order-complete-container">
      <div className="order-complete-content">
        <div className="success-animation">
          <div className="checkmark">✓</div>
        </div>

        <h2 className="complete-title">주문이 완료되었습니다!</h2>

        <div className="order-info">
          <div className="order-number-section">
            <p className="order-number-label">주문 번호</p>
            <p className="order-number">{orderNumber}</p>
          </div>

          <div className="order-details">
            <div className="detail-row">
              <span>결제 금액</span>
              <span className="amount">₩{totalAmount?.toLocaleString()}</span>
            </div>
            <div className="detail-row">
              <span>주문 시간</span>
              <span>{new Date().toLocaleString('ko-KR')}</span>
            </div>
          </div>

          <div className="pickup-notice">
            <div className="notice-icon">🍦</div>
            <h3>픽업 안내</h3>
            <p>주문하신 제품은 3-5분 후 픽업 가능합니다.</p>
            <p>카운터에서 주문 번호를 말씀해주세요.</p>
          </div>
        </div>

        <div className="complete-actions">
          <button className="new-order-button" onClick={handleNewOrder}>
            새 주문하기
          </button>
        </div>

        <div className="thank-you">
          <p>🎉 베스킨라빈스를 이용해주셔서 감사합니다! 🎉</p>
        </div>
      </div>
    </div>
  );
};

export default OrderComplete;
