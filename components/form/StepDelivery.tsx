'use client';

import { StepProps } from '@/lib/stepsConfig';
import { DeliveryType } from '@/lib/formSchema';

export default function StepDelivery({ form, updateForm, onNext, errors, setErrors }: StepProps) {
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.delivery) {
      newErrors.delivery = 'Por favor, selecciona cómo te gustaría recibir el producto';
    }

    if (form.delivery === 'entrega_asu' && !form.address.trim()) {
      newErrors.address = 'La dirección es requerida';
    }

    if (form.delivery === 'otra_ciudad' && !form.deliveryOtherCity.trim()) {
      newErrors.deliveryOtherCity = 'Por favor, contanos desde dónde trabajás o en qué ciudad te gustaría recibir';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  const deliveryTypes: { value: DeliveryType; label: string }[] = [
    { value: 'retiro_asu', label: 'Retiro en Asunción' },
    { value: 'entrega_asu', label: 'Entrega a domicilio en Asunción' },
    { value: 'otra_ciudad', label: 'Otra ciudad / consultar' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Entrega</h2>
      <p className="text-gray-600 mb-4">¿Cómo te gustaría recibir el producto?</p>

      <div className="space-y-3">
        {deliveryTypes.map((type) => (
          <button
            key={type.value}
            onClick={() => {
              updateForm({ delivery: type.value });
              if (type.value !== 'entrega_asu') {
                updateForm({ address: '' });
              }
              if (type.value !== 'otra_ciudad') {
                updateForm({ deliveryOtherCity: '' });
              }
            }}
            className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ${
              form.delivery === type.value
                ? 'border-lime-500 bg-lime-50'
                : 'border-gray-300 hover:border-lime-300'
            }`}
          >
            <div className="flex items-center">
              <div
                className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                  form.delivery === type.value ? 'border-lime-500' : 'border-gray-300'
                }`}
              >
                {form.delivery === type.value && (
                  <div className="w-3 h-3 rounded-full bg-lime-500"></div>
                )}
              </div>
              <span className="font-medium text-gray-900">{type.label}</span>
            </div>
          </button>
        ))}
      </div>

      {errors.delivery && <p className="mt-2 text-sm text-red-600">{errors.delivery}</p>}

      {form.delivery === 'entrega_asu' && (
        <div className="mt-4">
          <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
            Dirección <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="address"
            value={form.address}
            onChange={(e) => updateForm({ address: e.target.value })}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
              errors.address ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Calle, número, barrio"
          />
          {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
        </div>
      )}

      {form.delivery === 'otra_ciudad' && (
        <div className="mt-4">
          <label htmlFor="deliveryOtherCity" className="block text-sm font-medium text-gray-700 mb-2">
            Contanos desde dónde trabajás / en qué ciudad te gustaría recibir <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="deliveryOtherCity"
            value={form.deliveryOtherCity}
            onChange={(e) => updateForm({ deliveryOtherCity: e.target.value })}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
              errors.deliveryOtherCity ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Ej: Ciudad del Este, Encarnación"
          />
          {errors.deliveryOtherCity && <p className="mt-1 text-sm text-red-600">{errors.deliveryOtherCity}</p>}
        </div>
      )}

      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          Por ahora trabajamos principalmente en Asunción. Otras ubicaciones a consultar.
        </p>
      </div>

      <button
        onClick={handleNext}
        className="w-full bg-lime-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-lime-600 transition-colors duration-200 mt-4"
      >
        Siguiente
      </button>
    </div>
  );
}
