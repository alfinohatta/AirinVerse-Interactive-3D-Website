import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import Collections from "@/components/sections/collections";
import Pricing from "@/components/sections/pricing";
import Testimonials from "@/components/sections/testimonials";
import Partners from "@/components/sections/partners";
import Events from "@/components/sections/events";
import Careers from "@/components/sections/careers";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <Services />
      <Collections />
      <Pricing />
      <Testimonials />
      <Partners />
      <Events />
      <Careers />
      <Contact />
    </div>
  );
}
