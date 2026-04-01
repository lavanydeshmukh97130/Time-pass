import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BrochureSection from "./components/BrochureSection";
import Amenities from "./components/Amenities";
import PlotsTable from "./components/PlotsTable";
import LocationSection from "./components/LocationSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import AdminPage from "./components/AdminPage";
import OwnerAccessButton from "./components/OwnerAccessButton";

export default function App() {
  const isAdminRoute = window.location.pathname === "/admin";

  if (isAdminRoute) {
    return <AdminPage />;
  }

  return (
    <>
      <Navbar />
      <Hero />
      <BrochureSection />
      <Amenities />
      <PlotsTable />
      <LocationSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
      <OwnerAccessButton />
    </>
  );
}
