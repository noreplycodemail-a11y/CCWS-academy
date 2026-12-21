import ContactHero from "../components/contact/ContactHero";
import ContactEnquiry from "../components/contact/ContactEnquiry";
import VisitAcademy from "../components/contact/VisitAcademy";
import Footer from "../components/layout/Footer";

const Contact = () => {
  return (
    <>
      <main>
        <ContactHero />
        <ContactEnquiry />
        <VisitAcademy />
      </main>

      <Footer />
    </>
  );
};

export default Contact;