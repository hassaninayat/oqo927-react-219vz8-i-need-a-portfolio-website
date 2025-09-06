import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export const BlogList: React.FC = () => {
  const posts = [
    { id: 1, title: "Blog Post One", excerpt: "This is a summary of blog post one." },
    { id: 2, title: "Blog Post Two", excerpt: "This is a summary of blog post two." },
    { id: 3, title: "Blog Post Three", excerpt: "This is a summary of blog post three." },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {posts.map((post) => (
        <Card key={post.id}>
          <CardContent>
            <h3 className="text-xl font-bold">{post.title}</h3>
            <p>{post.excerpt}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};