import Nav from "@/components/Nav";
import Hero from "@/components/hero/Hero";
import Problem from "@/components/sections/Problem";
import HowItWorks from "@/components/sections/HowItWorks";
import Donors from "@/components/sections/Donors";
import Hospitals from "@/components/sections/Hospitals";
import Join from "@/components/sections/Join";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Problem />
        <HowItWorks />
        <Donors />
        <Hospitals />
        <Join />
      </main>
      <Footer />
    </>
  );
}
