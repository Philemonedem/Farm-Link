import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  updateProfile,
  User
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from './config';

export interface UserData {
  name: string;
  email: string;
  type: 'farmer' | 'buyer';
  phone?: string;
  location?: string;
  createdAt: Date;
}

export const signUp = async (email: string, password: string, userData: Omit<UserData, 'email' | 'createdAt'>) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  
  await updateProfile(user, { displayName: userData.name });
  
  const userDoc: UserData = {
    ...userData,
    email,
    createdAt: new Date()
  };
  
  await setDoc(doc(db, 'users', user.uid), userDoc);
  return { user, userData: userDoc };
};

export const signIn = async (email: string, password: string) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  const userData = userDoc.data() as UserData;
  
  return { user, userData };
};

export const logOut = () => signOut(auth);

export const getCurrentUserData = async (user: User): Promise<UserData | null> => {
  const userDoc = await getDoc(doc(db, 'users', user.uid));
  return userDoc.exists() ? userDoc.data() as UserData : null;
};