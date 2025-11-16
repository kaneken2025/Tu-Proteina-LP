'use client';

import { StepProps } from '@/lib/stepsConfig';

export default function StepOptions({ form, updateForm, onNext, errors, setErrors }: StepProps) {
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (form.options.includes('Receta personalizada') && !form.customRecipe.trim()) {
      newErrors.customRecipe = 'Por favor, contanos tu idea de receta';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  const optionsList = [
    'Con azúcar / con stevia',
    'Con saborizantes naturales',
    'Con vitaminas',
    'Libre de gluten',
    'Receta personalizada',
  ];

  const toggleOption = (option: string) => {
    const currentOptions = form.options || [];
    if (currentOptions.includes(option)) {
      updateForm({ options: currentOptions.filter((o) => o !== option) });
      if (option === 'Receta personalizada') {
        updateForm({ customRecipe: '' });
      }
    } else {
      updateForm({ options: [...currentOptions, option] });
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Opciones adicionales</h2>
      <p className="text-gray-600 mb-4">¿Qué opciones adicionales te interesan? (Podés seleccionar varias)</p>

      <div className="space-y-3">
        {optionsList.map((option) => (
          <button
            key={option}
            onClick={() => toggleOption(option)}
            className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ${
              form.options.includes(option)
                ? 'border-lime-500 bg-lime-50'
                : 'border-gray-300 hover:border-lime-300'
            }`}
          >
            <div className="flex items-center">
              <div
                className={`w-5 h-5 border-2 mr-3 flex items-center justify-center rounded ${
                  form.options.includes(option) ? 'border-lime-500 bg-lime-500' : 'border-gray-300'
                }`}
              >
                {form.options.includes(option) && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="font-medium text-gray-900">{option}</span>
            </div>
          </button>
        ))}
      </div>

      {form.options.includes('Receta personalizada') && (
        <div className="mt-4">
          <label htmlFor="customRecipe" className="block text-sm font-medium text-gray-700 mb-2">
            Contanos tu idea de receta (ingredientes, estilo, etc.) <span className="text-red-500">*</span>
          </label>
          <textarea
            id="customRecipe"
            value={form.customRecipe}
            onChange={(e) => updateForm({ customRecipe: e.target.value })}
            rows={4}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
              errors.customRecipe ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ej: Proteína con cacao orgánico, sin azúcar añadida, con semillas de chía..."
          />
          {errors.customRecipe && <p className="mt-1 text-sm text-red-600">{errors.customRecipe}</p>}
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
