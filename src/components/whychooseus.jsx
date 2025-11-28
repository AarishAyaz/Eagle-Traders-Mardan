import { Menu, X, ChevronRight, Mail, Phone, MapPin, Award, Users, Target, Lightbulb, Heart, TrendingUp, CheckCircle, Building2, Package, Wrench, Shield, Clock, DollarSign, Briefcase, MapPinned } from 'lucide-react';

const WhyChooseUs = () => {
  const reasons = [
    { icon: Package, title: 'Comprehensive Product Range', desc: 'One-stop procurement across multiple sectors' },
    { icon: Shield, title: 'Government Compliance', desc: 'Full PPRA compliance and documentation expertise' },
    { icon: Award, title: 'Quality Assurance', desc: 'Rigorous inspection and international standards' },
    { icon: Clock, title: 'Timely Delivery', desc: 'Optimized logistics for on-schedule completion' },
    { icon: DollarSign, title: 'Competitive Pricing', desc: 'Maximum value within budget frameworks' },
    { icon: Wrench, title: 'Technical Expertise', desc: 'Expert consultation and after-sales support' },
    { icon: Briefcase, title: 'Proven Track Record', desc: 'Trusted by Pakistan\'s leading institutions' },
    { icon: MapPinned, title: 'Regional Presence', desc: 'Active operations across Pakistan' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Why Choose Eagle Traders</h2>
          <p className="text-xl text-gray-400">Experience, integrity, and efficiency in every project</p>
          <div className="w-24 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, idx) => (
            <div key={idx} className="bg-gray-900 rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600/20 rounded-full mb-4 group-hover:bg-blue-600 transition-colors">
                <reason.icon className="text-blue-400 group-hover:text-white transition-colors" size={32} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{reason.title}</h3>
              <p className="text-gray-400 text-sm">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Commitment Section
const Commitment = () => {
  const commitments = [
    { icon: Award, title: 'Excellence', desc: 'Exceeding expectations with superior performance' },
    { icon: Shield, title: 'Integrity', desc: 'Transparency and ethical practices in all dealings' },
    { icon: Lightbulb, title: 'Innovation', desc: 'Adopting latest technologies and best practices' },
    { icon: Heart, title: 'Customer Satisfaction', desc: 'Building long-term partnerships through service excellence' },
    { icon: TrendingUp, title: 'National Development', desc: 'Contributing to Pakistan\'s critical sectors' }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Commitment</h2>
          <p className="text-xl text-gray-300">Values that define who we are</p>
          <div className="w-24 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {commitments.map((commitment, idx) => (
            <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500/30 rounded-full mb-4">
                <commitment.icon className="text-blue-300" size={32} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{commitment.title}</h3>
              <p className="text-gray-300 text-sm">{commitment.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Commitment;