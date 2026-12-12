"use client";

import { Reveal } from "../animations/Reveal";
import { useState } from "react";
import type { ContactFormType } from "@/types";
import { sendContactEmail } from "@/app/actions";
import { ContactFormInputs } from "./ContactFormInputs";
import { EmailSentView } from "./EmailSentView";

export const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [showEmailSentView, setShowEmailSentView] = useState(false);
  const [errorSendingEmail, setErrorSendingEmail] = useState(false);

  const handleSubmit = async (values: ContactFormType) => {
    setLoading(true);
    const res = await sendContactEmail(values);
    if (res) {
      setShowEmailSentView(true);
      setErrorSendingEmail(false);
    } else {
      setErrorSendingEmail(true);
    }
    setLoading(false);
  };

  return (
    <div className="flex w-full max-w-wide flex-col items-center px-5 pt-2 md:px-10">
      {!showEmailSentView && (
        <Reveal className="w-full">
          <ContactFormInputs
            loading={loading}
            errorSendingEmail={errorSendingEmail}
            handleSubmit={handleSubmit}
          />
        </Reveal>
      )}

      {showEmailSentView && (
        <EmailSentView onSendAnother={() => setShowEmailSentView(false)} />
      )}
    </div>
  );
};
