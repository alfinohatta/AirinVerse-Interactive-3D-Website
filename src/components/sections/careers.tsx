import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';

const jobOpenings = [
  {
    title: 'Senior IT Consultant',
    location: 'Jakarta, Indonesia',
    description: 'Advise clients on IT strategy, infrastructure, and procurement. Requires 5+ years of experience.',
  },
  {
    title: 'Network Engineer',
    location: 'Remote',
    description: 'Design, implement, and manage secure network solutions for our diverse clientele.',
  },
  {
    title: 'Junior Sales Executive',
    location: 'Jakarta, Indonesia',
    description: 'Join our dynamic sales team to build client relationships and drive business growth.',
  },
  {
    title: 'Cybersecurity Analyst',
    location: 'Jakarta, Indonesia',
    description: 'Monitor security systems, analyze threats, and implement protective measures to safeguard client data.',
  },
  {
    title: 'Cloud Solutions Architect',
    location: 'Remote',
    description: 'Design and deploy scalable, secure, and robust cloud solutions on platforms like AWS, Azure, or GCP.',
  },
  {
    title: 'UI/UX Designer',
    location: 'Jakarta, Indonesia',
    description: 'Create intuitive and engaging user experiences for our web and mobile applications.',
  }
];

export default function Careers() {
  return (
    <section id="careers" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Explore Opportunities</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            We are always on the lookout for passionate and talented individuals to join our innovative team. Discover your future with us.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {jobOpenings.map((job, index) => (
            <Card key={index} className="flex flex-col transition-transform transform hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <CardTitle>{job.title}</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <CardDescription className="pt-2">{job.description}</CardDescription>
              </CardHeader>
              <CardFooter className="mt-auto">
                <Button variant="outline" className="w-full">
                  Apply Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
