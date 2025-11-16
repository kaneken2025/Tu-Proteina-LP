import Wizard from '@/components/form/Wizard';

export default function FormSection() {
  return (
    <section id="form-section" className="w-full bg-gray-50 py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            ¿Querés ver cómo sería tu propia proteína?
          </h2>
          <p className="text-xl text-gray-600">
            Hacelo en unos pocos pasos.
          </p>
        </div>
        
        <Wizard />
      </div>
    </section>
  );
}
