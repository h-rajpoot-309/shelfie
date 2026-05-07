import { createContext, useState, useEffect } from "react";
import { databases, tablesDB, client } from "../lib/appwrite";
import { ID, Permission, Query, Role } from "react-native-appwrite";
import { useUser } from "../hooks/useUser";

const DATABASE_ID = "69ea0beb002d4f14e082";
const COLLECTION_ID = "books";

export const BooksContext = createContext();

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
  const { user } = useUser();

  async function fetchBooks() {
    try {
      const response = await tablesDB.listRows({
        databaseId: DATABASE_ID,
        tableId: COLLECTION_ID,
        queries: [Query.equal("userid", user.$id)],
      });
      setBooks(response.rows);
      console.log(response.rows);
    } catch (e) {
      console.log(e.message);
    }
  }

  async function fetchBookByID(id) {
    try {
      const response = await tablesDB.getRow({
        databaseId: DATABASE_ID,
        tableId: COLLECTION_ID,
        rowId: id,
      });
      return response;
    } catch (e) {
      console.log(e.message);
    }
  }
  async function createBook(data) {
    console.log("createBook called with:", data);
    try {
      const newBook = await tablesDB.createRow({
        databaseId: DATABASE_ID,
        tableId: COLLECTION_ID,
        rowId: ID.unique(),
        data: { ...data, userid: user.$id },
        permissions: [
          Permission.read(Role.user(user.$id)),
          Permission.update(Role.user(user.$id)),
          Permission.delete(Role.user(user.$id)),
        ],
      });
      console.log("Book created:", newBook); // ✅ log success
    } catch (e) {
      console.log("Error creating book:", e.message); // add this

      console.log(e.message);
    }
  }
  async function deleteBook(id) {
    try {
      await tablesDB.deleteRow({
        databaseId: DATABASE_ID,
        tableId: COLLECTION_ID,
        rowId: id,
      });
    } catch (e) {
      console.log(e.message);
    }
  }

  useEffect(() => {
    let unsub;
    const channel = `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`;
    if (user) {
      fetchBooks();
      unsub = client.subscribe(channel, (response) => {
        const { payload, events } = response;
        if (events[0].includes("create")) {
          setBooks((prevBooks) => [...prevBooks, payload]);
        }
        if (events[0].includes("delete")) {
          setBooks((prevBooks) =>
            prevBooks.filter((book) => book.$id !== payload.$id),
          );
        }
      });
    } else {
      setBooks([]);
    }
    return () => {
      if (unsub) unsub();
    };
  }, [user]);

  return (
    <BooksContext.Provider
      value={{ books, fetchBookByID, fetchBooks, deleteBook, createBook }}
    >
      {children}
    </BooksContext.Provider>
  );
}
