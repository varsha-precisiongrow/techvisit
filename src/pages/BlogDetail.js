import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBlogContext } from "./BlogContext";

export default function BlogDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { blogs, loading } = useBlogContext();

  if (loading) return <div className="text-center mt-20">Loading...</div>;

  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return <div className="p-8 text-center">Blog not found</div>;
  }

  return (
    <div className="bg-white font-sans text-gray-800">
      {/* Hero Section */}
      <section className="relative aspect-[16/7] w-full overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="absolute inset-0 w-full object-cover"
        />
      </section>

      {/* Blog Content */}
      <section className="w-full md:w-[90%] mx-auto px-6 py-10">
            <h1 className=" text-blue-900 text-xl md:text-3xl lg:text-5xl font-bold">{blog.title}</h1>
            <p className="my-3 text-sm md:text-lg text-blue-900 font-semibold">
          
              {blog.date} | By <span className="italic">{blog.author}</span>
            </p>
        <article
          className="text-lg prose lg:prose-lg max-w-none
            prose-img:float-right prose-img:ml-6 prose-img:mb-4 prose-img:rounded-xl
            prose-headings:text-gray-900 prose-p:text-gray-700"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />

        <div className="mt-10">
          <button
            onClick={() => navigate("/blogs")}
            className="inline-flex items-center text-blue-600 hover:text-blue-700 hover:underline transition duration-150 text-lg"
          >
            ← Back to Blog
          </button>
        </div>
      </section>
    </div>
  );
}
