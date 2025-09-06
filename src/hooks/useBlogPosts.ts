import { useState, useEffect } from "react";
import { blogPosts } from "@/data/blogPosts";
import { BlogPost } from "@/types";

export const useBlogPosts = () => {
  const [data, setData] = useState<BlogPost[]>([]);

  useEffect(() => {
    setData(blogPosts);
  }, []);

  return data;
};