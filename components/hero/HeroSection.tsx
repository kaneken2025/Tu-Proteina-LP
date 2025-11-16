'use client';

export default function HeroSection() {
  const scrollToForm = () => {
    const element = document.getElementById('form-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="w-full bg-white py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Lead text */}
        <p className="text-lime-600 text-lg md:text-xl font-medium mb-4">
          Proteínas vegetales hechas en Paraguay, con tu propia marca.
        </p>

        {/* Main catchcopy */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Crea tu propia proteína. Fabricada en Paraguay, para tu comunidad.
        </h1>

        {/* Sub copy */}
        <p className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto">
          Diseñada para tu gimnasio, tu comunidad o tu marca de bienestar.
        </p>

        {/* CTA Button */}
        <button
          onClick={scrollToForm}
          className="bg-lime-500 hover:bg-lime-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          Unirme como socio de prueba
        </button>
      </div>
    </section>
  );
}
