
import React, { useState, useEffect } from 'react';
import { 
  Instagram, 
  Twitter, 
  Facebook, 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  Phone, 
  Mail, 
  Globe,
  Clock,
  Calendar
} from 'lucide-react';
import { TESTIMONIALS, MENU_DATA, BLOG_POSTS } from './constants';
import { MenuItem } from './types';

const App: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Once revealed, we can stop observing it
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    return () => {
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const faqs = [
    { q: "What are your operating hours?", a: "We are open daily from 8 AM to 2 AM." },
    { q: "Do you offer vegetarian/vegan options?", a: "Yes, we have a variety of plant-based dishes across our menu." },
    { q: "How far in advance should I make a reservation?", a: "We recommend booking at least 24-48 hours in advance, especially for weekends." },
    { q: "Can I bring your own wine?", a: "We have a curated wine list, but corkage fees apply for personal bottles." },
    { q: "Do you accommodate large groups or private events?", a: "Absolutely. Please contact our events team for details." },
    { q: "Can I make special requests for my reservation?", a: "Yes, please leave a note in your booking for allergies or special occasions." }
  ];

  return (
    <div className="min-h-screen">
      {/* Target for Home Link */}
      <div id="home" className="absolute top-0 left-0 w-full h-px -mt-20"></div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#FAF9F6]/90 backdrop-blur-sm border-b border-gray-100 py-4 px-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <a href="#home" className="font-serif text-xl font-bold tracking-widest text-[#B44C3D] hover:opacity-80 transition-opacity">
          Grace
        </a>
        
        <div className="hidden md:flex space-x-8 text-xs font-medium uppercase tracking-widest text-gray-500">
          <a href="#menu" className="hover:text-black transition-colors">Menu</a>
          <a href="#about" className="hover:text-black transition-colors">About</a>
          <a href="#blog" className="hover:text-black transition-colors">Blog</a>
          <a href="#reserve" className="hover:text-black transition-colors">Reservations</a>
          <a href="#contact" className="hover:text-black transition-colors">Contact</a>
        </div>

        <div className="flex items-center">
          {/* Operating Hours in Nav */}
          <div className="hidden lg:flex items-center space-x-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mr-8 border-r border-gray-200 pr-8">
            <Clock size={14} className="text-[#B44C3D]" />
            <span>Open Daily: 8 AM — 2 AM</span>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex space-x-4 mr-2">
              <Twitter size={16} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
              <Instagram size={16} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
            </div>
            <a 
              href="#reserve" 
              className="hidden sm:block bg-[#B44C3D] text-white px-4 py-2 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-[#9a3d31] transition-all"
            >
              Book Now
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-20 pb-16 px-4 text-center max-w-4xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl text-[#B44C3D] mb-6 italic animate-in fade-in slide-in-from-bottom-4 duration-1000">
          Discover Divine Dining at Grace
        </h1>
        <p className="text-gray-500 text-sm md:text-base mb-8 max-w-2xl mx-auto leading-relaxed">
          Grace is a culinary sanctuary nestled in the heart of New York, where refined elegance meets unparalleled gastronomy.
        </p>
        <a 
          href="#reserve" 
          className="inline-block bg-[#B44C3D] text-white px-8 py-3 rounded-md text-xs font-semibold tracking-widest uppercase hover:bg-[#9a3d31] transition-all transform hover:scale-105 active:scale-95"
        >
          Make a Reservation
        </a>

        <div className="mt-16 rounded-xl overflow-hidden shadow-2xl reveal">
          <img 
            src="https://picsum.photos/seed/dining/1600/800" 
            alt="Dining Room" 
            className="w-full h-[400px] md:h-[600px] object-cover"
          />
        </div>
      </header>

      {/* Testimonials */}
      <section className="py-20 px-4 max-w-6xl mx-auto reveal">
        <div className="flex justify-center mb-8">
          <div className="flex space-x-1 text-[#B44C3D]">
            {[...Array(5)].map((_, i) => <span key={i} className="text-xl">★</span>)}
          </div>
        </div>
        <h2 className="text-center font-serif text-3xl mb-12 italic">Exquisite Cuisine, Impeccable Service</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="text-center">
              <p className="text-gray-600 text-sm italic leading-relaxed mb-6">"{t.quote}"</p>
              <div className="font-medium text-xs tracking-widest uppercase">{t.author}</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-tighter mt-1">{t.source}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-24 bg-[#FCFBFA] border-y border-gray-100 scroll-mt-20 reveal">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-center font-serif text-4xl mb-2 italic">Our Menu</h2>
          <div className="dotted-line mb-12"></div>
          
          <div className="flex justify-center flex-wrap gap-4 md:gap-12 mb-16 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            {MENU_DATA.map((cat) => (
              <a 
                key={cat.title} 
                href={`#${cat.title.toLowerCase()}`} 
                className="hover:text-[#B44C3D] transition-colors border-b-2 border-transparent hover:border-[#B44C3D] pb-1"
              >
                {cat.title}
              </a>
            ))}
          </div>

          <div className="space-y-24">
            {MENU_DATA.map((category) => (
              <div key={category.title} id={category.title.toLowerCase()} className="scroll-mt-32 reveal">
                <h3 className="text-center font-serif text-2xl mb-12 italic text-[#B44C3D]">{category.title}</h3>
                <div className="space-y-6">
                  {category.items.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="group flex flex-col md:flex-row gap-6 items-start p-4 -mx-4 rounded-xl transition-all duration-300 hover:bg-white hover:shadow-md cursor-default"
                    >
                      <div className="w-full md:w-32 h-32 overflow-hidden rounded shadow-sm shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-baseline mb-2 border-b border-dotted border-gray-300 pb-1 group-hover:border-[#B44C3D]/30 transition-colors">
                          <h4 className="font-serif text-xl italic group-hover:text-[#B44C3D] transition-colors">{item.name}</h4>
                          <span className="text-[#B44C3D] font-medium italic">${item.price}</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed transition-colors group-hover:text-gray-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden text-center text-white reveal">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img 
          src="https://picsum.photos/seed/restaurant2/1920/1080" 
          alt="Atmosphere" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 px-4">
          <h2 className="font-serif text-3xl md:text-4xl mb-4 italic">Reserve Your Table Now and Prepare for an Unforgettable</h2>
          <h3 className="font-serif text-3xl md:text-4xl mb-10 italic">Dining Experience at Grace</h3>
          <a 
            href="#reserve" 
            className="inline-block bg-[#B44C3D] text-white px-10 py-3 rounded-md text-xs font-semibold tracking-widest uppercase border border-[#B44C3D] hover:bg-white hover:text-[#B44C3D] hover:border-white transition-all transform hover:scale-105"
          >
            Book a Table
          </a>
        </div>
      </section>

      {/* About Us */}
      <section id="about" className="py-24 px-4 max-w-4xl mx-auto scroll-mt-20 reveal">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl mb-6 italic">About Us</h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed italic mb-8">
            Grace was born 20 years ago from a shared vision of culinary excellence and hospitality, nurtured by a passion for creating unforgettable dining experiences. Our journey began with a simple desire: to offer a haven where guests could escape the ordinary and immerse themselves in a world of flavor, elegance, and grace.
          </p>
          <div className="font-serif text-2xl text-[#B44C3D] italic mt-12 mb-4">"our dedicated team is the heart and soul behind every exceptional dining experience"</div>
          <div className="dotted-line"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <img src="https://picsum.photos/seed/kitchen1/800/600" alt="Kitchen" className="w-full aspect-[4/3] object-cover rounded shadow-sm hover:shadow-md transition-shadow" />
          <img src="https://picsum.photos/seed/kitchen2/800/600" alt="Plating" className="w-full aspect-[4/3] object-cover rounded shadow-sm hover:shadow-md transition-shadow" />
          <img src="https://picsum.photos/seed/kitchen3/800/600" alt="Chef" className="w-full aspect-[4/3] object-cover rounded shadow-sm hover:shadow-md transition-shadow" />
          <img src="https://picsum.photos/seed/kitchen4/800/600" alt="Detail" className="w-full aspect-[4/3] object-cover rounded shadow-sm hover:shadow-md transition-shadow" />
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24 bg-[#FCFBFA] scroll-mt-20 reveal">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-center font-serif text-4xl mb-2 italic">Recent Blog Posts</h2>
          <div className="dotted-line mb-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            {BLOG_POSTS.map((post, idx) => (
              <div key={idx} className="flex gap-4 items-start group cursor-pointer reveal" style={{ transitionDelay: `${idx * 100}ms` }}>
                <div className="w-32 shrink-0 h-24 overflow-hidden rounded shadow-sm">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                </div>
                <div className="flex-1">
                  <span className="text-[10px] text-[#B44C3D] uppercase tracking-widest font-bold mb-1 block">{post.date}</span>
                  <h4 className="font-serif text-lg leading-tight mb-2 italic hover:text-[#B44C3D] transition-colors">{post.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{post.excerpt}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-20 italic text-gray-400 text-sm">
            From mouthwatering dishes to insider tips and behind-the-scenes glimpses into the culinary world.
            <div className="mt-8">
              <button className="border border-gray-200 px-8 py-2 rounded text-[10px] uppercase tracking-widest font-bold hover:bg-gray-100 hover:border-gray-400 transition-all">
                Visit Our Blog
              </button>
            </div>
            <div className="dotted-line mt-12"></div>
          </div>
        </div>
      </section>

      {/* Reserve A Table */}
      <section id="reserve" className="py-24 px-4 max-w-6xl mx-auto scroll-mt-20 reveal">
        <h2 className="text-center font-serif text-4xl mb-4 italic">Reserve A Table</h2>
        <p className="text-center text-gray-400 text-sm mb-16 italic">Welcome to Grace! We're delighted that you're considering joining us for an unforgettable dining experience.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Reservation Widget */}
          <div className="bg-white p-6 rounded shadow-xl border border-gray-100 reveal">
            <h4 className="text-[10px] uppercase font-bold tracking-widest text-center mb-6">Make a Reservation</h4>
            <div className="space-y-4">
              <div className="relative">
                <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="date" 
                  defaultValue="2024-06-25" 
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded text-xs focus:outline-none focus:border-[#B44C3D] transition-colors" 
                />
              </div>
              <div className="relative">
                <Clock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <select className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded text-xs focus:outline-none appearance-none cursor-pointer">
                  <option>7:00 PM</option>
                  <option>7:30 PM</option>
                  <option>8:00 PM</option>
                  <option>8:30 PM</option>
                </select>
              </div>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">👤</div>
                <select className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded text-xs focus:outline-none appearance-none cursor-pointer">
                  <option>2 People</option>
                  <option>3 People</option>
                  <option>4 People</option>
                  <option>Large Group (5+)</option>
                </select>
              </div>
              <button className="w-full bg-[#B44C3D] text-white py-2 rounded text-[10px] uppercase tracking-widest font-bold hover:bg-[#9a3d31] transition-all transform active:scale-95">
                Find a Table
              </button>
              <div className="text-center mt-4">
                 <span className="text-[#B44C3D] text-[10px] font-bold italic tracking-wider opacity-70">POWERED BY OPENTABLE</span>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="text-center space-y-8 reveal" style={{ transitionDelay: '100ms' }}>
            <div>
              <h5 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2">Opening Hours</h5>
              <p className="text-xs text-gray-600">All Days: 8 AM - 2 AM</p>
            </div>
            <div>
              <h5 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2">Address</h5>
              <p className="text-xs text-gray-600 leading-relaxed">Divine Dining Inc.<br/>789 Culinary Avenue<br/>City, State, Zip Code<br/>Country</p>
            </div>
            <div>
              <h5 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2">Phone</h5>
              <p className="text-xs text-gray-600 hover:text-[#B44C3D] cursor-pointer transition-colors">(123) 456-7890</p>
            </div>
            <button className="border border-gray-200 px-8 py-2 rounded text-[10px] uppercase tracking-widest font-bold hover:bg-gray-100 transition-colors">
              Get Directions
            </button>
          </div>

          {/* Mini Map */}
          <div className="rounded overflow-hidden shadow-md border border-gray-100 h-64 relative bg-gray-200 group reveal" style={{ transitionDelay: '200ms' }}>
             <img 
              src="https://picsum.photos/seed/map/600/400" 
              alt="Map Location" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
             />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-[#B44C3D] p-3 rounded-full shadow-lg animate-bounce">
                   <MapPin size={24} className="text-white" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Visual Break */}
      <section className="h-[400px] w-full overflow-hidden reveal">
        <img 
          src="https://picsum.photos/seed/atmosphere/1920/800" 
          alt="Atmosphere" 
          className="w-full h-full object-cover" 
        />
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 max-w-4xl mx-auto text-center scroll-mt-20 reveal">
        <h2 className="font-serif text-4xl mb-4 italic">Contact Us</h2>
        <p className="text-gray-400 text-xs md:text-sm mb-12 italic">To reserve a private dining experience or inquire about hosting an event, kindly reach out to us using the following contact information:</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-center reveal">
          <div>
            <h5 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2">Email</h5>
            <p className="text-xs text-gray-600 hover:text-[#B44C3D] cursor-pointer transition-colors">info@grace.com</p>
          </div>
          <div>
            <h5 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2">Phone</h5>
            <p className="text-xs text-gray-600 hover:text-[#B44C3D] cursor-pointer transition-colors">(123) 456-7890</p>
          </div>
          <div>
            <h5 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-2">Socials</h5>
            <div className="flex justify-center space-x-4 text-[10px] font-medium text-gray-400">
              <span className="hover:text-black cursor-pointer transition-colors">X/Twitter</span>
              <span className="hover:text-black cursor-pointer transition-colors">Instagram</span>
              <span className="hover:text-black cursor-pointer transition-colors">Facebook</span>
              <span className="hover:text-black cursor-pointer transition-colors">TikTok</span>
            </div>
          </div>
        </div>

        <h3 className="font-serif text-2xl mb-10 italic reveal">FAQs</h3>
        <div className="space-y-2 text-left max-w-2xl mx-auto reveal">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border border-gray-200 rounded bg-white overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 flex justify-between items-center text-xs font-medium tracking-tight hover:bg-gray-50 transition-colors"
              >
                <span>{faq.q}</span>
                {openFaq === idx ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-4 text-xs text-gray-400 italic bg-gray-50/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FAF9F6] border-t border-gray-100 py-24 px-4 text-center reveal">
        <div className="max-w-4xl mx-auto">
          <a href="#home" className="font-serif text-3xl font-bold tracking-widest text-[#B44C3D] mb-6 inline-block hover:opacity-80 transition-opacity">
            Grace
          </a>
          <p className="text-gray-400 text-xs max-w-sm mx-auto leading-relaxed mb-12 italic">
            Grace is a culinary sanctuary nestled in the heart of New York, where refined elegance meets unparalleled gastronomy.
          </p>
          
          <div className="dotted-line mb-12"></div>
          
          <div className="mb-12 reveal">
            <h5 className="text-[10px] uppercase font-bold tracking-[0.3em] text-gray-400 mb-6">Pages</h5>
            <div className="flex justify-center space-x-8 text-[10px] font-bold uppercase tracking-widest text-gray-600">
              <a href="#home" className="hover:text-[#B44C3D] transition-colors">Home</a>
              <a href="#menu" className="hover:text-[#B44C3D] transition-colors">Menu</a>
              <a href="#blog" className="hover:text-[#B44C3D] transition-colors">Blog</a>
              <a href="#" className="hover:text-[#B44C3D] transition-colors">Privacy Policy</a>
            </div>
          </div>

          <div className="mb-12 reveal">
            <h5 className="text-[10px] uppercase font-bold tracking-[0.3em] text-gray-400 mb-6">Contact Us</h5>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-300 block mb-1">Email</span>
                <span className="text-xs text-gray-600">info@grace.com</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-300 block mb-1">Phone</span>
                <span className="text-xs text-gray-600">(123) 456-7890</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-300 block mb-1">Socials</span>
                <div className="flex justify-center space-x-4 text-[10px] font-bold text-gray-600 uppercase tracking-tighter">
                  <span className="cursor-pointer hover:text-[#B44C3D] transition-colors">X/Twitter</span>
                  <span className="cursor-pointer hover:text-[#B44C3D] transition-colors">Instagram</span>
                  <span className="cursor-pointer hover:text-[#B44C3D] transition-colors">Facebook</span>
                  <span className="cursor-pointer hover:text-[#B44C3D] transition-colors">TikTok</span>
                </div>
              </div>
            </div>
          </div>

          <div className="dotted-line mb-8"></div>
          
          <div className="flex flex-col md:flex-row justify-between items-center text-[10px] font-medium text-gray-300 tracking-widest uppercase gap-4">
            <div>Designed by <span className="font-bold text-gray-500">Framer by Thaar</span></div>
            <div>© Copyright 2024 • All Rights Reserved</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
