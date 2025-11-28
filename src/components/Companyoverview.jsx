import React from "react";
import { Menu, X, ChevronRight, Mail, Phone, MapPin, Award, Users, Target, Lightbulb, Heart, TrendingUp, CheckCircle, Building2, Package, Wrench, Shield, Clock, DollarSign, Briefcase, MapPinned } from 'lucide-react';


const CompanyOverview = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900  min-h-screen">
      <div className="max-w-7xl mx-auto mt-20 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Company Overview</h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Established in 2015, Eagle Traders is a professionally managed and fully compliant Government Contractor and General Order Supplier, headquartered in Mardan, Khyber Pakhtunkhwa.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Over the past decade, we have earned a solid reputation as a reliable, compliant, and quality-driven procurement partner, serving a wide range of government departments, educational institutions, defence organizations, and private enterprises across Pakistan.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              We specialize in the supply of scientific, laboratory, medical, industrial, technological, and general-purpose equipment and materials, ensuring full compliance with national procurement standards.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: Award, title: 'Certified', desc: 'FBR Registered' },
              { icon: Shield, title: 'Compliant', desc: 'PPRA Standards' },
              { icon: Users, title: 'Trusted', desc: '100+ Clients' },
              { icon: Package, title: 'Diverse', desc: '11 Service Domains' }
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105">
                <item.icon className="text-blue-400 mb-4" size={40} />
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
export default CompanyOverview;