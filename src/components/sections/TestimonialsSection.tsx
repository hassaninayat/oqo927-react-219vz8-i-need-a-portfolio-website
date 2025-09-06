import React from "react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="bg-gray-100 py-20">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Testimonials</h2>
        <Carousel className="w-full max-w-2xl mx-auto">
          <CarouselContent>
            <CarouselItem>
              <div className="p-4">
                <p>"This developer is amazing! They delivered exactly what I needed and more."</p>
                <p className="mt-2 text-right">- Happy Client</p>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="p-4">
                <p>"Professional and efficient. Highly recommended for any web development project."</p>
                <p className="mt-2 text-right">- Satisfied Customer</p>
              </div>
            </CarouselItem>
            <CarouselItem>
              <div className="p-4">
                <p>"Great attention to detail and a pleasure to work with. Will hire again!"</p>
                <p className="mt-2 text-right">- Repeat Client</p>
              </div>
            </CarouselItem>
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};