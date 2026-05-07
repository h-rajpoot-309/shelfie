import {
  Client,
  Account,
  Avatars,
  Databases,
  TablesDB,
} from "react-native-appwrite";

export const appwriteConfig = {
  projectId: "69df35f0003bbb318900",
  name: "shelfie", // paste from Appwrite dashboard
  //   databaseId: "YOUR_DATABASE_ID",
  //   userCollectionId: "YOUR_COLLECTION_ID",
};

export const client = new Client()
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject(appwriteConfig.projectId)
  .setPlatform("dev.haseeb.shelfie");

export const account = new Account(client);
export const avatars = new Avatars(client);
export const databases = new Databases(client);
export const tablesDB = new TablesDB(client);
