import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from "firebase/auth";
import { doc, setDoc, getDoc, query, collection, where, getDocs } from "firebase/firestore";
import { auth, db } from "@/firebase";

interface UserData {
  uid: string;
  email: string;
  role: "admin" | "user";
  username?: string;
  firstName?: string;
  lastName?: string;
  middleName?: string;
  phoneNumber?: string;
}

interface AuthContextType {
  user: UserData | null;
  isLoading: boolean;
  signup: (data: any) => Promise<boolean>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: () => boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // 🔹 Signup
  const signup = async (data: any) => {
    try {
      const q = query(collection(db, "users"), where("username", "==", data.username));
      const snap = await getDocs(q);
      if (!snap.empty) return false;

      const res = await createUserWithEmailAndPassword(auth, data.email, data.password);

      const newUser: UserData = {
        uid: res.user.uid,
        email: data.email,
        role: "user",
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        middleName: data.middleName,
        phoneNumber: data.phoneNumber,
      };

      await setDoc(doc(db, "users", res.user.uid), newUser);
      setUser(newUser);
      return true;
    } catch (err) {
      console.error("Signup error:", err);
      return false;
    }
  };

  // 🔹 Login
  const login = async (email: string, password: string) => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      const docSnap = await getDoc(doc(db, "users", res.user.uid));
      if (docSnap.exists()) {
        setUser(docSnap.data() as UserData);
      }
      return true;
    } catch (err) {
      console.error("Login error:", err);
      return false;
    }
  };

  // 🔹 Logout
  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  // 🔹 Keep user session
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser: FirebaseUser | null) => {
      if (firebaseUser) {
        const docSnap = await getDoc(doc(db, "users", firebaseUser.uid));
        if (docSnap.exists()) {
          setUser(docSnap.data() as UserData);
        }
      } else {
        setUser(null);
      }
      setIsLoading(false); // ✅ ensures splash stops after Firebase responds
    });

    return () => unsub();
  }, []);

  const isAuthenticated = () => !!user;

  return (
    <AuthContext.Provider
      value={{ user, isLoading, signup, login, logout, isAuthenticated }}
    >
      {children}
    </AuthContext.Provider>
  );
};
