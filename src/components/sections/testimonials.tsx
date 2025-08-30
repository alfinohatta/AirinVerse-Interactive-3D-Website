import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "Airin Graha Solusindo transformed our IT infrastructure. Their procurement and installation services were seamless and professional. Highly recommended!",
    name: "Ahmad Yani",
    title: "CEO, Tech Innovators",
    avatar: "AY",
    hint: "male professional"
  },
  {
    quote: "The strategic collaboration with leading brands really shows in the quality of products. Our team is more productive than ever.",
    name: "Siti Aminah",
    title: "Operations Manager, Creative Solutions",
    avatar: "SA",
    hint: "female professional"
  },
  {
    quote: "A reliable partner for all our IT needs. The team is responsive, knowledgeable, and always goes the extra mile to ensure our systems are running smoothly.",
    name: "Budi Santoso",
    title: "IT Director, Global Logistics",
    avatar: "BS",
    hint: "male professional"
  },
  {
    quote: "Their cybersecurity solutions provided us with peace of mind. The team's expertise in threat detection and prevention is top-notch.",
    name: "Dewi Lestari",
    title: "CFO, Fintech Startup",
    avatar: "DL",
    hint: "female professional"
  },
  {
    quote: "From procurement to managed services, Airin Graha Solusindo has been an invaluable asset. Their proactive approach has saved us time and money.",
    name: "Iwan Kusuma",
    title: "Founder, E-commerce Platform",
    avatar: "IK",
    hint: "male professional"
  },
  {
    quote: "The installation of our new server and network infrastructure was flawless. The technicians were efficient, skilled, and incredibly professional.",
    name: "Rina Wulandari",
    title: "Head of Engineering, Digital Agency",
    avatar: "RW",
    hint: "female professional"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">What Our Clients Say</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Real stories from businesses we've helped to succeed.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-background/80 backdrop-blur-sm border-2 border-primary/20 shadow-lg hover:shadow-primary/20 transition-shadow duration-300">
              <CardContent className="p-6 flex flex-col h-full">
                <blockquote className="text-lg mb-4 italic flex-grow">"{testimonial.quote}"</blockquote>
                <div className="flex items-center gap-4 mt-auto">
                  <Avatar>
                    <AvatarImage src={`https://placehold.co/40x40.png`} data-ai-hint={testimonial.hint} />
                    <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
