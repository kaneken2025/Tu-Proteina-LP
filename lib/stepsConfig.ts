
import { FormData } from './formSchema';

export interface StepDefinition {
  id: string;
  isVisible: (form: FormData) => boolean;
  Component: React.ComponentType<StepProps>;
}

export interface StepProps {
  form: FormData;
  updateForm: (updates: Partial<FormData>) => void;
  onNext: () => void;
  onBack: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
  errors: Record<string, string>;
  setErrors: (errors: Record<string, string>) => void;
}

import StepBasicInfo from '@/components/form/StepBasicInfo';
import StepProductType from '@/components/form/StepProductType';
import StepFlavor from '@/components/form/StepFlavor';
import StepContent from '@/components/form/StepContent';
import StepPackaging from '@/components/form/StepPackaging';
import StepLabel from '@/components/form/StepLabel';
import StepMOQ from '@/components/form/StepMOQ';
import StepOptions from '@/components/form/StepOptions';
import StepDelivery from '@/components/form/StepDelivery';
import StepConsult from '@/components/form/StepConsult';

export const steps: StepDefinition[] = [
  {
    id: 'basic',
    isVisible: () => true,
    Component: StepBasicInfo
  },
  {
    id: 'productType',
    isVisible: () => true,
    Component: StepProductType
  },
  {
    id: 'flavor',
    isVisible: (form) => form.productType !== 'desgrasada_35',
    Component: StepFlavor
  },
  {
    id: 'content',
    isVisible: () => true,
    Component: StepContent
  },
  {
    id: 'packaging',
    isVisible: () => true,
    Component: StepPackaging
  },
  {
    id: 'label',
    isVisible: () => true,
    Component: StepLabel
  },
  {
    id: 'moq',
    isVisible: () => true,
    Component: StepMOQ
  },
  {
    id: 'options',
    isVisible: () => true,
    Component: StepOptions
  },
  {
    id: 'delivery',
    isVisible: () => true,
    Component: StepDelivery
  },
  {
    id: 'consult',
    isVisible: () => true,
    Component: StepConsult
  }
];
