/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  GraduationCap, 
  Users, 
  Trophy, 
  BookOpen, 
  Briefcase, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronRight, 
  Award,
  Globe,
  Cpu,
  Microscope,
  Calculator,
  Laptop,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
interface Course {
  id: string;
  name: string;
  duration: string;
  category: 'Science' | 'Commerce' | 'Management' | 'Computer Applications';
  icon: React.ReactNode;
  description: string;
}

const COURSES: Course[] = [
  { 
    id: 'bsc-ds', 
    name: 'B.Sc Data Science', 
    duration: '3 Years', 
    category: 'Science', 
    icon: <Cpu className="w-6 h-6" />,
    description: 'Learn data analysis, machine learning, and statistical modeling for modern tech industry.'
  },
  { 
    id: 'bsc-ai', 
    name: 'B.Sc Artificial Intelligence', 
    duration: '3 Years', 
    category: 'Science', 
    icon: <Globe className="w-6 h-6" />,
    description: 'Explore the future of tech with neural networks, robotics, and smart systems.'
  },
  { 
    id: 'bsc-fs', 
    name: 'B.Sc Forensic Science', 
    duration: '3 Years', 
    category: 'Science', 
    icon: <Microscope className="w-6 h-6" />,
    description: 'Master the art of investigation and forensic analysis with advanced labs.'
  },
  { 
    id: 'bca', 
    name: 'BCA (Computer Applications)', 
    duration: '3 Years', 
    category: 'Computer Applications', 
    icon: <Laptop className="w-6 h-6" />,
    description: 'Comprehensive software development, coding, and IT management curriculum.'
  },
  { 
    id: 'bcom-ca', 
    name: 'B.Com Computer Applications', 
    duration: '3 Years', 
    category: 'Commerce', 
    icon: <Calculator className="w-6 h-6" />,
    description: 'Fusion of commerce principles with modern computing applications.'
  },
  { 
    id: 'bba', 
    name: 'BBA (Business Administration)', 
    duration: '3 Years', 
    category: 'Management', 
    icon: <Briefcase className="w-6 h-6" />,
    description: 'Develop leadership, entrepreneurship, and management skills for corporate success.'
  }
];

const STATS = [
  { label: 'Total Students', value: '15,000+', icon: <Users className="text-brand-red" /> },
  { label: 'Placements Last Year', value: '3,500+', icon: <Briefcase className="text-brand-red" /> },
  { label: 'Years of Excellence', value: '25+', icon: <Trophy className="text-brand-red" /> },
  { label: 'MNC Recruiters', value: '500+', icon: <Award className="text-brand-red" /> },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<'All' | 'Science' | 'Commerce' | 'Management'>('All');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredCourses = activeTab === 'All' 
    ? COURSES 
    : COURSES.filter(course => (course.category as string) === activeTab);

  return (
    <div className="min-h-screen flex flex-col font-body">
      {/* Navbar */}
      <nav 
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-red p-1.5 rounded-lg">
              <GraduationCap className="text-white w-7 h-7" />
            </div>
            <div>
              <h1 className={`font-sans font-bold leading-tight ${scrolled ? 'text-brand-red' : 'text-white'}`}>
                ADITYA
              </h1>
              <p className={`text-[10px] tracking-widest font-semibold uppercase ${scrolled ? 'text-gray-500' : 'text-white/80'}`}>
                Degree College | Kakinada
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Home', 'About', 'Courses', 'Placements', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={`font-medium transition-colors hover:text-brand-red-light ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {item}
              </a>
            ))}
            <button className="bg-brand-red text-white px-6 py-2 rounded-full font-semibold hover:bg-brand-red-light transition-all shadow-lg hover:shadow-brand-red/20 shadow-brand-red/10">
              Apply Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-brand-red"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu className={scrolled ? 'text-brand-red' : 'text-white'} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {['Home', 'About', 'Courses', 'Placements', 'Contact'].map((item) => (
                  <a 
                    key={item} 
                    href={`#${item.toLowerCase()}`}
                    className="block text-lg font-medium text-gray-800 hover:text-brand-red"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                ))}
                <button className="w-full bg-brand-red text-white py-3 rounded-xl font-bold">
                  Admission Inquiry
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-[90vh] flex items-center overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=2000" 
            alt="Campus" 
            className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-red/20 text-brand-red border border-brand-red/30 text-sm font-bold tracking-wider uppercase mb-6">
              NAAC A++ Accredited
            </span>
            <h2 className="text-5xl md:text-7xl font-sans font-bold text-white leading-tight mb-6">
              Your Journey to <span className="text-brand-red">Global Excellence</span> Starts Here.
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Empowering students with industry-ready skills, innovative courses like Data Science & AI, 
              and a legacy of record-breaking placements in global MNCs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-red text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-brand-red-light transition-all flex items-center justify-center gap-2 group">
                Explore Courses <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/10 text-white backdrop-blur-md border border-white/20 px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                Download Brochure
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-10 left-0 right-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 glass-morphism p-6 rounded-2xl">
              {STATS.map((stat, idx) => (
                <div key={idx} className="text-center md:border-r last:border-0 border-gray-200">
                  <div className="flex justify-center mb-2">{stat.icon}</div>
                  <div className="text-2xl md:text-3xl font-bold text-brand-dark">{stat.value}</div>
                  <div className="text-xs uppercase tracking-widest text-gray-500 font-bold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square bg-gray-100 rounded-3xl overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1523050335392-9ae86774929f?auto=format&fit=crop&q=80&w=1000" 
                  alt="Student Excellence" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-brand-red rounded-3xl -z-0 opacity-10 blur-3xl" />
              <div className="absolute -top-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden lg:block border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <CheckCircle2 />
                  </div>
                  <div>
                    <div className="font-bold text-lg">Top Placements</div>
                    <div className="text-sm text-gray-500">Deloitte, TCS, Infosys</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4">About Aditya</h3>
              <h2 className="text-4xl font-sans font-bold text-brand-dark mb-6 leading-tight">
                Shaping Visual Visionaries and <br/>Tech Leaders Since 1990
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Aditya Degree College, Kakinada is a pioneer in technical education in Andhra Pradesh. 
                Our mission is to bridge the gap between academia and industry by offering cutting-edge 
                undergraduate programs focused on emerging technologies and professional skillsets.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  'India\'s first college to offer Data Science & AI majors at UG level',
                  'World-class digital classrooms and specialized tech labs',
                  'Exclusive placement training beginning from 1st Year',
                  'Strong network of 50,000+ alumni success stories'
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-brand-red/10 flex items-center justify-center">
                      <ChevronRight className="w-4 h-4 text-brand-red" />
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <button className="text-brand-red font-bold flex items-center gap-2 hover:gap-4 transition-all">
                Learn More About Our Legacy <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-brand-red font-bold tracking-widest uppercase text-sm mb-4">Programs</h3>
            <h2 className="text-4xl font-sans font-bold text-brand-dark">World-Class Specializations</h2>
            
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              {['All', 'Science', 'Commerce', 'Management'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-8 py-2.5 rounded-full font-bold transition-all ${
                    activeTab === tab 
                      ? 'bg-brand-red text-white shadow-lg' 
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredCourses.map((course) => (
                <motion.div
                  layout
                  key={course.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition-all group"
                >
                  <div className="w-14 h-14 bg-brand-red/5 rounded-2xl flex items-center justify-center text-brand-red mb-6 group-hover:bg-brand-red group-hover:text-white transition-colors">
                    {course.icon}
                  </div>
                  <h4 className="text-xl font-bold text-brand-dark mb-3 leading-tight">{course.name}</h4>
                  <p className="text-sm text-gray-500 font-bold mb-4 flex items-center gap-2 uppercase tracking-wide">
                    <BookOpen size={14} className="text-brand-red" /> {course.duration}
                  </p>
                  <p className="text-gray-600 mb-6 line-clamp-3">
                    {course.description}
                  </p>
                  <button className="w-full py-3 rounded-xl border border-brand-red/20 text-brand-red font-bold hover:bg-brand-red hover:text-white transition-all">
                    View Curriculum
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Placement Highlight */}
      <section id="placements" className="py-24 bg-brand-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/20 blur-[120px] rounded-full" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-sans font-bold mb-4">Placement Headquarters of AP</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our students consistently secure roles in global tech giants. In the last academic year alone, 
              we achieved 3,500+ placement offers.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
            {/* Using text labels for reliability since image gen is out */}
            {['DELOITTE', 'TCS', 'INFOSYS', 'WIPRO', 'COGNIZANT', 'TECH MAHINDRA', 'GOOGLE', 'AMAZON'].map(name => (
              <div key={name} className="text-xl md:text-3xl font-black tracking-tighter hover:text-brand-red transition-colors">
                {name}
              </div>
            ))}
          </div>

          <div className="mt-20 grid md:grid-cols-3 gap-8">
            {[
              { title: 'Highest Package', value: '18 LPA' },
              { title: 'Average Package', value: '4.5 LPA' },
              { title: 'Placement Rate', value: '95%' }
            ].map((metric, i) => (
              <div key={i} className="text-center p-8 bg-white/5 rounded-2xl border border-white/10">
                <div className="text-4xl font-bold text-brand-red mb-2">{metric.value}</div>
                <div className="text-gray-400 font-bold uppercase tracking-widest text-xs">{metric.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white ring-1 ring-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-sans font-bold text-brand-dark mb-6">Get in Touch</h2>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Start your professional journey with us. Our admissions counselor 
                is ready to guide you through our courses and campus life.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-brand-red shadow-sm">
                    <MapPin />
                  </div>
                  <div>
                    <div className="font-bold text-brand-dark mb-1">Campus Address</div>
                    <p className="text-gray-600">Srinagar, Kakinada, Andhra Pradesh - 533003</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-brand-red shadow-sm">
                    <Phone />
                  </div>
                  <div>
                    <div className="font-bold text-brand-dark mb-1">Admissions Helpdesk</div>
                    <p className="text-gray-600">+91 0884 - 2376665, 2386665</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-brand-red shadow-sm">
                    <Mail />
                  </div>
                  <div>
                    <div className="font-bold text-brand-dark mb-1">Email Inquiry</div>
                    <p className="text-gray-600">adckakinada@aditya.ac.in</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 md:p-12 rounded-3xl border border-gray-100">
              <h3 className="text-2xl font-bold text-brand-dark mb-8">Admission Inquiry Form</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-red/20 outline-none transition-all bg-white" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Contact Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-red/20 outline-none transition-all bg-white" placeholder="+91 00000 00000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Course Interested In</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-red/20 outline-none transition-all bg-white appearance-none">
                    <option>Select a course</option>
                    {COURSES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700">Message (Optional)</label>
                  <textarea className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-red/20 outline-none transition-all bg-white h-32" placeholder="Tell us about your background..."></textarea>
                </div>
                <button type="submit" className="w-full bg-brand-red text-white py-4 rounded-xl font-bold text-lg hover:bg-brand-red-light transition-all shadow-xl shadow-brand-red/10">
                  Submit Application
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-brand-red p-1.5 rounded-lg">
                  <GraduationCap className="text-white w-6 h-6" />
                </div>
                <h2 className="font-sans font-bold text-white text-2xl">ADITYA</h2>
              </div>
              <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
                Aditya Degree College, Kakinada is dedicated to providing high-quality academic training 
                aligned with international standards to foster the next generation of global leaders.
              </p>
              <div className="flex gap-4">
                {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map(social => (
                  <div key={social} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-brand-red hover:text-white transition-all cursor-pointer">
                    <span className="sr-only">{social}</span>
                    <Globe size={18} />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 underline decoration-brand-red underline-offset-8">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-brand-red transition-colors">Academic Calendar</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Examination Portal</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Student Welfare</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Online Fees Payment</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Career Guidance</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 underline decoration-brand-red underline-offset-8">Support</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#" className="hover:text-brand-red transition-colors">Help Centers</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Contact Support</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-brand-red transition-colors">Grievance Redressal</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Aditya Degree College, Kakinada. All Rights Reserved.</p>
            <p>Designed with Excellence by Aditya Educational Institutions.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
