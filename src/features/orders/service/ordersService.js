import { serverTimestamp, addDoc, collection } from 'firebase/firestore';
import { db } from '../../../firebase';

export const createOrder = async ({ user, buyer, cart, total }) => {
  const order = {
    user: { uid: user.uid, email: user.email },
    buyer,
    items: cart.map(({ id, title, price, quantity }) => ({ id, title, price, quantity })),
    total,
    status: 'generated',
    createdAt: serverTimestamp(),
  };

  try {
    const docRef = await addDoc(collection(db, 'orders'), order);
    return docRef.id;
  } catch (error) {
    console.error('Error creating order:', error);
    throw new Error('No pudimos registrar tu compra. Intenta nuevamente');
  }
};
