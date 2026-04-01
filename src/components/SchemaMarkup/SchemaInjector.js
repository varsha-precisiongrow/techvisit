import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { db } from "../../components/Config/Firebaseconfig.js";
import { doc, getDoc } from "firebase/firestore";
import useSchemaMarkup from "./useSchemaMarkup.js";

// ✅ Function to remove HTML tags
function stripHtmlTags(html) {
  let doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body.textContent || "";
}

// ✅ Service Pages Data (Static)
const ProductData = {
  "hardware": {
    serviceType: "Computer Hardware & Electronic Devices | Tech Visit",
    description: "Explore high-quality computer hardware and electronic devices at Tech Visit. From components to complete systems, we provide reliable solutions for personal and business needs.",
    url: "https://techvisit.co.in/hardware",
  },
  "software": {
    serviceType: "Software Solutions & IT Services | Tech Visit",
    description: "Tech Visit offers professional software solutions and IT services, including system setup, troubleshooting, and business software support to enhance productivity.",
    url: "https://techvisit.co.in/software"
  },
  "accesories": {
    serviceType: "Computer Accessories & Peripherals | Tech Visit",
    description: "Shop a wide range of computer accessories and peripherals at Tech Visit, including keyboards, mice, cables, and more for your everyday tech needs.",
    url: "https://techvisit.co.in/accesories"
  }
};

// ✅ Product Pages Data (Static)
const SolutionData = {
  "network-solutions": {
    productType: "Network Solutions & Infrastructure Setup | Tech Visit",
    description: "Tech Visit provides reliable network solutions including LAN/WAN setup, router configuration, and structured cabling to ensure seamless connectivity for homes and businesses.",
    image: "https://techvisit.co.in/images/network-solutions.jpg",
    url: "https://techvisit.co.in/network-solutions"
  },
  "cloud-solution": {
    productType: "Cloud Solutions & Data Management | Tech Visit",
    description: "Simplify your business operations with Tech Visit’s cloud solutions. We offer cloud storage, backup, and deployment services for secure and scalable data management.",
    image: "https://techvisit.co.in/images/cloud-solutions.jpg",
    url: "https://techvisit.co.in/cloud-solution"
  },
  "wireless-mobility": {
    productType: "Wireless & Mobility Solutions | Tech Visit",
    description: "Stay connected with Tech Visit’s wireless and mobility solutions, including Wi-Fi setup, access points, and mobile device integration for seamless communication.",
    image: "https://techvisit.co.in/images/wireless-mobility.jpg",
    url: "https://techvisit.co.in/wireless-mobility"
  },
  "security-solution": {
    productType: "Security & Surveillance Solutions | Tech Visit",
    description: "Protect your home and business with Tech Visit’s advanced security solutions, including CCTV installation, access control systems, and monitoring services.",
    image: "https://techvisit.co.in/images/security-solutions.jpg",
    url: "https://techvisit.co.in/security-solution"
  },
  "sd-wan": {
    productType: "SD-WAN & Enterprise Networking | Tech Visit",
    description: "Optimize your network performance with Tech Visit’s SD-WAN solutions, offering secure, scalable, and high-performance connectivity for modern businesses.",
    image: "https://techvisit.co.in/images/sd-wan.jpg",
    url: "https://techvisit.co.in/sd-wan"
  },
  "Internet-of-Things": {
    productType: "IoT (Internet of Things) Solutions | Tech Visit",
    description: "Transform your environment with Tech Visit’s IoT solutions, enabling smart devices, automation, and real-time monitoring for homes and businesses.",
    image: "https://techvisit.co.in/images/iot-solutions.jpg",
    url: "https://techvisit.co.in/Internet-of-Things"
  },
};

const SchemaInjector = () => {
  const location = useLocation();
  const [schemaType, setSchemaType] = useState(null);
  const [schemaData, setSchemaData] = useState(null);

  useEffect(() => {
    const fetchSchemaData = async () => {
      let type = null;
      let data = {};

      // console.log("🔍 Current Path:", location.pathname);

      // ✅ HomePage Schema
      if (location.pathname === "/") {
        type = "HomePage";
      } 
      // ✅ AboutPage Schema
      else if (location.pathname === "/about") {
        type = "AboutPage";
      }
      else if (location.pathname === "/service") {
        type = "ServicePage";
      }
      else if (location.pathname === "/client") {
        type = "ClientPage";
      }
      // ✅ ContactPage Schema
      else if (location.pathname === "/contact") {
        type = "ContactPage";
      }
      // ✅ Blog Listing Page Schema
        else if (location.pathname === "/blogs") {
        type = "BlogPage";
        data = {
          name: "Tech Visit Blog",
          description: "Explore the latest insights on computer hardware, IT solutions, software trends, and technology tips to help you stay updated and make smarter tech decisions.",
          url: "https://techvisit.co.in/blogs",
        };
      }
      // ✅ Blog Post Page Schema (Firebase se data fetch karega)
      else if (location.pathname.startsWith("/blogs/")) {
        const blogSlug = location.pathname.replace("/blogs/", "");
        type = "BlogPage"; // 🔹 Changed from "BlogPosting" to "BlogPage" to match `GenerateSchema`

        try {
          console.log(`📡 Fetching Blog Data for: ${blogSlug}`);
          const docRef = doc(db, "posts", blogSlug);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            console.log("✅ Blog Data Fetched:", docSnap.data());
            data = {
              title: docSnap.data().title || "Untitled Blog",
              slug: blogSlug,
              metaDescription: docSnap.data().metaDescription || "",
              content: stripHtmlTags(docSnap.data().content), // ✅ Remove HTML tags
              imageURL: docSnap.data().imageURL || "",
              authorName: docSnap.data().authorName || "Unknown",
            };
          } else {
            console.warn(`⚠️ Blog not found in Firebase: ${blogSlug}`);
            setSchemaType(null);
            return;
          }
        } catch (error) {
          console.error(`❌ Error fetching blog data for ${blogSlug}:`, error);
          setSchemaType(null);
          return;
        }
      }
      // ✅ solution & Product Pages Schema
      else {
        const serviceSlug = location.pathname.replace("/", "");
      if (ProductData[serviceSlug]) {
  type = "ProductPage";
  data = ProductData[serviceSlug];
} else if (SolutionData[serviceSlug]) {
  type = "SolutionPage";
  data = SolutionData[serviceSlug];
}
 else {
          console.warn(`⚠️ No schema found for: ${location.pathname}`);
          setSchemaType(null);
          return;
        }
      }

      // console.log(`✅ Applying Schema for: ${type}`, data);
      setSchemaType(type);
      setSchemaData(data);
    };

    fetchSchemaData();
  }, [location.pathname]);

  useSchemaMarkup(schemaType, schemaData);

  return null;
};

export default SchemaInjector;
