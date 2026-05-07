import { useContext } from "react";
import { UserContext } from "../context/UserContext";

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Element("sueUser must be used in a Provider");
  }

  return context;
}
