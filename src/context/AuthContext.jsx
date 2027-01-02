
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";

import { useDispatch } from "react-redux";
import { setCredentials, clearCredentials } from "../redux/authSlice";
import { clearExpenses } from "../redux/expensesSlice";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          const token = await firebaseUser.getIdToken();

          setUser(firebaseUser);

          dispatch(
            setCredentials({
              userId: firebaseUser.uid,
              token,
            })
          );
        } else {
          setUser(null);
          dispatch(clearCredentials());
          dispatch(clearExpenses());
        }
      } catch (error) {
        console.error("Authentication synchronization failed:", error);
        setUser(null);
        dispatch(clearCredentials());
        dispatch(clearExpenses());
      } finally {
        setAuthLoading(false);
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  const logout = async () => {
    await signOut(auth);
    // onAuthStateChanged will clear the Redux authentication state.
  };

  return (
    <AuthContext.Provider
      value={{ user, authLoading, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
