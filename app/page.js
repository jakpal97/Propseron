import NavBar from "@/components/NavBar";
import Hero from '@/components/Hero'
import SpecialServices from "@/components/SpecialServices";
import About from "@/components/About";
import Services from "@/components/Services";
import LatestProjects from "@/components/LatestProjects";
import FAQContact from "@/components/FAQContakt";
import Footer from '@/components/Footer'


export default function Home() {
  return (
    <div className="bg-white max-h-screen w-full ">
      <NavBar/>
      <Hero/>
      <SpecialServices/>
      <About/>
      <Services/>
      <LatestProjects/>
      <FAQContact/>
      <Footer/>
    </div>
  );
}
