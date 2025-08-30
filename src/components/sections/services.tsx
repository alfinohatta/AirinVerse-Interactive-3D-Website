import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import Image from 'next/image';

const services = [
  {
    image: {
      src: "https://placehold.co/200x200.png",
      alt: "3D icon for IT Goods Procurement",
      hint: "hyper-realistic 3d rendering"
    },
    title: 'IT Goods Procurement',
    description: 'We source and supply high-quality IT equipment from leading brands to meet your specific business needs, ensuring you get the best value and performance.',
  },
  {
    image: {
      src: "https://placehold.co/200x200.png",
      alt: "3D icon for Installation Services",
      hint: "hyper-realistic 3d rendering"
    },
    title: 'Installation Services',
    description: 'Our expert technicians provide seamless installation and configuration for all your IT hardware and software, minimizing downtime and maximizing efficiency.',
  },
  {
    image: {
      src: "https://placehold.co/200x200.png",
      alt: "3D icon for Strategic Collaboration",
      hint: "hyper-realistic 3d rendering"
    },
    title: 'Strategic Collaboration',
    description: 'We partner with top technology brands to bring you the most reliable and innovative products, backed by our strategic insights and expertise.',
  },
  {
    image: {
      src: "https://placehold.co/200x200.png",
      alt: "3D icon for Managed IT Services",
      hint: "hyper-realistic 3d rendering"
    },
    title: 'Managed IT Services',
    description: 'Proactive monitoring, maintenance, and management of your IT systems to ensure they run smoothly, securely, and efficiently, letting you focus on your core business.',
  },
  {
    image: {
      src: "https://placehold.co/200x200.png",
      alt: "3D icon for Cybersecurity Solutions",
      hint: "hyper-realistic 3d rendering"
    },
    title: 'Cybersecurity Solutions',
    description: 'Protect your critical business assets with our comprehensive cybersecurity services, including threat detection, risk assessment, and incident response.',
  },
];

export default function Services() {
  return (
    <section id="services" className="w-full py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Services</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            We provide comprehensive IT solutions to drive your business forward.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="text-center p-6 transition-transform transform hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    width={80}
                    height={80}
                    data-ai-hint={service.image.hint}
                    className="rounded-full"
                  />
                </div>
                <CardTitle>{service.title}</CardTitle>
                <CardDescription className="mt-2">{service.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
