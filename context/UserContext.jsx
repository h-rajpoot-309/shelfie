import { createContext, useState, useEffect } from "react";
import { account } from "../lib/appwrite";
import { ID } from "react-native-appwrite";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  async function login(email, password) {
    try {
      await account.createEmailPasswordSession(email, password);
      const response = await account.get();
      setUser(response);
      console.log("logged in");
      console.log(response);
    } catch (e) {
      throw Error(e.message);
      console.log(e.message);
    }
  }

  async function register(email, password) {
    try {
      await account.create(ID.unique(), email, password);
      console.log("created now logging in");
      await login(email, password);
    } catch (e) {
      throw Error(e.message);
      console.log(e.message);
    }
  }

  async function logout(email, password) {
    await account.deleteSession("current");
    setUser(null);
    console.log("Logged Out");
  }

  async function getInitialUserValue() {
    try {
      const response = await account.get();
      setUser(response);
    } catch (e) {
      setUser(null);
    } finally {
      setAuthChecked(true);
    }
  }

  useEffect(() => {
    getInitialUserValue();
  }, []);

  return (
    <UserContext.Provider
      value={{ user, login, register, logout, authChecked }}
    >
      {children}
    </UserContext.Provider>
  );
}
