export default function PartnersSection() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-8">
          Colaboradores y Socios
        </h2>
        
        <p className="text-center text-gray-600 text-lg mb-12">
          Próximamente / Coming soon
        </p>

        {/* Logo placeholders */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50"
            >
              <span className="text-gray-400 text-sm">Logo {i}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
