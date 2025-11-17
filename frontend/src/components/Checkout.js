import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getTotalAmount, clearCart } = useCart();
  const [orderNumber, setOrderNumber] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async (paymentMethod) => {
    if (cart.length === 0) {
      alert('장바구니가 비어있습니다.');
      navigate('/cart');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Submit order to backend
      const orderData = {
        items: cart,
        totalAmount: getTotalAmount(),
        customerInfo: {
          paymentMethod,
          orderTime: new Date().toISOString()
        }
      };

      const response = await axios.post('/api/orders', orderData);

      if (response.data.success) {
        const orderNumber = response.data.data.orderId;
        setOrderNumber(orderNumber);
        clearCart();
        navigate('/complete', { state: { orderNumber, totalAmount: getTotalAmount() } });
      } else {
        throw new Error('주문 처리 실패');
      }
    } catch (error) {
      console.error('Order error:', error);
      alert('주문 처리 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout-container">
        <div className="empty-checkout">
          <h2>장바구니가 비어있습니다</h2>
          <button onClick={() => navigate('/')}>메뉴로 돌아가기</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-container">
      <div className="checkout-content">
        <h2 className="checkout-title">결제하기</h2>

        <div className="order-summary">
          <h3>주문 내역</h3>
          <div className="order-items">
            {cart.map((item, index) => (
              <div key={`${item.id}-${item.selectedSize}-${index}`} className="order-item">
                <span className="order-item-name">
                  {item.image} {item.name}
                  {item.selectedSize && ` (${item.selectedSize})`}
                </span>
                <span className="order-item-quantity">x{item.quantity}</span>
                <span className="order-item-price">
                  ₩{(item.price * item.quantity).toLocaleString()}
                </span>
              </div>
            ))}
          </div>

          <div className="order-total">
            <span>총 결제 금액</span>
            <span className="total-amount">₩{getTotalAmount().toLocaleString()}</span>
          </div>
        </div>

        <div className="payment-methods">
          <h3>결제 방법 선택</h3>
          <div className="payment-buttons">
            <button
              className="payment-button card"
              onClick={() => handlePayment('card')}
              disabled={isProcessing}
            >
              <span className="payment-icon">💳</span>
              <span>카드 결제</span>
            </button>
            <button
              className="payment-button cash"
              onClick={() => handlePayment('cash')}
              disabled={isProcessing}
            >
              <span className="payment-icon">💵</span>
              <span>현금 결제</span>
            </button>
            <button
              className="payment-button mobile"
              onClick={() => handlePayment('mobile')}
              disabled={isProcessing}
            >
              <span className="payment-icon">📱</span>
              <span>모바일 결제</span>
            </button>
          </div>
        </div>

        {isProcessing && (
          <div className="processing-overlay">
            <div className="processing-message">
              <div className="spinner">🍦</div>
              <p>결제 처리 중...</p>
            </div>
          </div>
        )}

        <button className="back-button-checkout" onClick={() => navigate('/cart')}>
          장바구니로 돌아가기
        </button>
      </div>
    </div>
  );
};

export default Checkout;
