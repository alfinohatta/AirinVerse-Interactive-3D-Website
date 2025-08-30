import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';

const events = [
  {
    date: 'October 26, 2024',
    title: 'Annual Tech Summit 2024',
    description: 'Join us for a day of innovation, networking, and insights into the future of IT. Featuring keynote speakers from leading tech companies.',
  },
  {
    date: 'November 15, 2024',
    title: 'Webinar: Mastering Cloud Security',
    description: 'A deep dive into best practices for securing your cloud infrastructure. Free for all our clients and partners.',
  },
  {
    date: 'December 05, 2024',
    title: 'Product Launch: Next-Gen Servers',
    description: 'Be the first to see our new line of high-performance servers, designed for the modern enterprise.',
  },
  {
    date: 'January 20, 2025',
    title: 'Workshop: AI in Business',
    description: 'Discover how to leverage artificial intelligence to optimize your business operations and drive growth.',
  },
  {
    date: 'February 10, 2025',
    title: 'Networking Night: Tech & Coffee',
    description: 'An informal get-together for tech enthusiasts and professionals to connect and share ideas over coffee.',
  },
  {
    date: 'March 22, 2025',
    title: 'Live Demo: Smart Office Solutions',
    description: 'Experience our latest smart office technology in action and see how it can transform your workspace.',
  },
];

export default function Events() {
  return (
    <section id="events" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Events & Webinars</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Stay updated with our latest events, product launches, and educational webinars.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <Card key={index} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span>{event.date}</span>
                </div>
                <CardTitle>{event.title}</CardTitle>
                <CardDescription className="pt-2">{event.description}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
