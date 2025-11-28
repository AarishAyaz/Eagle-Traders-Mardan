const DirectorMessage = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 border border-gray-700 shadow-2xl">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Director's Message</h2>
            <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
          </div>

          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p className="italic text-gray-400">Dear Valued Partners and Stakeholders,</p>
            
            <p>
              It gives me immense pleasure to welcome you to Eagle Traders, a company built on the foundation of trust, quality, and unwavering commitment to excellence.
            </p>

            <div className="bg-gray-800/50 rounded-lg p-6 border-l-4 border-blue-500">
              <h3 className="text-xl font-semibold text-blue-400 mb-3">Our Vision</h3>
              <p className="text-gray-300">
                We envision becoming Pakistan's most reliable and comprehensive supply chain partner for government and private sector organizations, contributing to national development and infrastructure enhancement.
              </p>
            </div>

            <p>
              Over the past decade, we have had the privilege of serving some of Pakistan's most prestigious institutions, including the Pakistan Air Force, leading universities, and government departments. Each project has strengthened our resolve to deliver nothing but the best.
            </p>

            <p>
              Quality is not just a promise at Eagle Traders; it is our fundamental operating principle. We understand that the equipment we supply often serves critical functions in educational institutions, defence establishments, healthcare facilities, and industrial operations.
            </p>

            <p className="font-semibold text-white">
              I personally assure you that Eagle Traders will continue to operate with integrity, transparency, and professionalism in all our dealings.
            </p>

            <div className="pt-6 border-t border-gray-700 mt-8">
              <p className="font-semibold text-white">Wahid Ali</p>
              <p className="text-blue-400">Director, Eagle Traders</p>
              <p className="text-sm text-gray-400 italic mt-2">"Building Trust, Delivering Excellence, Contributing to National Progress"</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default DirectorMessage;