import Image from 'next/image';

const partners = [
  { name: 'Brand A', logo: 'https://placehold.co/150x60.png', hint: '3d logo' },
  { name: 'Brand B', logo: 'https://placehold.co/150x60.png', hint: '3d logo' },
  { name: 'Brand C', logo: 'https://placehold.co/150x60.png', hint: '3d logo' },
  { name: 'Brand D', logo: 'https://placehold.co/150x60.png', hint: '3d logo' },
  { name: 'Brand E', logo: 'https://placehold.co/150x60.png', hint: '3d logo' },
  { name: 'Brand F', logo: 'https://placehold.co/150x60.png', hint: '3d logo' },
];

export default function Partners() {
  return (
    <section id="partners" className="w-full py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Valued Partners</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            We collaborate with industry leaders to bring you the best-in-class technology.
          </p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {partners.map((partner) => (
            <div key={partner.name} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
              <Image
                src={partner.logo}
                alt={`${partner.name} Logo`}
                width={150}
                height={60}
                className="object-contain"
                data-ai-hint={partner.hint}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
