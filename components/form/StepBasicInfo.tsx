'use client';

import { StepProps } from '@/lib/stepsConfig';

export default function StepBasicInfo({ form, updateForm, onNext, errors, setErrors }: StepProps) {
  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }

    if (!form.whatsapp.trim()) {
      newErrors.whatsapp = 'El WhatsApp es requerido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Información Básica</h2>

      <div>
        <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
          Nombre <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="nombre"
          value={form.nombre}
          onChange={(e) => updateForm({ nombre: e.target.value })}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
            errors.nombre ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Tu nombre completo"
        />
        {errors.nombre && <p className="mt-1 text-sm text-red-600">{errors.nombre}</p>}
      </div>

      <div>
        <label htmlFor="empresa" className="block text-sm font-medium text-gray-700 mb-2">
          Empresa
        </label>
        <input
          type="text"
          id="empresa"
          value={form.empresa}
          onChange={(e) => updateForm({ empresa: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
          placeholder="Nombre de tu empresa o gimnasio"
        />
      </div>

      <div>
        <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 mb-2">
          WhatsApp <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          id="whatsapp"
          value={form.whatsapp}
          onChange={(e) => updateForm({ whatsapp: e.target.value })}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent ${
            errors.whatsapp ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="+595 XXX XXX XXX"
        />
        {errors.whatsapp && <p className="mt-1 text-sm text-red-600">{errors.whatsapp}</p>}
      </div>

      <div>
        <label htmlFor="instagram" className="block text-sm font-medium text-gray-700 mb-2">
          Instagram @
        </label>
        <input
          type="text"
          id="instagram"
          value={form.instagram}
          onChange={(e) => updateForm({ instagram: e.target.value })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
          placeholder="@tuusuario"
        />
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
