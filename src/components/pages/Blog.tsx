import React from "react";
import { BlogList } from "@/components/sections/BlogList";

export const Blog: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Blog</h2>
      <BlogList />
    </div>
  );
};