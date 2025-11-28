import { MapPin } from "lucide-react";

const Projects = () => {
  const projects = [
    { year: '2025', client: 'BBWU & Women University Mardan', project: 'Supply of answer sheets', location: 'Peshawar & Mardan' },
    { year: '2024', client: 'ERDA & UET Mardan', project: 'Commercial stitching units & LED screen supply', location: 'Peshawar & Mardan' },
    { year: '2023', client: 'Islamia College', project: 'Solarization project installation', location: 'Peshawar' },
    { year: '2021', client: 'DHQ Hospital Bannu', project: 'Medical gas pipeline system', location: 'Bannu' },
    { year: '2020', client: 'Multiple GTVCs', project: 'Supply of electrical, tailoring & vocational equipment', location: 'Multiple KP Locations' },
    { year: '2019', client: 'DHQ Hospital Swat', project: 'Medical gas pipeline system installation', location: 'Swat' },
    { year: '2019', client: 'Peshawar Flying Club', project: 'Aircraft spare parts & propeller overhauling', location: 'Peshawar' },
    { year: '2018', client: 'Safe City Project Mardan', project: 'CCTV cameras & control room installation', location: 'Mardan' }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-gray-900 via-gray-700 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Major Completed Projects</h2>
          <p className="text-xl text-gray-400">A decade of successful project delivery</p>
          <div className="w-24 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        <div className="space-y-4">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-gray-800 rounded-lg p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">{project.year}</span>
                  <h3 className="text-lg font-semibold text-white">{project.client}</h3>
                </div>
                <p className="text-gray-400">{project.project}</p>
              </div>
              <div className="flex items-center text-gray-400">
                <MapPin className="mr-2 text-blue-400" size={18} />
                <span>{project.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Projects;