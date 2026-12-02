import { useState } from 'react';
import { Link, Navigate } from 'react-router';

import { useAuth } from './../../features/auth/hooks/useAuth';
import { useCartContext } from './../../features/cart/hooks/useCartContext';

import Section from './../../shared/components/Section/Section';

import './CheckoutPage.css';

const CheckoutPage = () => {
  const { user } = useAuth();
  const { cart, totalPrice, clear } = useCartContext();

  const [orderId, setOrderId] = useState(null);

  if (orderId) {
    return (
      <Section title='Compra registrada!'>
        <div className='checkout-success'>
          <p>Gracias por tu compra. Tu numero de orden es:</p>
          <p className='checkout-success-id'>{orderId}</p>
          <Link to='/' className='checkout-success-link'>
            Seguir comprando
          </Link>
        </div>
      </Section>
    );
  }

  if (cart.length === 0) return <Navigate to='/cart' replace />;

  return (
    <Section title='Finalizar compra'>
      <div className='checkout'>
        <aside className='checkout-summary'>
          <h2 className='checkout-summary-title'>Tu pedido</h2>
          <ul className='checkout-summary-list'>
            {cart.map((item) => (
              <li key={item.id} className='checkout-summary-row'>
                <span>
                  {item.quantity} x {item.title}
                </span>
                <span>${item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <p className='checkout-summary-row checkout-summary-total'>
            <span>Total</span>
            <span>${totalPrice}</span>
          </p>
          <p className='checkout-summary-user'>Comprando como {user.email}</p>
        </aside>

        {/* checkout form */}
      </div>
    </Section>
  );
};

export default CheckoutPage;
