
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const collectionItems = [
  { src: "https://placehold.co/600x400.png", alt: "Advanced Server Rack Installation", hint: "data center" },
  { src: "https://placehold.co/600x400.png", alt: "Custom Workstation Setup", hint: "office computer" },
  { src: "https://placehold.co/600x400.png", alt: "Enterprise Network Overhaul", hint: "network infrastructure" },
  { src: "https://placehold.co/600x400.png", alt: "Cybersecurity Command Center", hint: "security operations" },
  { src: "https://placehold.co/600x400.png", alt: "Cloud Migration Project", hint: "cloud computing" },
  { src: "https://placehold.co/600x400.png", alt: "VoIP Communication System", hint: "business communication" },
  { src: "https://placehold.co/600x400.png", alt: "Smart Office Automation", hint: "smart office" },
];

export default function Collections() {
  return (
    <section id="collections" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Project Gallery</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            A glimpse into the quality products and successful projects we've delivered. Explore our portfolio of cutting-edge IT solutions.
          </p>
        </div>
        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {collectionItems.map((item, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex aspect-video items-center justify-center p-0 overflow-hidden rounded-lg">
                      <Image
                        src={item.src}
                        alt={item.alt}
                        width={600}
                        height={400}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        data-ai-hint={item.hint}
                      />
                    </CardContent>
                  </Card>
                  <p className="text-center mt-2 text-sm font-medium text-muted-foreground">{item.alt}</p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
