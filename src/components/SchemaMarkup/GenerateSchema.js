export const GenerateSchema = (type, data = {}) => {
  
  const commonAddress = {
    "@type": "PostalAddress",
    "streetAddress": "Unit No 22, Building No. 2(A3), Sector 1, Millennium Business Park, Mahape",
    "addressLocality": "Navi Mumbai",
    "addressRegion": "Maharashtra",
    "postalCode": "400710",
    "addressCountry": "IN"
  };
  const commonProvider = {
    "@type": "LocalBusiness",
    "@id": "https://techvisit.co.in/#organization",
    "name": "Precision Grow",
    "url": "https://techvisit.co.in",
    "logo": {
      "@type": "ImageObject",
      "url": "https://techvisit.co.in/static/media/techvisit.8428c431b8fc4582cfd4.png",
      "width": 250,
      "height": 60
    },
    "sameAs": [
      "https://www.facebook.com/PrecisionGrow",
      "https://twitter.com/precision_grow",
      "https://www.instagram.com/precisiongrow_/",
      "https://www.youtube.com/channel/UCt1nu8YiUMjnvckNLfepa5g",
      "https://www.linkedin.com/company/precisiongrow"
    ],
    "email": "info@techvisit.co.in",
"telephone": "022 3573 0600",
"address": commonAddress,
  };

  const commonContact = {
    "@type": "ContactPoint",
    "telephone": "022 3573 0600",
    "contactType": "customer support",
    "email": "info@techvisit.in",
    "areaServed": "IN",
    "availableLanguage": ["English", "Hindi"]
  };


  switch (type) {
    case "HomePage":
      return {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            ...commonProvider, // Already includes name, url, logo, and social links
            "description": "Tech visit provides sustainable and advanced agri-tech solutions.",
            "email": "info@techvisit.co.in",
            "contactPoint": [commonContact],
            "address": commonAddress
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": {
                  "@type": "WebPage",
                  "name": "Home",
                  "url": "https://techvisit.co.in/"
                }
              }
            ]
          }
        ]
      };
    
      case "AboutPage":
        return {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "name": "About Tech visit: Innovating Sustainable electronic Solutions",
              "url": "https://techvisit.co.in/about",
              "description": "Established in 2015, “TECH VISIT ” was formed with a charter to develop an effective hardware distribution channel."
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": {
                    "@type": "WebPage",
                    "@id": "https://techvisit.co.in/",
                    "url": "https://techvisit.co.in/",
                    "name": "Home"
                  }
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "About",
                  "item": {
                    "@type": "WebPage",
                    "@id": "https://techvisit.co.in/about",
                    "url": "https://techvisit.co.in/about",
                    "name": "About"
                  }
                }
              ]
            }
          ]
        };
    

      case "ContactPage":
        return {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ContactPage",
              "name": "Contact Tech visit ",
              "url": "https://techvisit.co.in/contact",
              "description": "Contact Tech Visit for electronic hardware products, device support, and expert assistance. We're here to help you find the right tech solutions.",
              "about": {
                ...commonProvider,
                "contactPoint": commonContact,
                "address": commonAddress
              }
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": {
                    "@type": "WebPage",
                    "name": "Home",
                    "url": "https://techvisit.co.in/"
                  }
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Contact",
                  "item": {
                    "@type": "WebPage",
                    "name": "Contact",
                    "url": "https://techvisit.co.in/contact"
                  }
                }
              ]
            }
          ]
        };
      

        case "BlogPage":
          const isDetailPage = data && data.slug; // Check if it's a blog detail page
      
          return {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": isDetailPage ? "Article" : "CollectionPage",
                "mainEntityOfPage": {
                  "@type": "WebPage",
                  "@id": isDetailPage 
                    ? `https://techvisit.co.in/blogs/${data.slug}` 
                    : "https://techvisit.co.in/blogs"
                },
                "name": isDetailPage ? data.title : "Precision Grow Blog",
                "url": isDetailPage 
                  ? `https://techvisit.co.in/blogs/${data.slug}` 
                  : "https://techvisit.co.in/blogs",
                "description": isDetailPage 
                  ? data.metaDescription || "Read about the latest advancements in agriculture, satellite monitoring, and AI-driven farming." 
                  : "Explore the latest insights on agriculture, satellite monitoring, and AI-driven farming.",
                ...(isDetailPage && data.imageURL ? { "image": data.imageURL } : {}), // Include only if available
                ...(isDetailPage && data.authorName ? { "author": { "@type": "Person", "name": data.authorName } } : {}), 
                ...(isDetailPage && data.datePublished ? { "datePublished": data.datePublished } : {}),
                ...(isDetailPage && data.dateModified ? { "dateModified": data.dateModified } : {}),
                "publisher": commonProvider
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://techvisit.co.in/"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Blog",
                    "item": "https://techvisit.co.in/blogs"
                  },
                  ...(isDetailPage
                    ? [
                        {
                          "@type": "ListItem",
                          "position": 3,
                          "name": data.title,
                          "item": `https://techvisit.co.in/blogs/${data.slug}`
                        }
                      ]
                    : [])
                ]
              }
            ]
          };
      

     case "ServicePage":
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": data.url || "https://techvisit.co.in/default-service",
        "url": data.url || "https://techvisit.co.in/default-service",
        "name": data.name || "Tech Hardware & IT Solutions",
        "serviceType": data.serviceType || "Electronics Hardware and IT Services",
        "description": data.description || "Tech Visit offers reliable electronic hardware products, IT solutions, and software services tailored to meet business and personal technology needs.",
        "provider": { ...commonProvider, "contactPoint": commonContact },
        "areaServed": { "@type": "Country", "name": "India" },
        "serviceAudience": { "@type": "Audience", "name": "Businesses, Professionals, and Individual Customers" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://techvisit.co.in/#breadcrumb",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://techvisit.co.in/"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": data.name || "Service",
            "item": data.url || "https://techvisit.co.in/service"
          }
        ]
      }
    ]
  };

    case "ProductPage":
      return {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Product",
            "name": data.productType,
            "description": data.description,
            "image": data.image,
            "url": data.url,
            "brand": { "@type": "Brand", "name": "Precision Grow" },
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "INR",
              "availability": "https://schema.org/InStock"
            }
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://techvisit.co.in/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": data.name || "Product",
                "item": data.url || "https://techvisit.co.in/"
              }
            ]
          }
        ]
      };
   case "SolutionPage":
      return {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Solution",
            "name": data.productType,
            "description": data.description,
            "image": data.image,
            "url": data.url,
            "brand": { "@type": "Brand", "name": "Precision Grow" },
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "INR",
              "availability": "https://schema.org/InStock"
            }
          },
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://techvisit.co.in/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": data.name || "Product",
                "item": data.url || "https://techvisit.co.in/"
              }
            ]
          }
        ]
      };
    
          case "ClientPage":
            return {
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "Policy - Precision Grow Agri-Tech Solutions",
              "url": "https://techvisit.co.in/client",
              "description": "Read Precision Grow's policies to understand how we protect your data and ensure your privacy while using our agri-tech solutions.",
              
              // ✅ Breadcrumbs structured properly at the top
              "breadcrumb": {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://techvisit.co.in/" },
                  { "@type": "ListItem", "position": 2, "name": "Client", "item": "https://techvisit.co.in/client" }
                ]
              },
          
              "about": {
                ...commonProvider,
                "contactPoint": commonContact,
                "address": commonAddress
              }
            };
          
    
    default:
      return null;
  }
};
