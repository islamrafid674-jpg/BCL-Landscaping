import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Droplets, 
  Leaf, 
  Sprout, 
  BrickWall, 
  Hammer, 
  Layers, 
  LayoutGrid, 
  Shovel, 
  Fence, 
  Flower2, 
  Tent,
  Menu,
  X,
  ChevronRight,
  Star,
  Quote,
  Instagram,
  Facebook
} from 'lucide-react';

const BRAND_COLOR = '#15803d';

const services = [
  { name: 'Storm Water Drainage', icon: Droplets, desc: 'Effective drainage solutions to protect your property from water damage.' },
  { name: 'Turf Installation', icon: Leaf, desc: 'Premium natural turf laying for a lush, green, and healthy lawn.' },
  { name: 'Synthetic Grass', icon: Sprout, desc: 'Low-maintenance, evergreen artificial grass for any space.' },
  { name: 'Retaining Wall', icon: BrickWall, desc: 'Durable and aesthetic retaining walls for structural support and design.' },
  { name: 'Brick Laying', icon: Hammer, desc: 'Expert brickwork for pathways, walls, and decorative garden features.' },
  { name: 'Concrete', icon: Layers, desc: 'High-quality concrete pouring for driveways, patios, and foundations.' },
  { name: 'Decking', icon: LayoutGrid, desc: 'Custom timber and composite decking for perfect outdoor entertaining.' },
  { name: 'Excavation', icon: Shovel, desc: 'Professional site preparation, leveling, and earthmoving services.' },
  { name: 'Fencing', icon: Fence, desc: 'Secure and stylish fencing solutions for privacy and boundary marking.' },
  { name: 'Garden Beds', icon: Flower2, desc: 'Custom-designed garden beds to enhance your landscape\'s beauty.' },
  { name: 'Pergola', icon: Tent, desc: 'Beautiful custom pergolas to provide shade and outdoor living space.' },
];

const portfolio = [
  { img: 'https://scontent.fdac3-1.fna.fbcdn.net/v/t51.82787-15/531253264_17959783223976796_5941874104224850348_n.jpg?stp=dst-jpegr_tt6&_nc_cat=111&ccb=1-7&_nc_sid=13d280&_nc_ohc=-w9P5JifG9AQ7kNvwGwfRPx&_nc_oc=AdkWLLHYeIUPieaY6fPyexDu2_uCtHvGR0n5IUre5QJjkoqPniEjm5kJ5L68lAFWlhA&_nc_zt=23&se=-1&_nc_ht=scontent.fdac3-1.fna&_nc_gid=ALk8ogrUaEjdsY2q-AMomg&_nc_ss=8&oh=00_AfzqOBQNZGQTdyX_-xrAZS6Ichn4trSY0zmO5QjGeHajeg&oe=69B7B80D', title: 'Modern Patio & Decking' },
  { img: 'https://scontent.fdac3-2.fna.fbcdn.net/v/t51.82787-15/649154457_17982932471976796_3677407070260508556_n.jpg?stp=dst-jpegr_s590x590_tt6&_nc_cat=106&ccb=1-7&_nc_sid=13d280&_nc_ohc=JaEd6lQH-b4Q7kNvwFYYqX6&_nc_oc=Adma0tVLnb5rhz0fywpm2dI_jXq5uLbkhEG2GqFpmmRwuRB4jFjma3KW94I6RcGK6GI&_nc_zt=23&se=-1&_nc_ht=scontent.fdac3-2.fna&_nc_gid=zvLCeLa0d4Y3uTPeoC3xYA&_nc_ss=8&oh=00_Afz1fEGF4YLCMCMU9sVIMn2wA_COY88g1esEorL3DNSr2Q&oe=69B7C463', title: 'Retaining Wall & Garden' },
  { img: 'https://scontent.fdac3-1.fna.fbcdn.net/v/t51.82787-15/649238887_17982932483976796_6202851546266582229_n.jpg?stp=dst-jpegr_tt6&_nc_cat=111&ccb=1-7&_nc_sid=13d280&_nc_ohc=3iw-gWjFB84Q7kNvwFdV8OY&_nc_oc=AdmqAQ7pWhN3HJmWMfALiZW8X1MU-_D5gmRkeIYbfDbpz8VtsM8CsHt3o19oPTo_Zjo&_nc_zt=23&se=-1&_nc_ht=scontent.fdac3-1.fna&_nc_gid=akkMEJkW0HhTqkdP1-qWKg&_nc_ss=8&oh=00_AfzZYPJbHUEzkUY5_fbT4hRZlPNG5cxJ2dIjc4seD-b4MQ&oe=69B7CBCE', title: 'Synthetic Grass Installation' },
  { img: 'https://scontent.fdac3-1.fna.fbcdn.net/v/t39.30808-6/469325008_122190434078059281_6824677353067961053_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=2a1932&_nc_ohc=hAo6s6jnEtkQ7kNvwE4LxM-&_nc_oc=AdkZqKVA6s3j5orxRQfRwSv8k2Flk7rVPHf2bam9btA4rK-A9Vc7uP5zWZf1FLGJn_Q&_nc_zt=23&_nc_ht=scontent.fdac3-1.fna&_nc_gid=5WwMRwIrmh84JMPLO1U39g&_nc_ss=8&oh=00_AfxboyoK76zUiL6kWVcL174DzYA54AO4NbY8qZXJwej85w&oe=69B7DB45', title: 'Custom Pergola' },
  { img: 'https://scontent.fdac3-2.fna.fbcdn.net/v/t51.82787-15/608351437_17974970513976796_5559503780832080825_n.jpg?stp=dst-jpegr_tt6&_nc_cat=100&ccb=1-7&_nc_sid=13d280&_nc_ohc=CvJgrArU7ykQ7kNvwHdifs_&_nc_oc=Adk7RF4QBvpNZVTZDI0i0OOYj92vOMjl4dCwOrsPXcbSutpI3ofYGkk54pRsHPz8TG8&_nc_zt=23&se=-1&_nc_ht=scontent.fdac3-2.fna&_nc_gid=LuDSRK8b6fpWBLBl68iqsw&_nc_ss=8&oh=00_Afyr3N00R2bxRnn8mH_HvKpoBACpPINEvYSmcJqebJQOeA&oe=69B7D2DA', title: 'Concrete Driveway' },
  { img: 'https://images.unsplash.com/photo-1558905652-16a7e025555d?auto=format&fit=crop&q=80&w=800', title: 'Fencing & Boundary' },
];

const testimonials = [
  { name: 'Sarah Jenkins', city: 'Sydney, NSW', text: 'BCL Landscaping completely transformed our backyard. The new deck and retaining wall look absolutely stunning. Highly recommend their professional team!' },
  { name: 'Mark Thompson', city: 'Parramatta, NSW', text: 'Fantastic service from start to finish. They installed synthetic grass and a beautiful pergola. The price was unbeatable and the quality is top-notch.' },
  { name: 'Emily Chen', city: 'North Sydney, NSW', text: 'We needed urgent storm water drainage and some concrete work. BCL was prompt, gave a free quote, and delivered exactly what they promised. Great experience.' },
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-900 bg-white selection:bg-[#15803d] selection:text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-black/40 backdrop-blur-sm py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center cursor-pointer" onClick={() => scrollTo('home')}>
              <Leaf className={`h-8 w-8 ${isScrolled ? 'text-[#15803d]' : 'text-[#15803d]'}`} />
              <span className={`ml-2 text-2xl font-bold tracking-tight ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                BCL Landscaping
              </span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['Services', 'Why Us', 'Portfolio', 'Testimonials'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollTo(item.toLowerCase().replace(' ', '-'))}
                  className={`text-sm font-medium hover:text-[#15803d] transition-colors ${isScrolled ? 'text-gray-700' : 'text-gray-200'}`}
                >
                  {item}
                </button>
              ))}
              <div className="flex items-center space-x-4 border-l border-gray-300 pl-6">
                <a href="https://www.instagram.com/bcl_landscaping/" target="_blank" rel="noopener noreferrer" className={`hover:text-[#15803d] transition-colors ${isScrolled ? 'text-gray-700' : 'text-gray-200'}`}>
                  <Instagram className="h-5 w-5" />
                  <span className="sr-only">Instagram</span>
                </a>
                <a href="https://www.facebook.com/121691804366957?ref=NONE_xav_ig_profile_page_web" target="_blank" rel="noopener noreferrer" className={`hover:text-[#15803d] transition-colors ${isScrolled ? 'text-gray-700' : 'text-gray-200'}`}>
                  <Facebook className="h-5 w-5" />
                  <span className="sr-only">Facebook</span>
                </a>
              </div>
              <button 
                onClick={() => scrollTo('contact')}
                className="bg-[#15803d] hover:bg-[#166534] text-white px-6 py-2.5 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg shadow-[#15803d]/30"
              >
                Get a Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={isScrolled ? 'text-gray-900' : 'text-white'}>
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl py-4 flex flex-col space-y-4 px-6"
          >
            {['Services', 'Why Us', 'Portfolio', 'Testimonials', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollTo(item.toLowerCase().replace(' ', '-'))}
                className="text-left text-gray-800 font-medium text-lg py-2 border-b border-gray-100"
              >
                {item}
              </button>
            ))}
            <div className="flex items-center space-x-6 pt-2 pb-4">
              <a href="https://www.instagram.com/bcl_landscaping/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#15803d]">
                <Instagram className="h-6 w-6" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="https://www.facebook.com/121691804366957?ref=NONE_xav_ig_profile_page_web" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#15803d]">
                <Facebook className="h-6 w-6" />
                <span className="sr-only">Facebook</span>
              </a>
            </div>
          </motion.div>
        )}
      </nav>

      {/* 1. Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://dreamprojex.com/wp-content/uploads/2024/10/The-Significance-of-Hiring-a-Skilled-Landscape-Firm.webp" 
            alt="Beautiful landscaping patio" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left w-full pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white mb-6">
              <span className="flex h-2 w-2 rounded-full bg-[#15803d] mr-2 animate-pulse"></span>
              <span className="text-sm font-medium tracking-wide">Serving Sydney & Surrounding Areas</span>
            </div>
            <h1 className="font-['Times_New_Roman'] not-italic no-underline text-5xl md:text-[72px] leading-tight md:leading-[89px] font-extrabold text-white mb-6">
              Outdoor <span className="text-[#15803d]">Transformations</span>
            </h1>
            <p className="font-['Arial'] italic text-xl md:text-[23px] leading-relaxed md:leading-[38px] text-gray-200 mb-8 font-light">
              Landscaping, patios, pergolas, concrete & tree services. We bring your dream outdoor spaces to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button 
                onClick={() => scrollTo('contact')}
                className="bg-[#15803d] hover:bg-[#166534] text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-[#15803d]/30 flex items-center justify-center"
              >
                Get a Free Quote <ChevronRight className="ml-2 h-5 w-5" />
              </button>
              <a 
                href="tel:0424046339"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center"
              >
                <Phone className="mr-2 h-5 w-5" /> 0424 046 339
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white/50"
        >
          <div className="w-[30px] h-[50px] rounded-full border-2 border-white/30 flex justify-center p-2">
            <div className="w-1 h-3 bg-[#15803d] rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* 2. Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#15803d] font-bold tracking-wider uppercase text-sm mb-2">What We Do</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Our Premium Services</h3>
            <p className="text-lg text-gray-600">
              From residential gardens to commercial construction, we offer a comprehensive range of landscaping and outdoor restoration services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={service.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
              >
                <div className="w-14 h-14 rounded-xl bg-[#15803d]/10 flex items-center justify-center mb-6 group-hover:bg-[#15803d] transition-colors">
                  <service.icon className="h-7 w-7 text-[#15803d] group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{service.name}</h4>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us / USP Section */}
      <section id="why-us" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <img 
                  src="https://images.ctfassets.net/3cnw7q4l5405/4xG74GS4Bns3FwPPJACAsh/1c106012666ce43666cc63cc93f58bb1/Running_a_Successful_Landscape_Business.jpg" 
                  alt="Professional Landscaping Team" 
                  className="w-full h-auto rounded-3xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-8 -right-8 bg-[#15803d] p-8 rounded-3xl shadow-xl hidden md:block">
                  <p className="text-white font-bold text-4xl mb-1">100%</p>
                  <p className="text-green-50 font-medium">Satisfaction<br/>Guaranteed</p>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <h2 className="text-[#15803d] font-bold tracking-wider uppercase text-sm mb-2">Why Choose BCL</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                Building Better Outdoors for Every Client
              </h3>
              <p className="text-lg text-gray-600 mb-8">
                We pride ourselves on delivering top-tier landscaping solutions for residential, commercial, and construction projects. Our commitment to quality and unbeatable prices sets us apart.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: 'Free Quotes & Site Inspections', desc: 'No hidden fees. We assess your site and provide a transparent, unbeatable quote.' },
                  { title: 'Residential, Commercial & Construction', desc: 'Equipped to handle projects of any scale with professional precision.' },
                  { title: 'Expert Craftsmanship', desc: 'Years of experience ensuring every brick, plant, and paver is perfectly placed.' }
                ].map((item, i) => (
                  <div key={i} className="flex">
                    <div className="flex-shrink-0 mt-1">
                      <CheckCircle2 className="h-6 w-6 text-[#15803d]" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-xl font-bold text-gray-900">{item.title}</h4>
                      <p className="mt-1 text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-10 p-6 bg-gray-50 rounded-2xl border-l-4 border-[#15803d]">
                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />)}
                </div>
                <p className="italic text-gray-700 font-medium">"Unbeatable prices and exceptional quality. BCL completely revitalized our property!"</p>
                <p className="mt-2 text-sm font-bold text-gray-900">— Satisfied Client</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Portfolio / Gallery Section */}
      <section id="portfolio" className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-[#15803d] font-bold tracking-wider uppercase text-sm mb-2">Our Work</h2>
              <h3 className="text-4xl md:text-5xl font-extrabold mb-4">Recent Transformations</h3>
              <p className="text-gray-400 text-lg">Browse through our latest landscaping, paving, and garden construction projects.</p>
            </div>
            <button onClick={() => scrollTo('contact')} className="mt-6 md:mt-0 text-[#15803d] font-medium hover:text-white transition-colors flex items-center">
              Start Your Project <ChevronRight className="ml-1 h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolio.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer"
              >
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="text-xl font-bold text-white">{item.title}</h4>
                  <p className="text-[#15803d] text-sm font-medium mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">View Details</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section id="testimonials" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[#15803d] font-bold tracking-wider uppercase text-sm mb-2">Client Reviews</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">What Our Customers Say</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative"
              >
                <Quote className="absolute top-6 right-6 h-10 w-10 text-gray-100" />
                <div className="flex items-center mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-gray-700 text-lg mb-8 relative z-10">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.city}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Contact / CTA Section */}
      <section id="contact" className="py-24 bg-white relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[800px] h-[800px] bg-[#15803d]/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-gray-900 rounded-[3rem] overflow-hidden shadow-2xl">
            <div className="flex flex-col lg:flex-row">
              {/* Contact Info */}
              <div className="lg:w-5/12 p-12 lg:p-16 bg-[#15803d] text-white flex flex-col justify-between">
                <div>
                  <h3 className="text-3xl md:text-4xl font-extrabold mb-4">Ready for a Transformation?</h3>
                  <p className="text-green-50 text-lg mb-10">
                    Contact us today for a free quote and site inspection. Let's build the outdoor space you've always wanted.
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <Phone className="h-6 w-6 text-white mt-1" />
                      <div className="ml-4">
                        <p className="text-sm text-green-100 uppercase tracking-wider font-semibold">Call Us</p>
                        <a href="tel:0424046339" className="text-2xl font-bold hover:text-green-50 transition-colors">0424 046 339</a>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Mail className="h-6 w-6 text-white mt-1" />
                      <div className="ml-4">
                        <p className="text-sm text-green-100 uppercase tracking-wider font-semibold">Email Us</p>
                        <a href="mailto:bcllandscapes@gmail.com" className="text-xl font-bold hover:text-green-50 transition-colors break-all">bcllandscapes@gmail.com</a>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <MapPin className="h-6 w-6 text-white mt-1" />
                      <div className="ml-4">
                        <p className="text-sm text-green-100 uppercase tracking-wider font-semibold">Location</p>
                        <p className="text-xl font-bold">Sydney, NSW, Australia</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 pt-12 border-t border-white/20">
                  <p className="font-medium mb-4">Follow our latest projects:</p>
                  <div className="flex space-x-4">
                    <a href="https://www.instagram.com/bcl_landscaping/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-[#15803d] transition-all">
                      <span className="sr-only">Instagram</span>
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                      </svg>
                    </a>
                    <a href="https://www.facebook.com/121691804366957?ref=NONE_xav_ig_profile_page_web" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white hover:text-[#15803d] transition-all">
                      <span className="sr-only">Facebook</span>
                      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Contact Form */}
              <div className="lg:w-7/12 p-12 lg:p-16">
                <h3 className="text-2xl font-bold text-white mb-8">Send us a message</h3>
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#15803d] focus:border-transparent transition-all"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                      <input 
                        type="email" 
                        id="email" 
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#15803d] focus:border-transparent transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-400 mb-2">Service Needed</label>
                    <select 
                      id="service" 
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#15803d] focus:border-transparent transition-all appearance-none"
                    >
                      <option value="">Select a service...</option>
                      {services.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                      <option value="other">Other / Multiple</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                    <textarea 
                      id="message" 
                      rows={4} 
                      className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#15803d] focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    className="w-full bg-[#15803d] hover:bg-[#166534] text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg shadow-[#15803d]/20"
                  >
                    Book Your Free Quote Today
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 py-12 border-t border-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center mb-4 md:mb-0">
            <Leaf className="h-6 w-6 text-[#15803d]" />
            <span className="ml-2 text-xl font-bold text-white">BCL Landscaping</span>
          </div>
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} BCL Landscaping. All rights reserved. Serving Sydney, NSW.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <div className="flex space-x-4 mr-4">
              <a href="https://www.instagram.com/bcl_landscaping/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="https://www.facebook.com/121691804366957?ref=NONE_xav_ig_profile_page_web" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
            </div>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
