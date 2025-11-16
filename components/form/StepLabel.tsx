'use client';

import { StepProps } from '@/lib/stepsConfig';
import { LabelType } from '@/lib/formSchema';

export default function StepLabel({ form, updateForm, onNext, errors, setErrors }: StepProps) {
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.label) {
      newErrors.label = 'Por favor, selecciona cómo querés manejar la etiqueta';
    }

    if (form.label === 'need_design') {
      if (!form.brandName.trim()) {
        newErrors.brandName = 'El nombre de la marca es requerido';
      }
      if (!form.brandColors.trim()) {
        newErrors.brandColors = 'Los colores deseados son requeridos';
      }
      if (!form.brandStyle.trim()) {
        newErrors.brandStyle = 'El estilo de la marca es requerido';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  const labelTypes: { value: LabelType; label: string }[] = [
    { value: 'own_design', label: 'Diseño propio' },
    { value: 'need_design', label: 'Necesito diseño' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Etiqueta</h2>
      <p className="text-gray-600 mb-4">¿Cómo querés manejar la etiqueta?</p>

      <div className="space-y-3">
        {labelTypes.map((type) => (
          <button
            key={type.value}
            onClick={() => {
              updateForm({ label: type.value });
              if (type.value !== 'need_design') {
                updateForm({ brandName: '', brandColors: '', brandStyle: '' });
              }
            }}
            className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ${
              form.label === type.value
                ? 'border-lime-500 bg-lime-50'
                : 'border-gray-300 hover:border-lime-300'
            }`}
          >
            <div className="flex items-center">
              <div
                className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                  form.label === type.value ? 'border-lime-500' : 'border-gray-300'
                }`}
              >
                {form.label === type.value && (
                  <div className="w-3 h-3 rounded-full bg-lime-500"></div>
                )}
              </div>
              <span className="font-medium text-gray-900">{type.label}</span>
            </div>
          </button>
        ))}
      </div>

      {errors.label && <p className="mt-2 text-sm text-red-600">{errors.label}</p>}

      {form.label === 'need_design' && (
        <div className="mt-6 space-y-4 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-900">Detalles del diseño</h3>

          <div>
            <label htmlFor="brandName" className="block text-sm font-medium text-gray-700 mb-2">
              Nombre de la marca <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="brandName"
              value={form.brandName}
              onChange={(e) => updateForm({ brandName: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
                errors.brandName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Ej: FitPro, GymLife"
            />
            {errors.brandName && <p className="mt-1 text-sm text-red-600">{errors.brandName}</p>}
          </div>

          <div>
            <label htmlFor="brandColors" className="block text-sm font-medium text-gray-700 mb-2">
              Colores deseados <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="brandColors"
              value={form.brandColors}
              onChange={(e) => updateForm({ brandColors: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
                errors.brandColors ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Ej: Verde y blanco, Azul y negro"
            />
            {errors.brandColors && <p className="mt-1 text-sm text-red-600">{errors.brandColors}</p>}
          </div>

          <div>
            <label htmlFor="brandStyle" className="block text-sm font-medium text-gray-700 mb-2">
              Estilo de la marca <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="brandStyle"
              value={form.brandStyle}
              onChange={(e) => updateForm({ brandStyle: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
                errors.brandStyle ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Ej: Minimal, Natural, Deportivo"
            />
            {errors.brandStyle && <p className="mt-1 text-sm text-red-600">{errors.brandStyle}</p>}
          </div>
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
