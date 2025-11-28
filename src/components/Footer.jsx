const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">ET</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-xl">Eagle Traders</h3>
                <p className="text-blue-400 text-sm">Since 2015</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              Pakistan's Premier Government Contractor & General Order Supplier. Building Trust, Delivering Excellence, Contributing to National Progress.
            </p>
            <p className="text-gray-500 text-sm">NTN: 7310595-3</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-400 hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-blue-400 transition-colors">Services</a></li>
              <li><a href="#clients" className="text-gray-400 hover:text-blue-400 transition-colors">Clients</a></li>
              <li><a href="#projects" className="text-gray-400 hover:text-blue-400 transition-colors">Projects</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Mardan, KP, Pakistan</li>
              <li>+92-332-9119770</li>
              <li>eagletraders1991@gmail.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Eagle Traders. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;