import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Training from "./sections/Training";
import Programs from "./sections/Programs";
import Coaches from "./sections/Coaches";
import Membership from "./sections/Membership";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

function App() {
  return (
    <main className="ip-dark-site min-h-screen bg-[#080808] text-[#F7F7F3]">
      <Navbar />
      <Hero />
      <Training />
      <Programs />
      <Coaches />
      <Membership />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
