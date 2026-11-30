import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../../firebase/config';

const mapDoc = (snapshot) => ({ id: snapshot.id, ...snapshot.data() });

export const getProducts = async (categoryId) => {
  console.log('Antes de los productos');
  const productsQuery = categoryId
    ? query(collection(db, 'products'), where('categoryId', '==', categoryId))
    : collection(db, 'products');

  try {
    const snapshot = await getDocs(productsQuery);

    console.log('Docs: ', snapshot);
    return snapshot.docs.map(mapDoc);
  } catch (error) {
    console.log(error);
    throw new Error(`No pudimos cargar los productos: ${error.message}`);
  }
};

export const getProductById = async (productId) => {
  let snapshot;

  try {
    snapshot = await getDoc(doc(db, 'products', productId));
  } catch (error) {
    console.log(error);
    throw new Error('No pudimos cargar el producto');
  }

  if (!snapshot.exists()) {
    throw new Error('Producto no encontrado');
  }

  return mapDoc(snapshot);
};
