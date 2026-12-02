import { Link } from 'react-router';

import './CartSummary.css';

const CartSummary = ({ totalItems, totalPrice, onClear }) => {
  return (
    <aside className='cart-summary'>
      <h2 className='cart-summary-title'>Resumen</h2>

      <p className='cart-summary-row'>
        <span>Productos ({totalItems})</span>
        <span>{`$${totalPrice}`}</span>
      </p>
      <p className='cart-summary-row cart-summary-total'>
        <span>Total</span>
        <span>{`$${totalPrice}`}</span>
      </p>

      <Link to='/checkout' className='cart-summary-checkout'>
        Finalizar compra
      </Link>

      <button type='button' className='cart-summary-clear' onClick={onClear}>
        Vaciar carrito
      </button>
    </aside>
  );
};

export default CartSummary;
