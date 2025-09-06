import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const FeaturesSection: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Responsive Design</CardTitle>
            </CardHeader>
            <CardContent>
              <p>My websites are designed to be fully responsive, ensuring a great user experience on any device.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Modern Technologies</CardTitle>
            </CardHeader>
            <CardContent>
              <p>I use the latest technologies and frameworks to build fast and efficient web applications.</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>SEO Optimized</CardTitle>
            </CardHeader>
            <CardContent>
              <p>All my projects are optimized for search engines to help increase visibility and reach.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};