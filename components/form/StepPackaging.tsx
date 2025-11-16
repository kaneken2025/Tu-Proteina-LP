'use client';

import { StepProps } from '@/lib/stepsConfig';
import { PackagingType, PrintType } from '@/lib/formSchema';

export default function StepPackaging({ form, updateForm, onNext, errors, setErrors }: StepProps) {
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.packaging) {
      newErrors.packaging = 'Por favor, selecciona cómo querés manejar el empaque';
    }

    if (form.packaging === 'printed') {
      if (!form.packagingSize.trim()) {
        newErrors.packagingSize = 'El tamaño del empaque es requerido';
      }
      if (!form.packagingPrintType) {
        newErrors.packagingPrintType = 'El tipo de impresión es requerido';
      }
      if (!form.packagingQuantity.trim()) {
        newErrors.packagingQuantity = 'La cantidad del empaque es requerida';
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

  const packagingTypes: { value: PackagingType; label: string }[] = [
    { value: 'client_provides', label: 'El cliente provee el empaque' },
    { value: 'plain_bags', label: 'Proveemos bolsas lisas' },
    { value: 'printed', label: 'Quiero empaque con impresión' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Empaque</h2>
      <p className="text-gray-600 mb-4">¿Cómo querés manejar el empaque?</p>

      <div className="space-y-3">
        {packagingTypes.map((type) => (
          <button
            key={type.value}
            onClick={() => {
              updateForm({ packaging: type.value });
              if (type.value !== 'printed') {
                updateForm({ packagingSize: '', packagingPrintType: '', packagingQuantity: '' });
              }
            }}
            className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ${
              form.packaging === type.value
                ? 'border-lime-500 bg-lime-50'
                : 'border-gray-300 hover:border-lime-300'
            }`}
          >
            <div className="flex items-center">
              <div
                className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                  form.packaging === type.value ? 'border-lime-500' : 'border-gray-300'
                }`}
              >
                {form.packaging === type.value && (
                  <div className="w-3 h-3 rounded-full bg-lime-500"></div>
                )}
              </div>
              <span className="font-medium text-gray-900">{type.label}</span>
            </div>
          </button>
        ))}
      </div>

      {errors.packaging && <p className="mt-2 text-sm text-red-600">{errors.packaging}</p>}

      {form.packaging === 'printed' && (
        <div className="mt-6 space-y-4 p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-900">Detalles de impresión</h3>

          <div>
            <label htmlFor="packagingSize" className="block text-sm font-medium text-gray-700 mb-2">
              Tamaño del empaque <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="packagingSize"
              value={form.packagingSize}
              onChange={(e) => updateForm({ packagingSize: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
                errors.packagingSize ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Ej: 10x15 cm, 15x20 cm"
            />
            {errors.packagingSize && <p className="mt-1 text-sm text-red-600">{errors.packagingSize}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo de impresión <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-4">
              <button
                onClick={() => updateForm({ packagingPrintType: 'color' as PrintType })}
                className={`flex-1 p-3 border-2 rounded-lg transition-all duration-200 ${
                  form.packagingPrintType === 'color'
                    ? 'border-lime-500 bg-lime-50'
                    : 'border-gray-300 hover:border-lime-300'
                }`}
              >
                Color
              </button>
              <button
                onClick={() => updateForm({ packagingPrintType: 'bw' as PrintType })}
                className={`flex-1 p-3 border-2 rounded-lg transition-all duration-200 ${
                  form.packagingPrintType === 'bw'
                    ? 'border-lime-500 bg-lime-50'
                    : 'border-gray-300 hover:border-lime-300'
                }`}
              >
                Blanco y negro
              </button>
            </div>
            {errors.packagingPrintType && <p className="mt-1 text-sm text-red-600">{errors.packagingPrintType}</p>}
          </div>

          <div>
            <label htmlFor="packagingQuantity" className="block text-sm font-medium text-gray-700 mb-2">
              Cantidad del empaque <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="packagingQuantity"
              value={form.packagingQuantity}
              onChange={(e) => updateForm({ packagingQuantity: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
                errors.packagingQuantity ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Ej: 100, 500, 1000"
            />
            {errors.packagingQuantity && <p className="mt-1 text-sm text-red-600">{errors.packagingQuantity}</p>}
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
