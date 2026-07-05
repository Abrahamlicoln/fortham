import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import Partners from "@/components/home/Partners";
import About from "@/components/home/About";
import Highlights from "@/components/home/Highlights";
import WhyAttend from "@/components/home/WhyAttend";
import WhoShouldAttend from "@/components/home/WhoShouldAttend";
import News from "@/components/home/News";
import Gallery from "@/components/home/Gallery";
import Faq from "@/components/home/Faq";
import Newsletter from "@/components/home/Newsletter";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0d0d0d] overflow-x-hidden">
      <Navbar />
      <main className="grow">
        <Hero />
        <Partners />
        <About />
        <Highlights />
        <WhyAttend />
        <WhoShouldAttend />
        <News />
        <Gallery />
        <Faq />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
