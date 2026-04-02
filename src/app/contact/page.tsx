"use client";

import React, { useState } from "react";
import {
  Typography,
  Input,
  Textarea,
  Button,
  Card,
  CardBody,
} from "@material-tailwind/react";
import { Magnetic } from "@/components/reactbits/Magnetic";
import { Reveal } from "@/components/reactbits/Reveal";
import { contactMethods, serviceOptions } from "./contactData";

const MTTypography = Typography as unknown as React.ComponentType<Record<string, unknown>>;
const MTInput = Input as unknown as React.ComponentType<Record<string, unknown>>;
const MTTextarea = Textarea as unknown as React.ComponentType<Record<string, unknown>>;
const MTCard = Card as unknown as React.ComponentType<Record<string, unknown>>;
const MTCardBody = CardBody as unknown as React.ComponentType<Record<string, unknown>>;
const MTButton = Button as unknown as React.ComponentType<Record<string, unknown>>;


const icons = {
  location: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
      <path d="M12 2.25c-4.556 0-8.25 3.694-8.25 8.25 0 5.5 7.013 11.002 7.31 11.233a1.5 1.5 0 001.88 0c.297-.231 7.31-5.733 7.31-11.233 0-4.556-3.694-8.25-8.25-8.25zm0 12a3.75 3.75 0 110-7.5 3.75 3.75 0 010 7.5z" />
    </svg>
  ),
  call: (
   <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
        />
      </svg>
  ),
  email: (
   <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-6 h-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
        />
      </svg>
  ),
};

const ContactMethod = ({
  method,
  delay,
}: {
  method: typeof contactMethods[number];
  delay: number;
}) => (
  <Reveal delay={delay} y={10}>
    <div className="flex items-start gap-4">
      <div className="p-3 bg-primary-100 rounded-full text-primary-600">
       {icons[method.icon as keyof typeof icons]}

      </div>
      <div>
        <MTTypography variant="h6" className="text-gray-900">
          {method.title}
        </MTTypography>
        <MTTypography className="font-normal text-gray-600">
          {method.info}
        </MTTypography>
      </div>
    </div>
  </Reveal>
);

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("Enquiry Sent Successfully!");
        setFormData({ name: "", email: "", phone: "", service: "", message: "" });
      } else {
        alert("Something went wrong!");
      }
    } catch {
      alert("Server error!");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">

        <div className="flex flex-col justify-center">
          <Reveal>
            <MTTypography className="mb-2 font-bold uppercase tracking-widest text-primary-600">
              Get in Touch
            </MTTypography>
          </Reveal>

          <Reveal delay={0.08}>
            <MTTypography className="mb-6 font-serif text-gray-900 text-3xl">
              Let's Start a Conversation
            </MTTypography>
          </Reveal>

          <Reveal delay={0.14}>
            <MTTypography className="mb-8 text-gray-600">
              Have a question or want to book a session? Fill out the form or reach us directly.
            </MTTypography>
          </Reveal>

          <div className="space-y-6">
            {contactMethods.map((method, idx) => (
              <ContactMethod key={idx} method={method} delay={0.06 + idx * 0.06} />
            ))}
          </div>
        </div>

        <Reveal delay={0.08} y={18}>
          <MTCard className="shadow-2xl">
            <MTCardBody className="p-8">
              <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <MTInput label="Your Name" name="name" value={formData.name} onChange={handleChange} />
                <MTInput label="Email Address" name="email" value={formData.email} onChange={handleChange} />
                <MTInput label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} />

                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-gray-900 outline-none transition-colors focus:border-primary-500 focus:ring-2 focus:ring-primary-200"
                >
                  <option value="">Select Service</option>
                  {serviceOptions.map((opt, idx) => (
                    <option key={idx} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>


              
                <MTTextarea label="Message" rows={4} name="message" value={formData.message} onChange={handleChange} />

                <Magnetic className="w-full">
                  <MTButton type="submit" fullWidth className="px-8 py-3 rounded-full bg-primary-500 text-white">
                    Send Enquiry
                  </MTButton>
                </Magnetic>
              </form>
            </MTCardBody>
          </MTCard>
        </Reveal>
      </div>
    </div>
  );
}
