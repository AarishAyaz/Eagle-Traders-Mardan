import React from "react";
import {
  Menu,
  X,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Award,
  Users,
  Target,
  Lightbulb,
  Heart,
  TrendingUp,
  CheckCircle,
  Building2,
  Package,
  Wrench,
  Shield,
  Clock,
  DollarSign,
  Briefcase,
  MapPinned,
} from "lucide-react";
const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900 overflow-hidden"
    >
      {" "}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzFmMmEzZSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9nPjwvc3ZnPg==')] opacity-20"></div>{" "}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {" "}
        <div className="animate-fade-in">
          {" "}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            {" "}
            Building Trust
            <br />{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Delivering Excellence
            </span>{" "}
          </h1>{" "}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            {" "}
            Pakistan's Premier Government Contractor & General Order Supplier
            Since 2015{" "}
          </p>{" "}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {" "}
            <a
              href="#services"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 flex items-center justify-center"
            >
              {" "}
              Explore Services <ChevronRight className="ml-2" size={20} />{" "}
            </a>{" "}
            <a
              href="#contact"
              className="bg-transparent border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200"
            >
              {" "}
              Contact Us{" "}
            </a>{" "}
          </div>{" "}
        </div>{" "}
        <div className="grid grid-cols-4 md:grid-cols-4 gap-8 mt-20">
          {" "}
          {[
            { value: "10+", label: "Years Experience" },
            { value: "500+", label: "Projects Completed" },
            { value: "100+", label: "Satisfied Clients" },
            { value: "24/7", label: "Support Available" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20"
            >
              {" "}
              <div className="text-4xl font-bold text-blue-400 mb-2">
                {stat.value}
              </div>{" "}
              <div className="text-gray-300">{stat.label}</div>{" "}
            </div>
          ))}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
};
export default Hero;
