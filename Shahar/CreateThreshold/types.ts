export interface SelectOption {
  label: string;
  value: string;
}

export interface ThresholdFormValues {
  productProcessor: string;
  paymentType: string;
  currency: string;
  module: string;
  minAmount: string;
  maxAmount: string;
  checker: string;
  superChecker: string;
  checker3: string;
}

export const EMPTY_THRESHOLD: ThresholdFormValues = {
  productProcessor: '',
  paymentType: '',
  currency: '',
  module: '',
  minAmount: '',
  maxAmount: '',
  checker: '',
  superChecker: '',
  checker3: '',
};

/** Fields marked with * in the design */
export const REQUIRED_FIELDS: (keyof ThresholdFormValues)[] = [
  'productProcessor',
  'paymentType',
  'currency',
  'module',
  'minAmount',
  'maxAmount',
];
