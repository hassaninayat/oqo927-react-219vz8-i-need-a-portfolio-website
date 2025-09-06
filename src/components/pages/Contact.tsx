import React from "react";
import { ContactForm } from "@/components/forms/ContactForm";

export const Contact: React.FC = () => {
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Contact Me</h2>
      <p>If you have any questions or would like to work together, feel free to reach out!</p>
      <ContactForm />
    </div>
  );
};