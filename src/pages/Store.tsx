import { useState, FormEvent, ChangeEvent } from "react";
import { motion } from "motion/react";
import { ShoppingCart, Search, Filter, ShoppingBag, Lock, Send, CheckCircle } from "lucide-react";

const Store = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xwvnybkb", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          email, 
          subject: "Newsletter Subscription - Store Page" 
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setEmail("");
        setTimeout(() => setIsSubmitted(false), 8000);
      }
    } catch (error) {
      console.error("Newsletter error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };
  const categories = ["All Collections", "Apparel", "Digital Assets", "Music Gear", "Exclusive"];
  
  const placeholders = [
    { name: "Executive Signature Series", price: "$299.00", category: "Apparel" },
    { name: "Digital Production Bundle", price: "$149.00", category: "Digital Assets" },
    { name: "Premium Studio Headphones", price: "$450.00", category: "Music Gear" },
    { name: "Artistic Development Kit", price: "$199.00", category: "Exclusive" },
    { name: "Luxury Brand Stationery", price: "$85.00", category: "Apparel" },
    { name: "Masterclass Access Pass", price: "$599.00", category: "Digital Assets" },
  ];

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-sans font-bold mb-4 tracking-tighter">
              Online <span className="text-gold">Store</span>
            </h1>
            <div className="inline-block px-6 py-2 bg-gold/10 border border-gold/30 rounded-full mb-8">
              <span className="text-gold font-sans font-bold tracking-[0.3em] uppercase text-sm">Coming Soon</span>
            </div>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-serif italic leading-relaxed">
              “Shop our exclusive premium products here very soon. All categories, items, and checkout will be available shortly. Stay tuned!”
            </p>
          </motion.div>
        </div>

        {/* Store Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12 glass p-6 rounded-2xl border-white/5">
          <div className="flex items-center gap-8 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto no-scrollbar">
            {categories.map((cat, i) => (
              <button
                key={i}
                disabled
                className={`text-[10px] font-sans uppercase tracking-[0.2em] font-bold whitespace-nowrap transition-colors ${
                  i === 0 ? "text-gold" : "text-white/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-grow md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
              <input
                type="text"
                disabled
                placeholder="Search products..."
                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-12 pr-4 text-xs font-sans focus:outline-none opacity-50 cursor-not-allowed"
              />
            </div>
            <button disabled className="p-2 glass rounded-full text-white/40 cursor-not-allowed">
              <Filter className="w-4 h-4" />
            </button>
            <div className="relative">
              <button disabled className="p-2 glass rounded-full text-gold cursor-not-allowed">
                <ShoppingCart className="w-5 h-5" />
              </button>
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold text-black text-[8px] font-sans font-bold rounded-full flex items-center justify-center">0</span>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {placeholders.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <div className="glass rounded-3xl overflow-hidden border-white/5 transition-all duration-500 group-hover:border-gold/30 luxury-shadow">
                {/* Product Image Placeholder */}
                <div className="aspect-[4/5] relative bg-white/5 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShoppingBag className="w-12 h-12 text-white/5" />
                  </div>
                  <img
                    src={`https://picsum.photos/seed/${i + 50}/600/800?blur=10`}
                    alt="Product Placeholder"
                    className="w-full h-full object-cover opacity-30 mix-blend-overlay grayscale"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Coming Soon Overlay */}
                  <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2">
                      <Lock className="w-6 h-6 text-gold" />
                      <span className="text-[10px] font-sans uppercase tracking-[0.3em] font-bold text-gold">Locked</span>
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-[10px] font-sans uppercase tracking-widest text-gold mb-1 font-bold">{item.category}</p>
                      <h3 className="text-xl font-sans font-bold text-white/90 group-hover:text-white transition-colors">{item.name}</h3>
                    </div>
                    <span className="text-lg font-serif italic text-white/40">{item.price}</span>
                  </div>
                  
                  <p className="text-sm text-white/30 font-serif italic mb-8 line-clamp-2">
                    Premium quality material and executive design for the discerning professional.
                  </p>

                  <button
                    disabled
                    className="w-full py-4 border border-white/10 rounded-xl text-[10px] font-sans uppercase tracking-[0.2em] font-bold text-white/20 cursor-not-allowed transition-all group-hover:border-gold/20 group-hover:text-white/40"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 text-center glass p-12 rounded-[40px] border-gold/10"
        >
          <h2 className="text-3xl font-sans font-bold mb-6">Be the First to Know</h2>
          <p className="text-white/50 mb-10 max-w-md mx-auto font-serif italic">
            Subscribe to our executive newsletter to receive exclusive early access when the Garden Life Online Store launches.
          </p>
          
          {isSubmitted ? (
            <div className="flex flex-col items-center gap-4 text-gold">
              <CheckCircle className="w-10 h-10" />
              <p className="font-bold uppercase tracking-widest text-sm">You're on the list!</p>
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-grow bg-white/5 border border-white/10 rounded-full px-6 py-4 text-sm font-sans focus:outline-none focus:border-gold transition-colors"
                disabled={isSubmitting}
              />
              <button 
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-4 bg-gold text-black rounded-full text-xs font-sans font-bold uppercase tracking-widest hover:bg-gold-light transition-all disabled:opacity-50"
              >
                {isSubmitting ? "Joining..." : "Notify Me"}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Store;
