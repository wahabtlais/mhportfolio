import React, { useState } from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

// ===== VALIDATION SCHEMA =====
const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Full name is required"),

  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),

  message: Yup.string()
    .min(10, "Message must be at least 10 characters")
    .required("Message is required"),
});

export default function Contact() {
  const [status, setStatus] = useState("");
  const [isSending, setIsSending] = useState(false);

  // SEND FORM FUNCTION
  const sendForm = async (values, resetForm) => {
    setIsSending(true);

    const formPayload = new FormData();
    formPayload.append("name", values.name);
    formPayload.append("email", values.email);
    formPayload.append("message", values.message);
    formPayload.append("access_key", "80f7138a-4a13-4a8d-b2e1-7e18bf62371f");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formPayload,
      });

      const result = await response.json();

      if (result.success) {
        setStatus("Message sent successfully!");
        resetForm();
        setTimeout(() => setStatus(""), 3000);
      } else {
        setStatus("Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      setStatus("Failed to send message.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* TITLE */}
        <h2
          className="text-center text-4xl md:text-5xl font-extrabold 
          text-transparent bg-gradient-to-r from-[#7b4bff] to-[#b18dff] bg-clip-text mb-16"
        >
          Contact Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* LEFT SIDE */}
          <div>
            <h3 className="text-3xl font-bold text-[#7b4bff] mb-4">
              Let’s Talk
            </h3>

            <p className="text-gray-300 leading-relaxed mb-8">
              I'm open to discussing web development projects or partnership
              opportunities.
            </p>

            <div className="space-y-6 text-gray-300">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 flex items-center justify-center 
                  rounded-lg bg-gradient-to-br from-[#7b4bff] to-[#a97dff] shadow-md"
                >
                  <FaMapMarkerAlt size={18} />
                </div>
                <span>Beirut, Lebanon</span>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 flex items-center justify-center 
                  rounded-lg bg-gradient-to-br from-[#7b4bff] to-[#a97dff] shadow-md"
                >
                  <FaEnvelope size={18} />
                </div>
                <a
                  href="mailto:mhamadalkak220@gmail.com"
                  className="hover:text-[#c39bff] transition"
                >
                  mhamadalkak220@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 flex items-center justify-center 
                  rounded-lg bg-gradient-to-br from-[#7b4bff] to-[#a97dff] shadow-md"
                >
                  <FaPhoneAlt size={18} />
                </div>
                <a
                  href="tel:+96176153852"
                  className="hover:text-[#c39bff] transition"
                >
                  +96176153852
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE FORM FORMik */}
          <div>
            <Formik
              initialValues={{ name: "", email: "", message: "" }}
              validationSchema={ContactSchema}
              onSubmit={(values, { resetForm }) => sendForm(values, resetForm)}
            >
              {() => (
                <Form className="w-full p-8 rounded-xl bg-[#0d0d14] border border-white/10 shadow-xl">
                  {/* NAME */}
                  <div className="mb-6">
                    <Field
                      type="text"
                      name="name"
                      placeholder="Full Name"
                      className="w-full px-4 py-3 border-2 border-gray-600 rounded-md 
                      bg-transparent text-white placeholder-gray-300 
                      focus:border-[#7b4bff] outline-none transition"
                    />
                    <ErrorMessage
                      name="name"
                      component="p"
                      className="text-red-400 text-sm mt-1"
                    />
                  </div>

                  {/* EMAIL */}
                  <div className="mb-6">
                    <Field
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      className="w-full px-4 py-3 border-2 border-gray-600 rounded-md 
                      bg-transparent text-white placeholder-gray-300 
                      focus:border-[#7b4bff] outline-none transition"
                    />
                    <ErrorMessage
                      name="email"
                      component="p"
                      className="text-red-400 text-sm mt-1"
                    />
                  </div>

                  {/* MESSAGE */}
                  <div className="mb-6">
                    <Field
                      as="textarea"
                      name="message"
                      placeholder="Your Message"
                      className="w-full px-4 py-4 border-2 border-gray-600 rounded-md 
                      bg-transparent text-white placeholder-gray-300 
                      focus:border-[#7b4bff] outline-none transition h-32"
                    />
                    <ErrorMessage
                      name="message"
                      component="p"
                      className="text-red-400 text-sm mt-1"
                    />
                  </div>

                  {/* STATUS */}
                  {status && (
                    <p className="text-center text-[#a97dff] mb-4">{status}</p>
                  )}

                  {/* BUTTON */}
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3 rounded-md text-lg font-semibold 
                    bg-gradient-to-r from-[#7b4bff] to-[#b18dff] text-white 
                    shadow-lg hover:opacity-90 transition active:scale-95"
                  >
                    {isSending ? "Sending..." : "Send Message"}
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
}
