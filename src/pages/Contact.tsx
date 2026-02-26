import { useState, FormEvent, ChangeEvent } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MessageSquare, Send, CheckCircle } from "lucide-react";

const Contact = () => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    service: "",
    message: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xwvnybkb", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormState({ name: "", email: "", service: "", message: "" });
        setTimeout(() => setIsSubmitted(false), 8000);
      } else {
        alert("There was an error submitting the form. Please try again or contact us directly.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      alert("There was an error submitting the form. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Book <span className="text-gold">Consultation</span>
          </motion.h1>
          <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
            Experience excellence. Our team is ready to deliver refined solutions tailored for your distinction.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-12"
          >
            <div className="glass p-10 rounded-3xl space-y-8">
              <h2 className="text-3xl font-bold mb-8">Direct Contact</h2>
              
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors duration-500">
                  <Mail className="w-5 h-5 text-gold group-hover:text-black" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Email Us</p>
                  <p className="text-lg font-medium">gardenlifeinvestment26@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors duration-500">
                  <Phone className="w-5 h-5 text-gold group-hover:text-black" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Call Us</p>
                  <p className="text-lg font-medium">+264 85 217 5960</p>
                </div>
              </div>

              <a 
                href="https://wa.me/264852175960" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-6 group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500 transition-colors duration-500">
                  <MessageSquare className="w-5 h-5 text-emerald-500 group-hover:text-white" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">WhatsApp</p>
                  <p className="text-lg font-medium">Chat with an Executive</p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            {isSubmitted ? (
              <div className="glass p-12 rounded-3xl text-center space-y-6">
                <div className="w-20 h-20 bg-gold/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10 text-gold" />
                </div>
                <h2 className="text-3xl font-bold">Inquiry Received</h2>
                <p className="text-white/60">An executive consultant will review your request and contact you within 24 hours.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-gold font-bold uppercase tracking-widest text-xs hover:underline"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass p-10 md:p-12 rounded-3xl space-y-8">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                  <input 
                    required
                    type="text" 
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                  <input 
                    required
                    type="email" 
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors"
                    placeholder="email@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="service" className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Service Interested In</label>
                  <select 
                    id="service"
                    name="service"
                    value={formState.service}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors appearance-none"
                  >
                    <option value="" className="bg-neutral-900">Select a service</option>
                    <option value="creative" className="bg-neutral-900">Creative & Branding</option>
                    <option value="it" className="bg-neutral-900">IT & Digital Solutions</option>
                    <option value="music" className="bg-neutral-900">Music Education</option>
                    <option value="recording" className="bg-neutral-900">Audio Production</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Your Message</label>
                  <textarea 
                    required
                    id="message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold transition-colors resize-none"
                    placeholder="How can we serve you?"
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-gold text-black font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-gold-light transition-all duration-500 flex items-center justify-center gap-3 group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Submit Inquiry"}
                  {!isSubmitting && <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
