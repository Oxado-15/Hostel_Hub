import React, { useState } from 'react';
import { Building, Calendar, Shield, Users, ArrowRight, Home, CheckCircle2, Star, HelpCircle, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Landing = () => {
  const [activeFaq, setActiveFaq] = useState(null);
  const [hoveredRoom, setHoveredRoom] = useState(null);

  const faqs = [
    { q: "How do I log in for the first time?", a: "Use your college Roll Number as both your identifier and password. You'll be prompted to update your profile and email later." },
    { q: "Can I book a room instantly?", a: "Booking requests are sent to the Admin for approval to prevent double-booking. Once approved, your room is secured." },
    { q: "What happens if a room gets full?", a: "Full rooms will appear red and you won't be able to send a booking request for them. You can view them in the Housefull section." }
  ];

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1d] flex flex-col font-sans text-white transition-opacity duration-1000 relative overflow-hidden">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .bg-mesh {
          background-image: 
            radial-gradient(at 0% 0%, hsla(253,16%,12%,1) 0, transparent 50%), 
            radial-gradient(at 50% 0%, hsla(225,50%,35%,1) 0, transparent 50%), 
            radial-gradient(at 100% 0%, hsla(339,60%,35%,1) 0, transparent 50%);
        }
      `}</style>

      {/* Animated Blobs Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/30 rounded-full blur-[140px] animate-blob"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-fuchsia-600/30 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
        <div className="absolute top-[30%] left-[30%] w-[35%] h-[35%] bg-blue-600/20 rounded-full blur-[100px] animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-[-10%] left-[10%] w-[30%] h-[30%] bg-purple-600/20 rounded-full blur-[90px] animate-blob animation-delay-2000"></div>
      </div>

      {/* Navbar */}
      <nav className="bg-black/20 backdrop-blur-xl w-full sticky top-0 z-50 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="p-2 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                <Building className="h-6 w-6 text-white" />
              </div>
              <span className="font-black text-2xl text-white tracking-tighter">HostelHub</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="text-gray-400 hover:text-white font-medium transition-colors">Process</a>
              <a href="#features" className="text-gray-400 hover:text-white font-medium transition-colors">Features</a>
              <Link to="/login" className="bg-white text-black px-6 py-2.5 rounded-full font-bold hover:bg-indigo-500 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow relative z-10">
        {/* Hero Section */}
        <section className="pt-24 pb-32 lg:pt-40 lg:pb-48">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">

            <div className="lg:w-3/5 space-y-10 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold text-xs uppercase tracking-widest animate-fade-in">
                <Star className="w-4 h-4 fill-current" />
                Trusted by 5000+ Students
              </div>

              <h1 className="text-6xl lg:text-8xl font-black text-white tracking-tight leading-[0.9] animate-fade-in">
                Your Stay, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                  Perfectly Simplified.
                </span>
              </h1>

              <p className="text-xl text-gray-400 leading-relaxed max-w-2xl mx-auto lg:mx-0 animate-fade-in delay-100">
                Experience the next generation of hostel management. Real-time availability, instant booking requests, and seamless approvals all in one premium dashboard.
              </p>

              <div className="flex flex-col sm:flex-row gap-5 pt-4 justify-center lg:justify-start animate-fade-in delay-200">
                <Link to="/login" className="flex items-center justify-center gap-3 px-10 py-5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all hover:shadow-[0_0_40px_-10px_rgba(79,70,229,0.6)] group">
                  Student Portal <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/admin/login" className="flex items-center justify-center gap-3 px-10 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all backdrop-blur-md">
                  <Shield className="h-5 w-5 text-indigo-400" /> Administrative Access
                </Link>
              </div>
            </div>

            <div className="lg:w-2/5 w-full animate-fade-in delay-300">
              {/* Interactive Room Grid Demo */}
              <div className="relative glass-dark p-8 rounded-[2.5rem] shadow-2xl overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex justify-between items-center mb-8 relative z-10">
                  <div>
                    <h3 className="font-bold text-white text-lg">Live Availability</h3>
                    <p className="text-xs text-gray-500 mt-1">Real-time room status update</p>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
                    <div className="h-2 w-2 rounded-full bg-red-500"></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-5 relative z-10">
                  {[
                    { id: 1, num: 'J-101', status: 'empty', color: 'bg-green-500', vac: 6 },
                    { id: 2, num: 'J-102', status: 'half', color: 'bg-yellow-500', vac: 3 },
                    { id: 3, num: 'S-201', status: 'almost', color: 'bg-orange-500', vac: 1 },
                    { id: 4, num: 'S-205', status: 'full', color: 'bg-red-500', vac: 0 },
                  ].map(room => (
                    <div
                      key={room.id}
                      onMouseEnter={() => setHoveredRoom(room.id)}
                      onMouseLeave={() => setHoveredRoom(null)}
                      className={`p-5 rounded-2xl border transition-all duration-500 cursor-pointer ${hoveredRoom === room.id ? 'border-indigo-500 bg-indigo-500/10 -translate-y-1' : 'border-white/5 bg-white/5'}`}
                    >
                      <div className={`h-1.5 w-10 rounded-full mb-4 ${room.color}`}></div>
                      <p className="font-black text-xl text-white">{room.num}</p>
                      <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mt-2">{room.vac} Seats Left</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* How it Works Section */}
        <section id="how-it-works" className="py-32 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-24">
              <h2 className="text-4xl lg:text-5xl font-black text-white">The Booking Lifecycle</h2>
              <p className="mt-4 text-gray-400 text-lg">Streamlined process from selection to allocation.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Smart Login", desc: "Access instantly using your email and password." },
                { step: "02", title: "Live Discovery", desc: "Browse high-fidelity room maps and filters." },
                { step: "03", title: "Fast Request", select: true, desc: "Select your preference and notify the admin." },
                { step: "04", title: "Instant Approval", desc: "Receive real-time confirmation of your stay." }
              ].map((item, i) => (
                <div key={i} className="group relative p-8 rounded-3xl bg-white/5 hover:bg-white/[0.08] transition-all duration-500 border border-white/5 backdrop-blur-xl">
                  <span className="text-7xl font-black text-white/5 absolute top-4 right-4 group-hover:text-indigo-500/10 transition-colors">{item.step}</span>
                  <div className="h-12 w-12 bg-indigo-500/20 rounded-xl mb-12 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                    {i === 0 && <Users className="w-6 h-6" />}
                    {i === 1 && <Search className="w-6 h-6" />}
                    {i === 2 && <Calendar className="w-6 h-6" />}
                    {i === 3 && <CheckCircle2 className="w-6 h-6" />}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 relative z-10">{item.title}</h3>
                  <p className="text-gray-400 relative z-10 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-5xl font-black text-white mb-6">Designed for Modern <br /> Campus Living.</h2>
                <p className="text-xl text-gray-400">Everything you need to manage your accommodation without the paperwork.</p>
              </div>
              <Link to="/login" className="px-8 py-4 bg-indigo-600 rounded-2xl font-bold hover:bg-indigo-700 transition">View Full Demo</Link>
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              <div className="group bg-white/5 p-10 rounded-[2.5rem] border border-white/5 hover:border-green-500/20 transition-all duration-500">
                <div className="bg-green-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-10 group-hover:rotate-6 transition-transform">
                  <Home className="h-8 w-8 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Color-Coded Status</h3>
                <p className="text-gray-400 leading-relaxed">Visual intelligence tells you exactly which rooms are vacant, partially filled, or completely full at a glance.</p>
              </div>

              <div className="group bg-white/5 p-10 rounded-[2.5rem] border border-white/5 hover:border-blue-500/20 transition-all duration-500">
                <div className="bg-blue-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-10 group-hover:rotate-6 transition-transform">
                  <CheckCircle2 className="h-8 w-8 text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Zero-Conflict Booking</h3>
                <p className="text-gray-400 leading-relaxed">Our advanced locking system prevents double-allocations and ensures fair distribution based on approval timestamps.</p>
              </div>

              <div className="group bg-white/5 p-10 rounded-[2.5rem] border border-white/5 hover:border-purple-500/20 transition-all duration-500">
                <div className="bg-purple-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-10 group-hover:rotate-6 transition-transform">
                  <Users className="h-8 w-8 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">Rich Profiles</h3>
                <p className="text-gray-400 leading-relaxed">Maintain comprehensive academic profiles and track all your room requests across different semesters in one place.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-indigo-600"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-5xl font-black text-white mb-8">Ready to secure your spot?</h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login" className="px-12 py-5 bg-white text-indigo-600 font-bold rounded-2xl hover:shadow-2xl transition transform hover:-translate-y-1">
                Student Login
              </Link>
              <Link to="/admin/login" className="px-12 py-5 bg-indigo-800 text-white font-bold rounded-2xl hover:bg-indigo-900 transition border border-indigo-700">
                Staff Access
              </Link>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-black py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/5 rounded-xl border border-white/10">
              <Building className="h-6 w-6 text-gray-400" />
            </div>
            <span className="font-black text-2xl text-white tracking-tighter">HostelHub</span>
          </div>
          <div className="flex gap-10 text-gray-500 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
          <p className="text-gray-600 font-medium">&copy; {new Date().getFullYear()} HostelHub Global Inc.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
