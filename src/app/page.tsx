import Hero from "./components/section/Hero";
import Navbar from "./components/layout/Navbar";
import AboutUs from "./components/section/AboutUs";
import Services from "./components/section/Services";
import GalleryPhoto from "./components/section/GalleryPhoto";
import DigitalInvitation from "./components/section/DigitalInvitation";
import PackageSection from "./components/section/Pakacge";
import Footer from "./components/layout/Footer";

const Home = () => {
  return (
   <>
    <Navbar/>
    <Hero/>
    <AboutUs/>
    <Services/>
    <GalleryPhoto/>
    <DigitalInvitation/>
    <PackageSection/>
    <Footer/>
    </>

  );
};
export default Home;