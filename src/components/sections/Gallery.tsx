import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export const Gallery: React.FC = () => {
  const projects = [
    { id: 1, title: "Project One", description: "Description of project one." },
    { id: 2, title: "Project Two", description: "Description of project two." },
    { id: 3, title: "Project Three", description: "Description of project three." },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {projects.map((project) => (
        <Card key={project.id}>
          <CardContent>
            <h3 className="text-xl font-bold">{project.title}</h3>
            <p>{project.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};