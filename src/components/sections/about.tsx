import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center items-center">
             <Image 
              src="https://placehold.co/500x500.png"
              alt="Hyper-realistic 3D rendering of the company's team collaborating"
              width={500}
              height={500}
              className="rounded-lg shadow-2xl"
              data-ai-hint="hyper-realistic 3D rendering"
            />
          </div>
          <div className="flex flex-col items-start text-left space-y-4">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">About Airin Graha Solusindo</h2>
            <p className="text-lg text-muted-foreground">
              Since our establishment in 2016, Airin Graha Solusindo has been dedicated to providing top-tier IT solutions. We believe in building strong foundations for businesses through reliable technology and expert services. Our journey is one of growth, partnership, and an unwavering commitment to quality. We're not just a provider; we are your strategic partner in navigating the digital landscape.
            </p>
            <p className="text-lg text-muted-foreground">
              Our mission is to empower our clients by making technology accessible and manageable. Through strategic collaborations with leading brands, we ensure that every product we procure and every service we provide meets the highest standards of quality and innovation. We translate complex technological challenges into simple, effective solutions.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-start text-left space-y-4 md:order-2">
            <h3 className="text-2xl md:text-3xl font-headline font-bold">Our Vision and Values</h3>
            <p className="text-lg text-muted-foreground">
              Our vision is to be the most trusted IT partner in the region, known for our integrity, innovation, and client-centric approach. We are driven by a core set of values: excellence in execution, transparency in communication, and a passion for pushing the boundaries of what's possible. We believe that the right technology, implemented correctly, can be a transformative force for any business.
            </p>
            <p className="text-lg text-muted-foreground">
              The team at Airin Graha Solusindo is our greatest asset. Comprised of certified professionals and creative thinkers, we foster a culture of continuous learning and collaboration. This enables us to stay ahead of industry trends and deliver forward-thinking solutions that give our clients a competitive edge.
            </p>
          </div>
          <div className="flex justify-center items-center md:order-1">
             <Image 
              src="https://placehold.co/500x500.png"
              alt="3D rendering of a futuristic server room"
              width={500}
              height={500}
              className="rounded-lg shadow-2xl"
              data-ai-hint="hyper-realistic 3D rendering"
            />
          </div>
        </div>
      </div>
    </section>
  );
}