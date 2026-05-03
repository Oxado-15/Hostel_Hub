import React, { useState } from 'react';
import { Building, Calendar, Shield, Users, ArrowRight, Home, CheckCircle2, Star, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 flex flex-col font-sans text-white transition-opacity duration-1000">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
      `}</style>
      {/* Navbar */}
      <nav className="bg-white/10 backdrop-blur-md shadow-sm w-full sticky top-0 z-50 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <Building className="h-8 w-8 text-white" />
              <span className="font-bold text-xl text-white tracking-tight">HostelHub</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#how-it-works" className="hidden md:block text-indigo-100 hover:text-white font-medium transition">How it Works</a>
              <a href="#features" className="hidden md:block text-indigo-100 hover:text-white font-medium transition">Features</a>
              <Link to="/login" className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 transition shadow-md">
                Login Portal
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-12">
            
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-sm border border-indigo-100 shadow-sm animate-fade-in-up">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                The New Standard in Hostel Allocation
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] animate-fade-in">
                Smart Booking for <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 animate-gradient-x">
                  Smart Students
                </span>
              </h1>
              
              <p className="text-xl text-indigo-100 leading-relaxed max-w-xl mx-auto lg:mx-0 animate-fade-in delay-100">
                A seamless, real-time platform to view room availability, save your preferences, and secure your accommodation without the hassle.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center lg:justify-start">
                <Link to="/login" className="flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 hover:shadow-xl transition-all transform hover:-translate-y-1">
                  Student Login <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/admin/login" className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-indigo-600 font-bold rounded-xl border-2 border-indigo-100 hover:border-indigo-300 hover:bg-indigo-50 transition-all shadow-sm">
                  <Shield className="h-5 w-5" /> Admin Portal
                </Link>
              </div>
            </div>

            <div className="lg:w-1/2 w-full mt-12 lg:mt-0 relative">
               {/* Decorative Background blob */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-blob"></div>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-blob animation-delay-2000 translate-x-20"></div>
               
               {/* Interactive Room Grid Demo */}
               <div className="relative bg-white/10 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/20">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-white">Live Vacancy Preview</h3>
                    <div className="flex gap-2">
                        <span className="h-3 w-3 rounded-full bg-green-500"></span>
                        <span className="h-3 w-3 rounded-full bg-yellow-500"></span>
                        <span className="h-3 w-3 rounded-full bg-red-500"></span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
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
                        className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${hoveredRoom === room.id ? 'border-purple-400 transform -translate-y-1 shadow-lg bg-white/20' : 'border-white/10 bg-white/5'}`}
                      >
                        <div className={`h-1.5 w-8 rounded-full mb-3 ${room.color}`}></div>
                        <p className="font-bold text-white">{room.num}</p>
                        <p className="text-xs text-indigo-200 mt-1">{room.vac} Vacant Seats</p>
                      </div>
                    ))}
                  </div>
               </div>
            </div>

          </div>
        </section>

        {/* How it Works Section */}
        <section id="how-it-works" className="py-20 bg-white/5 border-y border-white/10 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white">How It Works</h2>
                    <p className="mt-4 text-lg text-indigo-200">Book your room in four simple steps.</p>
                </div>

                <div className="grid md:grid-cols-4 gap-8">
                    {[
                        { step: "01", title: "Login", desc: "Access the portal using your roll number." },
                        { step: "02", title: "Browse", desc: "View all rooms and filter by block or availability." },
                        { step: "03", title: "Request", select: true, desc: "Select a room and send a booking request." },
                        { step: "04", title: "Approval", desc: "Admin reviews and approves your allocation." }
                    ].map((item, i) => (
                        <div key={i} className="relative p-6 rounded-2xl bg-white/5 hover:bg-white/10 transition duration-300 border border-white/10 backdrop-blur-sm">
                            <span className="text-5xl font-black text-white/10 absolute top-4 right-4">{item.step}</span>
                            <h3 className="text-xl font-bold text-white mt-8 mb-2 relative z-10">{item.title}</h3>
                            <p className="text-indigo-100 relative z-10">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-transparent text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white">Platform Features</h2>
                    <p className="mt-4 text-lg text-indigo-200">Everything you need for a smooth accommodation experience.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-white/10 hover:shadow-xl hover:bg-white/20 transition">
                        <div className="bg-green-500/20 w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-green-500/30">
                            <Home className="h-7 w-7 text-green-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Live Color Mapping</h3>
                        <p className="text-indigo-100">Instantly know if a room is empty (Green), partially filled (Yellow/Orange), or completely full (Red).</p>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-white/10 hover:shadow-xl hover:bg-white/20 transition">
                        <div className="bg-blue-500/20 w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-blue-500/30">
                            <CheckCircle2 className="h-7 w-7 text-blue-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">No Double Allocations</h3>
                        <p className="text-indigo-100">The system strictly enforces room capacities. Once a room hits its limit, it is locked from further requests.</p>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-white/10 hover:shadow-xl hover:bg-white/20 transition">
                        <div className="bg-purple-500/20 w-14 h-14 rounded-xl flex items-center justify-center mb-6 border border-purple-500/30">
                            <Users className="h-7 w-7 text-purple-400" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">Student Profiles</h3>
                        <p className="text-indigo-100">Maintain your academic and personal details in one place. Upgrade your account to use Email login.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Interactive FAQ */}
        <section className="py-20 bg-white/5 border-t border-white/10 text-white">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <HelpCircle className="h-10 w-10 text-purple-400 mx-auto mb-4" />
                    <h2 className="text-3xl font-bold text-white">Frequently Asked Questions</h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div 
                            key={index} 
                            className="border border-white/10 rounded-xl overflow-hidden transition-all duration-300 bg-white/5 backdrop-blur-sm"
                        >
                            <button 
                                onClick={() => toggleFaq(index)}
                                className="w-full px-6 py-4 text-left hover:bg-white/10 flex justify-between items-center font-semibold text-white"
                            >
                                {faq.q}
                                {activeFaq === index ? <ChevronUp className="h-5 w-5 text-indigo-300" /> : <ChevronDown className="h-5 w-5 text-indigo-300" />}
                            </button>
                            <div className={`px-6 overflow-hidden transition-all duration-300 ${activeFaq === index ? 'py-4 max-h-40' : 'max-h-0'}`}>
                                <p className="text-indigo-100">{faq.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="bg-purple-600/30 backdrop-blur-lg py-16 border-t border-purple-500/30">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-white mb-6">Ready to secure your room?</h2>
                <Link to="/login" className="inline-block px-8 py-4 bg-white text-purple-900 font-bold rounded-xl hover:bg-indigo-50 transition shadow-xl transform hover:-translate-y-1">
                    Enter Login Portal
                </Link>
            </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <div className="flex justify-center items-center gap-2 mb-4">
              <Building className="h-6 w-6" />
              <span className="font-bold text-xl text-white tracking-tight">HostelHub</span>
          </div>
          <p>&copy; {new Date().getFullYear()} Hostel Room Allocation System. Built with React & Node.js.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
