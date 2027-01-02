
import bookpage from "../assets/bookpage.jpg";

function Management() {
  return (
    <div className="w-full">
      <section
        className="w-full h-[300px] md:h-[400px] bg-cover bg-center relative flex items-center justify-center"
        style={{ backgroundImage: `url(${bookpage})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <h1 className="relative z-10 text-4xl md:text-6xl font-bold text-white">
          Our Management
        </h1>
      </section>

      <section className="max-w-7xl mx-auto py-20 px-5 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Leadership & Management
        </h2>
        <p className="text-gray-600 leading-8 text-lg max-w-4xl mx-auto">
          Our management team is dedicated to maintaining high educational
          standards and creating a positive environment for students,
          teachers and parents.
        </p>
      </section>
    </div>
  );
}

export default Management;
