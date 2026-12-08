import React from "react";
import ContactMap from "./ContactMap";
import ContactInfoCard from "./ContactInfoCard";
import { useLanguage } from "../../context/LanguageContext";

const ContactLocationSection = () => {
  const { language } = useLanguage();
  const isRtl = language === "fa" || language === "ar";

  return (
    <section className="mx-auto my-12 w-full max-w-[1320px] px-4">
      <div
        className={`grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8 ${
          isRtl ? "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1" : ""
        }`}
      >
        <ContactMap />
        <ContactInfoCard />
      </div>
    </section>
  );
};

export default ContactLocationSection;
