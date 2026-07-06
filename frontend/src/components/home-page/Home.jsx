import Cards from "./Cards";
import HeroSection from "./HeroSection";
import Testimonial from "./Testimonial";
import StudentInfo from "./StudentInfo";
import Gallary from "./Gallary";
import Footer from "./Footer";
import Header from "./Header";

export default function Home(){
    return <>
     <Header />
      <HeroSection />
      <Cards />
      <Testimonial />
      <StudentInfo />
      <Gallary />
      <Footer />
    </>
}
