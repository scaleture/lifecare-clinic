import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, MapPin, Clock, Star, ArrowRight, Check, Heart, Shield, Users, Award } from 'lucide-react'

const WA_NUMBER = '919876543210'

const services = [
  { icon: Heart, title: 'Cardiology', desc: 'Heart health & cardiovascular care' },
  { icon: Shield, title: 'General Medicine', desc: 'Primary healthcare services' },
  { icon: Users, title: 'Pediatrics', desc: 'Child healthcare specialists' },
  { icon: Award, title: 'Diagnostics', desc: 'Advanced lab & imaging services' },
]

const doctors = [
  { name: 'Dr. Rajesh Kumar', spec: 'Cardiologist', exp: '15+ Years', img: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop' },
  { name: 'Dr. Priya Sharma', spec: 'Pediatrician', exp: '12+ Years', img: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop' },
  { name: 'Dr. Amit Patel', spec: 'General Physician', exp: '10+ Years', img: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop' },
]

const testimonials = [
  { name: 'Ravi Mohan', text: 'Excellent care! The doctors were very attentive and the staff was extremely helpful throughout my treatment.', rating: 5 },
  { name: 'Sunita Devi', text: 'Best clinic in Meerut. Very clean infrastructure and professional healthcare services.', rating: 5 },
  { name: 'Mohammad Irfan', text: 'My daughter received wonderful pediatric care. Highly recommend LifeCare Clinic to all parents.', rating: 5 },
]

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex justify-between items-center transition-all duration-300 ${true ? 'py-4' : 'py-6'}`}>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Heart className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold text-slate-900" style={{ fontFamily: 'Playfair Display, serif' }}>LifeCare Clinic</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <a href="#services" className="hover:text-emerald-600 transition-colors">Services</a>
              <a href="#doctors" className="hover:text-emerald-600 transition-colors">Doctors</a>
              <a href="#about" className="hover:text-emerald-600 transition-colors">About</a>
              <a href="#testimonials" className="hover:text-emerald-600 transition-colors">Reviews</a>
              <a href="#contact" className="bg-emerald-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-emerald-700 transition-colors">
                Book Appointment
              </a>
            </div>

            <button className="md:hidden text-slate-700" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-100"
            >
              <div className="px-4 py-4 space-y-3">
                <a href="#services" className="block py-2 text-slate-700 font-medium" onClick={() => setMobileMenuOpen(false)}>Services</a>
                <a href="#doctors" className="block py-2 text-slate-700 font-medium" onClick={() => setMobileMenuOpen(false)}>Doctors</a>
                <a href="#about" className="block py-2 text-slate-700 font-medium" onClick={() => setMobileMenuOpen(false)}>About</a>
                <a href="#testimonials" className="block py-2 text-slate-700 font-medium" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
                <a href="#contact" className="block bg-emerald-600 text-white px-5 py-3 rounded-full font-semibold text-center" onClick={() => setMobileMenuOpen(false)}>Book Appointment</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Star size={16} className="fill-emerald-600" />
                #1 Multi-Specialty Clinic in Meerut
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Your Health is Our{' '}
                <span className="text-emerald-600">Priority</span>
              </h1>
              
              <p className="text-lg text-slate-600 mb-8 max-w-xl">
                Experience world-class healthcare with our team of experienced doctors, modern facilities, and patient-centered approach to treatment.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-emerald-700 transition-all hover:scale-105">
                  Book Appointment
                  <ArrowRight size={18} />
                </a>
                <a href={`https://wa.me/${WA_NUMBER}`} className="inline-flex items-center justify-center gap-2 bg-white text-slate-700 px-8 py-4 rounded-full font-semibold border border-slate-200 hover:border-emerald-600 transition-all">
                  <Phone size={18} />
                  Call Now
                </a>
              </div>

              <div className="flex items-center gap-8">
                <div>
                  <p className="text-3xl font-bold text-slate-900">15+</p>
                  <p className="text-slate-500 text-sm">Years Experience</p>
                </div>
                <div className="w-px h-12 bg-slate-200"></div>
                <div>
                  <p className="text-3xl font-bold text-slate-900">10k+</p>
                  <p className="text-slate-500 text-sm">Happy Patients</p>
                </div>
                <div className="w-px h-12 bg-slate-200"></div>
                <div>
                  <p className="text-3xl font-bold text-slate-900">4.9</p>
                  <p className="text-slate-500 text-sm">Rating</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop" 
                  alt="Doctor consultation" 
                  className="rounded-3xl shadow-2xl w-full"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                    <Check className="text-emerald-600" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">ISO Certified</p>
                    <p className="text-sm text-slate-500">Healthcare Quality</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-emerald-600/10 rounded-full blur-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 md:py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Our Services
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Comprehensive healthcare services under one roof
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-slate-50 p-6 rounded-2xl hover:shadow-lg transition-all"
              >
                <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="text-emerald-600" size={28} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-slate-600 text-sm">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-16 md:py-24 bg-emerald-900 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop" 
                alt="Medical team" 
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Caring for Your Health Since 2010
              </h2>
              <p className="text-emerald-100 mb-6 leading-relaxed">
                LifeCare Clinic has been providing exceptional healthcare services to the community for over 15 years. Our commitment to quality care and patient satisfaction has made us one of the most trusted names in healthcare.
              </p>
              
              <div className="space-y-4">
                {['State-of-the-art medical equipment', '24/7 emergency services', 'Insurance & cashless facilities', 'Home sample collection'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Check className="text-emerald-400 flex-shrink-0" size={20} />
                    <span className="text-emerald-100">{item}</span>
                  </div>
                ))}
              </div>

              <a href="#contact" className="inline-flex items-center gap-2 bg-white text-emerald-900 px-8 py-4 rounded-full font-semibold mt-8 hover:bg-emerald-50 transition-colors">
                Learn More
                <ArrowRight size={18} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section id="doctors" className="py-16 md:py-24 bg-slate-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Meet Our Doctors
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Expert team of specialists dedicated to your health
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {doctors.map((doctor, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
              >
                <img src={doctor.img} alt={doctor.name} className="w-full h-64 object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-slate-900">{doctor.name}</h3>
                  <p className="text-emerald-600 font-medium">{doctor.spec}</p>
                  <p className="text-slate-500 text-sm mt-2">{doctor.exp} Experience</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 md:py-24 bg-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              What Patients Say
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Thousands of satisfied patients trust us with their health
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-50 p-6 rounded-2xl"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="fill-amber-400 text-amber-400" size={18} />
                  ))}
                </div>
                <p className="text-slate-600 mb-4 leading-relaxed">"{testimonial.text}"</p>
                <p className="font-bold text-slate-900">{testimonial.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 bg-slate-900 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                Book Your Appointment Today
              </h2>
              <p className="text-slate-400 mb-8">
                Take the first step towards better health. Our team is here to help you.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-600/20 rounded-xl flex items-center justify-center">
                    <MapPin className="text-emerald-400" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">Location</p>
                    <p className="text-slate-400">Meerut, Uttar Pradesh</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-600/20 rounded-xl flex items-center justify-center">
                    <Phone className="text-emerald-400" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">Phone</p>
                    <p className="text-slate-400">+91 {WA_NUMBER.slice(2)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-600/20 rounded-xl flex items-center justify-center">
                    <Clock className="text-emerald-400" size={20} />
                  </div>
                  <div>
                    <p className="text-white font-medium">Hours</p>
                    <p className="text-slate-400">Open 24/7 for emergencies</p>
                  </div>
                </div>
              </div>

              <a href={`https://wa.me/${WA_NUMBER}`} className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-semibold mt-8 hover:bg-emerald-700 transition-colors">
                <Phone size={18} />
                Chat on WhatsApp
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-6">Request Appointment</h3>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-900 focus:outline-none focus:border-emerald-500" />
                  <input type="tel" placeholder="Phone Number" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-900 focus:outline-none focus:border-emerald-500" />
                </div>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-900 focus:outline-none focus:border-emerald-500">
                  <option>Select Department</option>
                  <option>Cardiology</option>
                  <option>Pediatrics</option>
                  <option>General Medicine</option>
                  <option>Diagnostics</option>
                </select>
                <textarea placeholder="Describe your symptoms or concerns" rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-slate-900 focus:outline-none focus:border-emerald-500"></textarea>
                <button type="submit" className="w-full bg-emerald-600 text-white py-4 rounded-xl font-semibold hover:bg-emerald-700 transition-colors">
                  Request Appointment
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Heart className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>LifeCare Clinic</span>
            </div>
            <p className="text-slate-500 text-sm">© 2024 LifeCare Clinic Meerut. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
