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
    <main className="min-h-screen bg-[#F7F7F3] text-[#161616]">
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