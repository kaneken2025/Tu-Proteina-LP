'use client';

import { StepProps } from '@/lib/stepsConfig';

export default function StepFlavor({ form, updateForm, onNext, errors, setErrors }: StepProps) {
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.flavor) {
      newErrors.flavor = 'Por favor, selecciona un sabor';
    }

    if (form.flavor === 'Quiero consultar' && !form.flavorCustom.trim()) {
      newErrors.flavorCustom = 'Por favor, contanos qué sabor tenés en mente';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  const flavors = [
    'Cacao',
    'Banana',
    'Fresa',
    'Chocolate',
    'Vainilla',
    'Caramelo',
    'Kuro-mitsu',
    'Quiero consultar',
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Sabor</h2>
      <p className="text-gray-600 mb-4">Elegí el sabor que te gustaría</p>

      <div className="grid grid-cols-2 gap-3">
        {flavors.map((flavor) => (
          <button
            key={flavor}
            onClick={() => {
              updateForm({ flavor });
              if (flavor !== 'Quiero consultar') {
                updateForm({ flavorCustom: '' });
              }
            }}
            className={`p-4 text-center border-2 rounded-lg transition-all duration-200 ${
              form.flavor === flavor
                ? 'border-lime-500 bg-lime-50'
                : 'border-gray-300 hover:border-lime-300'
            }`}
          >
            <span className="font-medium text-gray-900">{flavor}</span>
          </button>
        ))}
      </div>

      {errors.flavor && <p className="mt-2 text-sm text-red-600">{errors.flavor}</p>}

      {form.flavor === 'Quiero consultar' && (
        <div className="mt-4">
          <label htmlFor="flavorCustom" className="block text-sm font-medium text-gray-700 mb-2">
            Contame qué sabor tenés en mente <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="flavorCustom"
            value={form.flavorCustom}
            onChange={(e) => updateForm({ flavorCustom: e.target.value })}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
              errors.flavorCustom ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ej: Maracuyá, Mango, etc."
          />
          {errors.flavorCustom && <p className="mt-1 text-sm text-red-600">{errors.flavorCustom}</p>}
        </div>
      )}

      <button
        onClick={handleNext}
        className="w-full bg-lime-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-lime-600 transition-colors duration-200 mt-4"
      >
        Siguiente
      </button>
    </div>
  );
}
