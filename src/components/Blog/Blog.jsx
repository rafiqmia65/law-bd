import React from "react";

const Blog = ({ blog }) => {
  const { question, answer } = blog;

  return (
    <div className="p-10 bg-[#C4C4C480] rounded-xl text-center hover:shadow-2xl transition-all">
      <h3 className="text-2xl font-semibold"><span className="font-extrabold">Question: </span> {question}</h3>
      <p className="mt-5"> <span className="font-bold">Answer: </span>{answer}</p>
    </div>
  );
};

export default Blog;
