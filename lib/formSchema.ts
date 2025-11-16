
export type ProductType = 'desgrasada_35' | 'soy_70' | 'bar' | 'cookie' | 'consultar_tipo';
export type DeliveryType = 'retiro_asu' | 'entrega_asu' | 'otra_ciudad';
export type PackagingType = 'client_provides' | 'plain_bags' | 'printed';
export type LabelType = 'own_design' | 'need_design';
export type PrintType = 'color' | 'bw';

export interface FormData {
  nombre: string;
  empresa: string;
  whatsapp: string;
  instagram: string;

  productType: ProductType | '';

  flavor: string;
  flavorCustom: string;

  content: string;
  contentCustom: string;

  packaging: PackagingType | '';
  packagingSize: string;
  packagingPrintType: PrintType | '';
  packagingQuantity: string;

  label: LabelType | '';
  brandName: string;
  brandColors: string;
  brandStyle: string;

  moq: string;
  moqCustom: string;

  options: string[];
  customRecipe: string;

  delivery: DeliveryType | '';
  address: string;
  deliveryOtherCity: string;

  consultText: string;
}

export const initialFormData: FormData = {
  nombre: '',
  empresa: '',
  whatsapp: '',
  instagram: '',
  productType: '',
  flavor: '',
  flavorCustom: '',
  content: '',
  contentCustom: '',
  packaging: '',
  packagingSize: '',
  packagingPrintType: '',
  packagingQuantity: '',
  label: '',
  brandName: '',
  brandColors: '',
  brandStyle: '',
  moq: '',
  moqCustom: '',
  options: [],
  customRecipe: '',
  delivery: '',
  address: '',
  deliveryOtherCity: '',
  consultText: ''
};
