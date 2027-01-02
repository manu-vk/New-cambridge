
import bookpage from "../assets/bookpage.jpg";

function VisionMission() {
  return (
    <div className="w-full">
      <section
        className="w-full h-[300px] md:h-[400px] bg-cover bg-center relative flex items-center justify-center"
        style={{ backgroundImage: `url(${bookpage})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative z-10 text-4xl md:text-6xl font-bold text-white text-center">
          Vision & Mission
        </h1>
      </section>

      <section className="max-w-7xl mx-auto py-20 px-5 grid md:grid-cols-2 gap-8">
        <div className="bg-blue-50 p-10 rounded-2xl">
          <h2 className="text-3xl font-bold text-blue-800 mb-5">Our Vision</h2>
          <p className="text-gray-700 leading-8">
            To inspire every student to become a confident, responsible
            and compassionate individual through quality education.
          </p>
        </div>

        <div className="bg-orange-50 p-10 rounded-2xl">
          <h2 className="text-3xl font-bold text-orange-700 mb-5">Our Mission</h2>
          <p className="text-gray-700 leading-8">
            To provide an engaging learning environment that encourages
            academic excellence, creativity, critical thinking and
            lifelong learning.
          </p>
        </div>
      </section>
    </div>
  );
}

export default VisionMission;
