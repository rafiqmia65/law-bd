import React from "react";

const Blog = ({ blog }) => {
  const { question, answer } = blog;

  return (
    <div className="p-10 bg-[#C4C4C480] rounded-xl text-center">
      <h3 className="text-2xl font-semibold">{question}</h3>
      <p className="mt-5">{answer}</p>
    </div>
  );
};

export default Blog;
