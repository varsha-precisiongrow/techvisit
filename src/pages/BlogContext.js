// BlogContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../components/Config/Firebaseconfig";

const BlogContext = createContext();

export const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const q = query(
          collection(db, "posts"),
          where("categoryId", "==", "Tech Visit IT Private Limited")
        );
        const snapshot = await getDocs(q);

        const blogData = snapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            title: data.title,
            description: data.metaDescription,
            author: data.authorName,
            date: data.timestamp?.toDate().toDateString(),
            image: data.imageURL,
            slug: data.slug,
            categoryId: data.categoryId,
            content: data.content,
          };
        });

        setBlogs(blogData);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <BlogContext.Provider value={{ blogs, loading }}>
      {children}
    </BlogContext.Provider>
  );
};

export const useBlogContext = () => useContext(BlogContext);
