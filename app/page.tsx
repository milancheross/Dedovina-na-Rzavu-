import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Amenities } from "@/components/sections/Amenities";
import { Gallery } from "@/components/sections/Gallery";
import { VideoSection } from "@/components/sections/VideoSection";
import { Nearby } from "@/components/sections/Nearby";
import { Booking } from "@/components/sections/Booking";
import { Reviews } from "@/components/sections/Reviews";
import { FAQ } from "@/components/sections/FAQ";
import { Map } from "@/components/sections/Map";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Amenities />
        <Gallery />
        <VideoSection />
        <Nearby />
        <Booking />
        <Reviews />
        <FAQ />
        <Map />
      </main>
      <Footer />
    </>
  );
}
