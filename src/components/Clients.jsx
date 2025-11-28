import { Building2, CheckCircle } from "lucide-react";
import React from "react";

const Clients = () => {
  const clientCategories = [
    {
      category: 'Defence & Aviation',
      clients: ['Pakistan Air Force (PAF)', 'Peshawar Flying Club', 'KP Centre of Aviation Training']
    },
    {
      category: 'Technical & Vocational Training',
      clients: ['TEVTA', 'STVET', 'NDT Centre, Peshawar']
    },
    {
      category: 'Government Departments',
      clients: ['C&W Department', 'DGIPRA', 'BISE Mardan', 'Federal Works Organisation']
    },
    {
      category: 'Educational Institutions',
      clients: ['Abdul Wali Khan University', 'University of Peshawar', 'UET Mardan', 'Islamia College University']
    },
    {
      category: 'Healthcare & Utilities',
      clients: ['WAPDA Hospital', 'DHQ Hospitals (Swat, Abbottabad, Bannu)']
    }
  ];

  return (
    <section id="clients" className="py-20 bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Valued Clients</h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Trusted by Pakistan's most esteemed institutions
          </p>
          <div className="w-24 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clientCategories.map((category, idx) => (
            <div key={idx} className="bg-gray-900 rounded-xl p-6 border border-gray-700">
              <div className="flex items-center mb-4">
                <Building2 className="text-blue-400 mr-3" size={24} />
                <h3 className="text-xl font-semibold text-white">{category.category}</h3>
              </div>
              <ul className="space-y-2">
                {category.clients.map((client, cidx) => (
                  <li key={cidx} className="flex items-start text-gray-400">
                    <CheckCircle className="text-blue-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span>{client}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Clients;