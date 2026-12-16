"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel";
import { fadeUp } from "@/lib/motion";
import { SectionHeading } from "@/components/layout/SectionHeading";

// TODO(content): placeholder testimonials — replace with real client quotes
// before this page is shown to procurement/investor audiences. See
// docs/OPEN-QUESTIONS.md #4.
const testimonials = [
  {
    name: "Tendai Moyo",
    role: "Principal, Sunrise Academy",
    content:
      "MudhoTech transformed our school administration. The management system they built handles everything from attendance to fee collection. Our staff saves hours every week.",
    rating: 5,
  },
  {
    name: "Rumbidzai Chikwanha",
    role: "Director, GreenLeaf Trading",
    content:
      "Their team built us a custom e-commerce platform that doubled our online sales within three months. Professional, responsive, and truly understand business needs.",
    rating: 5,
  },
  {
    name: "Tafadzwa Murombedzi",
    role: "Operations Manager, SafeGuard Security",
    content:
      "The network security audit and IT infrastructure overhaul they did for us was outstanding. We now have peace of mind knowing our systems are properly protected.",
    rating: 5,
  },
  {
    name: "Farai Dube",
    role: "CEO, BrightPath Logistics",
    content:
      "Affordable, reliable, and innovative — that's how I'd describe MudhoTech. They delivered our fleet management dashboard ahead of schedule and under budget.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="section-padding bg-secondary/50">
      <div className="container mx-auto">
        <motion.div {...fadeUp}>
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our Clients Say"
            lead="Real feedback from businesses we've helped transform through technology."
          />
        </motion.div>

        <div className="mx-auto max-w-5xl px-12">
          <Carousel
            opts={{ align: "start", loop: true }}
            plugins={[Autoplay({ delay: 5000, stopOnInteraction: true })]}
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((t) => (
                <CarouselItem key={t.name} className="basis-full pl-4 md:basis-1/2">
                  <div className="relative h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-lg sm:p-8">
                    <Quote className="absolute right-5 top-5 h-8 w-8 text-accent/10" />

                    <div className="mb-4 flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                      ))}
                    </div>

                    <p className="mb-6 text-sm italic leading-relaxed text-foreground/80">&ldquo;{t.content}&rdquo;</p>

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 font-heading text-sm font-bold text-accent">
                        {t.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="font-heading text-sm font-semibold">{t.name}</p>
                        <p className="text-xs text-muted-foreground">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
