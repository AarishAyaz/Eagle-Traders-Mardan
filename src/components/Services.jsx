const Services = () => {
  const services = [
    { title: 'Scientific & Research Equipment', icon: '🔬', desc: 'Complete laboratory solutions and research-grade instruments' },
    { title: 'Medical Equipment & Healthcare', icon: '🏥', desc: 'Hospital diagnostic equipment and healthcare supplies' },
    { title: 'Aviation Industry Support', icon: '✈️', desc: 'Aircraft maintenance tools and aviation-grade components' },
    { title: 'Textile & Vocational Training', icon: '🧵', desc: 'Industrial textile machinery and training equipment' },
    { title: 'Hospitality & Culinary Solutions', icon: '👨‍🍳', desc: 'Commercial catering and kitchen equipment' },
    { title: 'Infrastructure & Construction', icon: '🏗️', desc: 'Office furniture and construction supplies' },
    { title: 'Automotive & Industrial Equipment', icon: '🔧', desc: 'Automotive parts and workshop tools' },
    { title: 'Technology & Security Solutions', icon: '💻', desc: 'IT equipment, CCTV, and AI-based monitoring systems' },
    { title: 'Industrial Tools & Safety', icon: '🛠️', desc: 'PPE and non-destructive testing instruments' },
    { title: 'Chemicals & Laboratory Consumables', icon: '⚗️', desc: 'Certified-grade chemicals and reagents' },
    { title: 'General Order Supplies', icon: '📦', desc: 'Complete procurement services for operational needs' }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive solutions across 11 specialized domains
          </p>
          <div className="w-24 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div key={idx} className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105 group">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors">{service.title}</h3>
              <p className="text-gray-400">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Services;