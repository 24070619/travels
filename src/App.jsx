import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import EventsDetails from "./pages/EventsDetails";
import Footer from "./components/Footer";
import TeamMembers from "./pages/TeamMember";
import RegisterEvent from "./pages/RegisterEvent";
import EventsPage from "./pages/EventPage";
import MyEvents from "./pages/RegisteredEvent";
import Calendar from "./pages/Calendar";
import Reviews from "./pages/Reviews";
import Contact from "./pages/Contact";
import Loader from "./components/Loader";
import TravelAIAgent from "./components/TravelAgent";
import { useState } from "react";
import { useEffect } from "react";
function App() {
    const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
  return <>
  {showLoader && <Loader onComplete={() => setShowLoader(false)} />}
    <TravelAIAgent />
  <Navbar />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/event/:id" element={<EventsDetails />} />
      <Route path="/register/:id" element={<RegisterEvent />} />
      <Route path="/events" element={<EventsPage />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/myevents" element={<MyEvents />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="/contact" element={<Contact />} />

    </Routes>
    <Footer />
  </>
}

export default App;
