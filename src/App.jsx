import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import TopDestinations from "./components/Destinations/TopDestinations";
import Steps from "./components/Steps/Steps";
import Testimonials from "./components/Testimonials/Testimonials";
import Clients from "./components/Clients/Clients";
import Newsletter from "./components/Newsletter/Newsletter";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <div className="">
      <Navbar />
      <Hero />
      <Services/>
      <TopDestinations/>
      <Steps/>
      <Testimonials/>
      <Clients/>
      <Newsletter/>
      <Footer/>
    </div>
  );
}

export default App;
