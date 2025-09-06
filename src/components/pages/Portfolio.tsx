import React from "react";
import { Gallery } from "@/components/sections/Gallery";

export const Portfolio: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">My Work</h2>
      <Gallery />
    </div>
  );
};