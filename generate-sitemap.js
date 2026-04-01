// generate-sitemap.js

import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import dotenv from "dotenv";
import { SitemapStream, streamToPromise } from "sitemap";
import fs from "fs";
import path from "path";

// Load environment variables
dotenv.config();

// Firebase config (from .env)
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 👇 Only fetch slugs in "Tech Visit IT Private Limited" category
const fetchSlugs = async () => {
  try {
    console.log("Fetching slugs for category: Tech Visit IT Private Limited");

    const q = query(
      collection(db, "posts"),
      where("categoryId", "==", "Tech Visit IT Private Limited")
    );
    const snapshot = await getDocs(q);

    const slugs = [];
    snapshot.forEach((doc) => {
      const data = doc.data();
      if (data.slug) {
        console.log(`Found slug: ${data.slug}`);
        slugs.push(data.slug);
      }
    });

    return slugs;
  } catch (error) {
    console.error("Error fetching slugs:", error);
    return [];
  }
};

const generateSitemap = async () => {
  console.log("🚀 Generating sitemap...");

  const slugs = await fetchSlugs();

  if (slugs.length === 0) {
    console.log("⚠️ No matching blogs found.");
    return;
  }

  // Sitemap base URL
  const sitemapStream = new SitemapStream({
    hostname: "https://techvisit.co.in",
  });

  // Static routes
  const staticRoutes = [
    "/",
    "/about",
    "/service",
    "/coffee-beans",
    "/poopy-seeds",
    "/client",
    "/hardware",
    "/software",
    "/accesories",
    "/network-solutions",
    "/cloud-solution",
    "/wireless-mobility",
    "/security-solution",
    "/sd-wan",
    "/Internet-of-Things",
    "/blogs",
  ];

  // Add static pages
  staticRoutes.forEach((route) => {
    sitemapStream.write({ url: route, changefreq: "daily", priority: 0.8 });
  });

  // Add blog pages from filtered category
  slugs.forEach((slug) => {
    const blogUrl = `/blogs/${slug}`;
    console.log(`Adding blog to sitemap: ${blogUrl}`);
    sitemapStream.write({ url: blogUrl, changefreq: "daily", priority: 0.7 });
  });

  sitemapStream.end();

  // Ensure /public folder exists
  const publicPath = path.join(process.cwd(), "public");
  fs.mkdirSync(publicPath, { recursive: true });

  // Output sitemap to file
  const outputPath = path.join(publicPath, "sitemap.xml");
  try {
    const sitemap = await streamToPromise(sitemapStream);
    fs.writeFileSync(outputPath, sitemap.toString(), "utf8");
    console.log(`✅ Sitemap successfully created at: /public/sitemap.xml`);
  } catch (error) {
    console.error("❌ Error writing sitemap:", error);
  }
};

// Run the generator
generateSitemap();
