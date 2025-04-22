import React from "react";
import { useLoaderData } from "react-router";
import Blog from "../components/Blog/Blog";

const Blogs = () => {
  const blogs = useLoaderData();

  return (
    <div className="container mx-auto px-3 lg:px-0">
      <h2>React Hook Blogs!</h2>
      <div className="mt-10 grid md:grid-cols-2 gap-10">
        {blogs.map((blog) => (
          <Blog key={blog.id} blog={blog}></Blog>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
