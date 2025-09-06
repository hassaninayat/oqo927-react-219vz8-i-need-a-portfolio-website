import { useState, useEffect } from "react";
import { projects } from "@/data/projects";
import { Project } from "@/types";

export const useProjects = () => {
  const [data, setData] = useState<Project[]>([]);

  useEffect(() => {
    setData(projects);
  }, []);

  return data;
};