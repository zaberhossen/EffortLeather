import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Catalog from "@/components/Catalog";
import About from "@/components/About";
import VideoShowcase from "@/components/VideoShowcase";
import Contact from "@/components/Contact";
import BackToTop from "@/components/BackToTop";
import { getProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getProducts();

  return (
    <>
      <Header />
      <Hero />
      <Intro />
      <Catalog products={products} />
      <About />
      <VideoShowcase />
      <Contact />
      <BackToTop />
    </>
  );
}
