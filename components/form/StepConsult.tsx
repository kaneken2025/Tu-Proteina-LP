'use client';

import { StepProps } from '@/lib/stepsConfig';

export default function StepConsult({ form, updateForm }: StepProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Consultas adicionales</h2>
      <p className="text-gray-600 mb-4">¿Tenés alguna consulta o comentario adicional?</p>

      <div>
        <label htmlFor="consultText" className="block text-sm font-medium text-gray-700 mb-2">
          Comentarios (opcional)
        </label>
        <textarea
          id="consultText"
          value={form.consultText}
          onChange={(e) => updateForm({ consultText: e.target.value })}
          rows={6}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent"
          placeholder={`Ejemplo:
• ¿A quién te gustaría vender esta proteína? (clientes del gimnasio, seguidores, empleados, etc.)
• ¿Dónde te gustaría venderla? (en el gimnasio, en eventos, online, etc.)
• ¿Cuándo te gustaría empezar a venderla?
• Cualquier otra idea o solicitud especial.`}
        />
      </div>

      <div className="mt-6 p-4 bg-lime-50 border border-lime-200 rounded-lg">
        <p className="text-sm text-lime-800 font-medium">
          Estás a punto de enviar tu consulta. Revisá los datos y presioná "Enviar" para finalizar.
        </p>
      </div>
    </div>
  );
}
