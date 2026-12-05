"use client";
// The contact form at the bottom of the site. Sends the message straight to an
// inbox using EmailJS, since there's no backend server to handle it otherwise.
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

export default function ContactForm() {
  // What the visitor has typed into each field so far.
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);   // true once the email has gone out
  const [error, setError] = useState("");    // any message to show if something goes wrong

  // Fires on every keystroke, updating just the field that changed.
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  // None of the three fields can be left empty.
  const isFormValid = () => {
    const { from_name, from_email, message } = formData;
    return from_name.trim() !== "" && from_email.trim() !== "" && message.trim() !== "";
  };

  // Runs when "Send Message" is clicked.
  const sendEmail = (e) => {
    e.preventDefault(); // stop the page from reloading, like a normal form submit would

    if (!isFormValid()) {
      setError("Please complete all fields before sending your message.");
      return;
    }

    setError("");
    // These three IDs just tell EmailJS which account/template to use — not secret keys.
    emailjs
      .send(
        "service_pcgxcow",
        "template_q6et97g",
        formData,
        "MiJhHTCU3UdEeKh_H"
      )
      .then(
        () => {
          setSent(true);
          setFormData({ from_name: "", from_email: "", message: "" });
        },
        (error) => {
          console.error("Email error:", error);
          setError("Your message could not be sent. Please try again.");
        }
      );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 mx-auto max-w-lg rounded-[2rem] bg-olive-deep p-8 text-cream shadow-[0_30px_60px_rgba(38,43,20,0.3)] md:p-10"
    >
      <p className="mb-2 text-xs uppercase tracking-[0.35em] text-sage">05</p>
      <h2 className="mb-6 font-display text-4xl font-semibold">
        Contact Me
      </h2>

      {/* Swap the form for a thank-you message once it's sent */}
      {sent ? (
        <p className="text-sage text-lg text-center">
          Message sent successfully! ✨
        </p>
      ) : (
        <form onSubmit={sendEmail} className="space-y-4">
          <div>
            <label htmlFor="from_name" className="block text-sm text-cream-deep mb-1">Name</label>
            <input
              type="text"
              id="from_name"
              name="from_name"
              value={formData.from_name}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl bg-cream text-olive-night border border-cream-deep focus:outline-none focus:ring-4 focus:ring-sage/50 transition"
            />
          </div>

          <div>
            <label htmlFor="from_email" className="block text-sm text-cream-deep mb-1">Email</label>
            <input
              type="email"
              id="from_email"
              name="from_email"
              value={formData.from_email}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl bg-cream text-olive-night border border-cream-deep focus:outline-none focus:ring-4 focus:ring-sage/50 transition"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm text-cream-deep mb-1">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="4"
              className="w-full p-3 rounded-xl bg-cream text-olive-night border border-cream-deep focus:outline-none focus:ring-4 focus:ring-sage/50 transition"
            ></textarea>
          </div>

          {/* Only shows up if validation or sending fails */}
          {error ? (
            <p className="text-sm text-amber-200">{error}</p>
          ) : null}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 rounded-full bg-sage text-olive-night font-semibold hover:bg-cream transition-colors cursor-pointer"
          >
            Send Message
          </motion.button>
        </form>
      )}
    </motion.div>
  );
}
