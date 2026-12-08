import React from "react";
import ContactHero from "../components/ContactUsPage/ContactHero";
import ContactIntroSection from "../components/ContactUsPage/ContactIntroSection";
import ContactMessageForm from "../components/ContactUsPage/ContactMessageForm";
import ContactLocationSection from "../components/ContactUsPage/ContactLocationSection";

const ContactUsPage = () => {
  return (
    <main>
      <ContactHero />
      <ContactIntroSection />
      <ContactMessageForm />
      <ContactLocationSection />
    </main>
  );
};

export default ContactUsPage;
