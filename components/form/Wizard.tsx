'use client';

import { useState } from 'react';
import { FormData, initialFormData } from '@/lib/formSchema';
import { steps } from '@/lib/stepsConfig';
import ProgressBar from './ProgressBar';

export default function Wizard() {
  const [form, setForm] = useState<FormData>(initialFormData);
  const [stepIndex, setStepIndex] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const updateForm = (updates: Partial<FormData>) => {
    setForm((prev) => ({ ...prev, ...updates }));
    setErrors({});
  };

  const visibleSteps = steps.filter((step) => step.isVisible(form));
  const currentStep = visibleSteps[stepIndex];
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === visibleSteps.length - 1;

  const handleNext = () => {
    if (stepIndex < visibleSteps.length - 1) {
      setStepIndex(stepIndex + 1);
      setErrors({});
    }
  };

  const handleBack = () => {
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
      setErrors({});
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok && data.ok) {
        setSubmitSuccess(true);
        setForm(initialFormData);
        setStepIndex(0);
      } else {
        setSubmitError(data.error || 'Error al enviar el formulario. Por favor, intenta de nuevo.');
      }
    } catch (error) {
      setSubmitError('Error de conexión. Por favor, verifica tu conexión e intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <div className="mb-4">
            <svg
              className="mx-auto h-16 w-16 text-lime-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Gracias por tu interés!
          </h2>
          <p className="text-gray-600 mb-6">
            Hemos recibido tu consulta. Nos pondremos en contacto contigo pronto.
          </p>
          <button
            onClick={() => setSubmitSuccess(false)}
            className="bg-lime-500 hover:bg-lime-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
          >
            Enviar otra consulta
          </button>
        </div>
      </div>
    );
  }

  const CurrentStepComponent = currentStep.Component;

  return (
    <div className="max-w-2xl mx-auto p-6 md:p-8 bg-white rounded-lg shadow-lg">
      <ProgressBar current={stepIndex + 1} total={visibleSteps.length} />

      <div className="mb-8">
        <CurrentStepComponent
          form={form}
          updateForm={updateForm}
          onNext={handleNext}
          onBack={handleBack}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          errors={errors}
          setErrors={setErrors}
        />
      </div>

      {submitError && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 text-sm">{submitError}</p>
        </div>
      )}

      <div className="flex justify-between items-center pt-6 border-t border-gray-200">
        <button
          onClick={handleBack}
          disabled={isFirstStep}
          className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
            isFirstStep
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Atrás
        </button>

        {isLastStep ? (
          <button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-200 ${
              isSubmitting
                ? 'bg-lime-400 text-white cursor-not-allowed'
                : 'bg-lime-500 text-white hover:bg-lime-600'
            }`}
          >
            {isSubmitting ? 'Enviando...' : 'Enviar'}
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="bg-lime-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-lime-600 transition-colors duration-200"
          >
            Siguiente
          </button>
        )}
      </div>
    </div>
  );
}
