import React, { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { ContactMessageTranslations } from "../../constants/ContactUsTranslation/ContactUsTranslation";

const ContactMessageForm = () => {
  const { language } = useLanguage();
  const t =
    ContactMessageTranslations[language] || ContactMessageTranslations.fa;

  const [formData, setFormData] = useState({
    message: "",
    name: "",
    email: "",
    website: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="mx-auto my-12 w-full max-w-[1320px] px-4">
      <div className="rounded-[32px] bg-white p-6 shadow-sm dark:border dark:border-[#333] dark:bg-[#232323] lg:p-12">
        <div className="mb-8 text-start">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-gray-100 lg:text-3xl">
            {t.formTitle}
          </h2>
          <p className="mt-2 text-sm text-zinc-400 dark:text-gray-300">
            {t.formSubtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <textarea
              name="message"
              rows={6}
              value={formData.message}
              onChange={handleChange}
              placeholder={t.messagePlaceholder}
              className="w-full resize-none rounded-[20px] bg-zinc-100 p-5 text-sm text-zinc-800 outline-none transition-colors placeholder:text-zinc-400 focus:bg-zinc-50 focus:ring-2 focus:ring-zinc-300 dark:bg-[#323232] dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:bg-[#383838] dark:focus:ring-[#0CBDE2]/30"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={t.namePlaceholder}
              className="h-14 w-full rounded-[16px] bg-zinc-100 px-5 text-sm text-zinc-800 outline-none transition-colors placeholder:text-zinc-400 focus:bg-zinc-50 focus:ring-2 focus:ring-zinc-300 dark:bg-[#323232] dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:bg-[#383838] dark:focus:ring-[#0CBDE2]/30"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t.emailPlaceholder}
              className="h-14 w-full rounded-[16px] bg-zinc-100 px-5 text-sm text-zinc-800 outline-none transition-colors placeholder:text-zinc-400 focus:bg-zinc-50 focus:ring-2 focus:ring-zinc-300 dark:bg-[#323232] dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:bg-[#383838] dark:focus:ring-[#0CBDE2]/30"
            />

            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder={t.websitePlaceholder}
              className="h-14 w-full rounded-[16px] bg-zinc-100 px-5 text-sm text-zinc-800 outline-none transition-colors placeholder:text-zinc-400 focus:bg-zinc-50 focus:ring-2 focus:ring-zinc-300 dark:bg-[#323232] dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:bg-[#383838] dark:focus:ring-[#0CBDE2]/30"
            />
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactMessageForm;
