import Categories from "@/Components/Categories";
import Footer from "@/Components/Footer";
import Hero from "@/Components/Hero";
import Navbar from "@/Components/Navbar";
import PopularDishes from "@/Components/PopularDishes";
import Services from "@/Components/Service";
import Testimonials from "@/Components/Testimonials";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <PopularDishes />
      <Testimonials />
      <Services />
      <Footer />
    </>
  );
}