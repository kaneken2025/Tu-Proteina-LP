'use client';

import { StepProps } from '@/lib/stepsConfig';

export default function StepContent({ form, updateForm, onNext, errors, setErrors }: StepProps) {
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.content) {
      newErrors.content = 'Por favor, selecciona el contenido por bolsa/unidad';
    }

    if (form.content === 'Otro / Consultar' && !form.contentCustom.trim()) {
      newErrors.contentCustom = 'Por favor, especifica cuánto te gustaría por bolsa/unidad';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  const contents = ['100 g', '300 g', '500 g', '1 kg', 'Otro / Consultar'];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Contenido por bolsa / unidad</h2>
      <p className="text-gray-600 mb-4">Elegí el contenido por bolsa / unidad</p>

      <div className="grid grid-cols-2 gap-3">
        {contents.map((content) => (
          <button
            key={content}
            onClick={() => {
              updateForm({ content });
              if (content !== 'Otro / Consultar') {
                updateForm({ contentCustom: '' });
              }
            }}
            className={`p-4 text-center border-2 rounded-lg transition-all duration-200 ${
              form.content === content
                ? 'border-lime-500 bg-lime-50'
                : 'border-gray-300 hover:border-lime-300'
            }`}
          >
            <span className="font-medium text-gray-900">{content}</span>
          </button>
        ))}
      </div>

      {errors.content && <p className="mt-2 text-sm text-red-600">{errors.content}</p>}

      {form.content === 'Otro / Consultar' && (
        <div className="mt-4">
          <label htmlFor="contentCustom" className="block text-sm font-medium text-gray-700 mb-2">
            ¿Cuánto te gustaría por bolsa / unidad? <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="contentCustom"
            value={form.contentCustom}
            onChange={(e) => updateForm({ contentCustom: e.target.value })}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
              errors.contentCustom ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ej: 250 g, 2 kg, etc."
          />
          {errors.contentCustom && <p className="mt-1 text-sm text-red-600">{errors.contentCustom}</p>}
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
