import { Menu, X, ChevronRight, Mail, Phone, MapPin, Award, Users, Target, Lightbulb, Heart, TrendingUp, CheckCircle, Building2, Package, Wrench, Shield, Clock, DollarSign, Briefcase, MapPinned } from 'lucide-react';


const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h2>
          <p className="text-xl text-gray-400">Get in touch with our team</p>
          <div className="w-24 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold text-white mb-6">Get In Touch</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-600 rounded-lg p-3 mr-4">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Address</h4>
                  <p className="text-gray-400">H#200, Street 1, Sector-S<br />Sheikh Maltoon Town, Mardan<br />Khyber Pakhtunkhwa, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-600 rounded-lg p-3 mr-4">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Phone</h4>
                  <p className="text-gray-400">+92-332-9119770<br />+92-937-840695</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-600 rounded-lg p-3 mr-4">
                  <Mail className="text-white" size={24} />
                </div>
                <div >
                  <h4 className="text-white font-semibold mb-1">Email</h4>
                  <p className="text-gray-400">eagletraders1991@gmail.com</p>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                <h4 className="text-white font-semibold mb-3">Business Hours</h4>
                <p className="text-gray-400">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                <p className="text-gray-400">Sunday: Closed</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700">
            <h3 className="text-2xl font-semibold text-white mb-6">Send a Message</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Name</label>
                <input type="text" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <input type="email" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none" placeholder="Your Email" />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Subject</label>
                <input type="text" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none" placeholder="Subject" />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Message</label>
                <textarea rows="4" className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none" placeholder="Your Message"></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Contact;