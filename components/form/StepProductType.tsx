'use client';

import { StepProps } from '@/lib/stepsConfig';
import { ProductType } from '@/lib/formSchema';

export default function StepProductType({ form, updateForm, onNext, errors, setErrors }: StepProps) {
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.productType) {
      newErrors.productType = 'Por favor, selecciona un tipo de producto';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  const productTypes: { value: ProductType; label: string }[] = [
    { value: 'desgrasada_35', label: 'Proteína de soja desgrasada (35%)' },
    { value: 'soy_70', label: 'Proteína de soja en polvo (70%)' },
    { value: 'bar', label: 'Barra proteica' },
    { value: 'cookie', label: 'Galleta proteica' },
    { value: 'consultar_tipo', label: 'Quiero consultar' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Tipo de producto</h2>
      <p className="text-gray-600 mb-4">Elegí el tipo de producto que te gustaría crear</p>

      <div className="space-y-3">
        {productTypes.map((type) => (
          <button
            key={type.value}
            onClick={() => updateForm({ productType: type.value })}
            className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ${
              form.productType === type.value
                ? 'border-lime-500 bg-lime-50'
                : 'border-gray-300 hover:border-lime-300'
            }`}
          >
            <div className="flex items-center">
              <div
                className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                  form.productType === type.value ? 'border-lime-500' : 'border-gray-300'
                }`}
              >
                {form.productType === type.value && (
                  <div className="w-3 h-3 rounded-full bg-lime-500"></div>
                )}
              </div>
              <span className="font-medium text-gray-900">{type.label}</span>
            </div>
          </button>
        ))}
      </div>

      {errors.productType && <p className="mt-2 text-sm text-red-600">{errors.productType}</p>}

      <button
        onClick={handleNext}
        className="w-full bg-lime-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-lime-600 transition-colors duration-200 mt-4"
      >
        Siguiente
      </button>
    </div>
  );
}
