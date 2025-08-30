import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from './config';

export interface Product {
  id?: string;
  name: string;
  price: number;
  unit: string;
  stock: number;
  category: string;
  description: string;
  location: string;
  farmerId: string;
  farmerName: string;
  image?: string;
  status: 'active' | 'out_of_stock';
  createdAt: Timestamp;
}

export interface Order {
  id?: string;
  productId: string;
  productName: string;
  farmerId: string;
  buyerId: string;
  buyerName: string;
  quantity: number;
  totalAmount: number;
  status: 'pending' | 'processing' | 'shipped' | 'completed' | 'cancelled';
  createdAt: Timestamp;
}

export const addProduct = async (product: Omit<Product, 'id' | 'createdAt'>) => {
  const docRef = await addDoc(collection(db, 'products'), {
    ...product,
    createdAt: Timestamp.now()
  });
  return docRef.id;
};

export const getProducts = async (farmerId?: string) => {
  const q = farmerId 
    ? query(collection(db, 'products'), where('farmerId', '==', farmerId))
    : query(collection(db, 'products'), where('status', '==', 'active'));
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
};

export const updateProduct = async (productId: string, updates: Partial<Product>) => {
  await updateDoc(doc(db, 'products', productId), updates);
};

export const deleteProduct = async (productId: string) => {
  await deleteDoc(doc(db, 'products', productId));
};

export const createOrder = async (order: Omit<Order, 'id' | 'createdAt'>) => {
  const docRef = await addDoc(collection(db, 'orders'), {
    ...order,
    createdAt: Timestamp.now()
  });
  return docRef.id;
};

export const getOrders = async (userId: string, userType: 'farmer' | 'buyer') => {
  const field = userType === 'farmer' ? 'farmerId' : 'buyerId';
  const q = query(
    collection(db, 'orders'), 
    where(field, '==', userId),
    orderBy('createdAt', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order));
};