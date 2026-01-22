import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  updateDoc,
} from 'firebase/firestore';
import { db } from '../config/firestore';

export const getAllproducts = async () => {
  const collectionRef = collection(db, 'shop');
  const snapshot = await getDocs(collectionRef);
  console.log(snapshot);
  const products = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
  if (products.length === 0) {
    throw new Error('No products found');
  }
  return products;
};

export const getproductById = async (id) => {
  const docRef = doc(db, 'shop', id);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) {
    throw new Error('Could not find product with id ' + id);
  }
  return { id: snapshot.id, ...snapshot.data() };
};

const cleanproductData = (formValues) => {
  console.log('cleaning product data');
  const {
    quantity: quantityStr,
    price: priceStr,
    id: _,
    ...rest
  } = formValues;
  const quantity = parseInt(quantityStr);
  const price = parseInt(priceStr);
  return { quantity, price, ...rest };
};


export const updateproductById = async (id, formValues) => {
  const docRef = doc(db, 'shop', id);
  const cleanedData = cleanproductData(formValues);
  await updateDoc(docRef, cleanedData);
  return id;
};

export const deleteproductById = async (id) => {
  const docRef = doc(db, 'shop', id);
  await deleteDoc(docRef);
};

export const subscribeToproducts = (callback) => {
  console.log('Subscribing to product data');
  const collectionRef = collection(db, 'shop');
  const unsub = onSnapshot(collectionRef, (qs) => {
    console.log('A product was updated');
    const products = qs.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    callback(products);
  });
  return unsub;
};
