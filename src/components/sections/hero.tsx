import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="w-full py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start text-left space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tight">
              Innovative IT Solutions with a
              <span className="text-primary"> Digital Touch</span>
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Airin Graha Solusindo, founded in 2016, specializes in IT goods procurement and installation services. We collaborate with leading brands to deliver quality and excellence.
            </p>
            <div className="flex gap-4">
              <Button size="lg" asChild>
                <a href="#services">Our Services</a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">Contact Us</a>
              </Button>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <Image 
              src="https://placehold.co/500x500.png"
              alt="3D Character representing IT solutions"
              width={500}
              height={500}
              className="rounded-lg shadow-2xl"
              data-ai-hint="photorealistic 3D rendering"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
