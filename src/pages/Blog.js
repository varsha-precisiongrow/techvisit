import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useBlogContext } from "./BlogContext";

export default function Blog() {
  const { blogs, loading } = useBlogContext();
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 12;
  const navigate = useNavigate();

  if (loading) return <div className="text-center mt-20">Loading...</div>;

  // Sort blogs by latest date
  const sortedBlogs = [...blogs].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const latestBlog = sortedBlogs[0]; // top one
  const blogsWithoutLatest = sortedBlogs.slice(1); // remaining blogs for list

  // Pagination logic (excluding latest blog)
  const totalPages = Math.ceil(blogsWithoutLatest.length / blogsPerPage);
  const startIndex = (currentPage - 1) * blogsPerPage;
  const currentBlogs = blogsWithoutLatest.slice(startIndex, startIndex + blogsPerPage);

  const handlePageChange = (pageNum) => {
    if (pageNum >= 1 && pageNum <= totalPages) setCurrentPage(pageNum);
  };

  return (
    <div className="bg-[#f9fafb] min-h-screen pb-5 font-sans">
      {latestBlog && (
        <div className="relative w-full py-6 h-[65vh] flex items-center justify-center text-center overflow-hidden">
          <img
            src={latestBlog.image}
            alt={latestBlog.title}
            className="absolute inset-0 w-full h-full object-cover brightness-[0.4]"
          />
    <div className="relative z-10 px-4 max-w-4xl text-white text-center flex flex-col items-center">
  <h2 className="text-sm md:text-3xl mb-2 text-blue-100 tracking-wider font-semibold">
    LATEST BLOG
  </h2>

  <h1 className="text-xl lg:text-3xl xl:text-5xl font-bold leading-tight">
    {latestBlog.title}
  </h1>

  <p className="inline-block mt-4 mb-2 px-4 py-1 text-xs md:text-sm bg-white/20 text-white rounded-full backdrop-blur-md border border-white/30">
    {latestBlog.date} • By {latestBlog.author}
  </p>

  {/* Always occupy space, but hide visually */}
  <p className="my-1 md:my-4 text-sm md:text-xl max-w-3xl mx-auto opacity-90 min-h-[0] lg:min-h-[80px]">
    <span className="hidden lg:inline">
      {latestBlog.description?.slice(0, 150)}...
    </span>
  </p>

  <div className="mt-4">
    <button
      onClick={() => navigate(`/blogs/${latestBlog.slug}`)}
      className="bg-white text-blue-500 font-semibold px-6 py-2 rounded-full hover:bg-blue-100 transition"
    >
      Read More →
    </button>
  </div>
</div>


        </div>
      )}

      {/* blog Cards Grid */}
      <div className=" px-12 pt-16 grid gap-12 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-fr">
        {currentBlogs.map((blog) => (
          <Link to={`/blogs/${blog.slug || blog.id}`} key={blog.id} className="h-full group">
  <div className="h-full flex flex-col bg-white rounded-3xl overflow-hidden shadow-xl transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-2xl border border-transparent group-hover:border-blue-400">

              <div className="relative overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <div className="text-white text-xs md:text-sm bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white">
                    Click to view more info
                  </div>
                </div>
              </div>

              <div className="p-3 md:p-6 flex flex-col justify-between flex-grow">
                <div>
                 <h2 className="text-xl font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
  {blog.title}
</h2>

                  <p className="mt-3 text-gray-600 text-sm line-clamp-3">
                    {blog.description}
                  </p>
                </div>
                <div className="mt-5 flex justify-between items-center text-xs md:text-sm text-gray-700">
                  <span>{blog.date}</span>
                  <span>By {blog.author}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* ✅ Pagination Controls */}
      <div className="mt-12 flex justify-center items-center gap-2 flex-wrap">
        <button
          className={`px-3 py-1 rounded-full border text-sm ${
            currentPage === 1
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-white text-blue-600 border-blue-400 hover:bg-green-50"
          }`}
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ← Prev
        </button>

        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
          <button
            key={page}
            className={`px-3 py-1 rounded-full border text-sm ${
              currentPage === page
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-blue-600 border-blue-400 hover:bg-blue-50"
            }`}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </button>
        ))}

        <button
          className={`px-3 py-1 rounded-full border text-sm ${
            currentPage === totalPages
              ? "bg-gray-200 text-gray-500 cursor-not-allowed"
              : "bg-white text-blue-600 border-blue-400 hover:bg-green-50"
          }`}
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
