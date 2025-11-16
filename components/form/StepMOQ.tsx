'use client';

import { StepProps } from '@/lib/stepsConfig';

export default function StepMOQ({ form, updateForm, onNext, errors, setErrors }: StepProps) {
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.moq) {
      newErrors.moq = 'Por favor, selecciona la cantidad del primer lote';
    }

    if (form.moq === 'Quiero consultar' && !form.moqCustom.trim()) {
      newErrors.moqCustom = 'Por favor, especifica qué cantidad tenés en mente';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  const moqOptions = ['10', '20', '50', '100', 'Quiero consultar'];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Lote inicial (MOQ)</h2>
      <p className="text-gray-600 mb-4">¿Cuántas unidades te gustaría producir en el primer lote?</p>

      <div className="grid grid-cols-2 gap-3">
        {moqOptions.map((moq) => (
          <button
            key={moq}
            onClick={() => {
              updateForm({ moq });
              if (moq !== 'Quiero consultar') {
                updateForm({ moqCustom: '' });
              }
            }}
            className={`p-4 text-center border-2 rounded-lg transition-all duration-200 ${
              form.moq === moq
                ? 'border-lime-500 bg-lime-50'
                : 'border-gray-300 hover:border-lime-300'
            }`}
          >
            <span className="font-medium text-gray-900">{moq}</span>
          </button>
        ))}
      </div>

      {errors.moq && <p className="mt-2 text-sm text-red-600">{errors.moq}</p>}

      {form.moq === 'Quiero consultar' && (
        <div className="mt-4">
          <label htmlFor="moqCustom" className="block text-sm font-medium text-gray-700 mb-2">
            ¿Qué cantidad tenés en mente? <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="moqCustom"
            value={form.moqCustom}
            onChange={(e) => updateForm({ moqCustom: e.target.value })}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
              errors.moqCustom ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ej: 150, 200, 500"
          />
          {errors.moqCustom && <p className="mt-1 text-sm text-red-600">{errors.moqCustom}</p>}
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
