// src/pages/createThreshold/CreateThresholdPage.tsx
import { useNavigate } from 'react-router-dom';
import CreateThresholdDrawer from './CreateThresholdDrawer';
import type { SelectOption, ThresholdFormValues } from './types';

// Mock options until the checker APIs are wired
const checkerOptions: SelectOption[] = [
  { label: 'C11', value: 'C11' },
  { label: 'C12', value: 'C12' },
  { label: 'C13', value: 'C13' },
];
const superCheckerOptions: SelectOption[] = [
  { label: 'SC01', value: 'SC01' },
  { label: 'SC02', value: 'SC02' },
];
const checker3Options: SelectOption[] = [
  { label: 'Not required', value: 'NOT_REQUIRED' },
  { label: 'C14', value: 'C14' },
];

// Where the panel goes when it is closed or submitted
const RETURN_TO = '/threshold-configuration';

export default function CreateThresholdPage() {
  const navigate = useNavigate();

  const handleSubmit = (values: ThresholdFormValues) => {
    // TODO: call the create-threshold API here
    console.log('[CreateThreshold] submit', values);
    navigate(RETURN_TO);
  };

  return (
    <CreateThresholdDrawer
      open // the route controls visibility: on this URL the panel is always open
      onClose={() => navigate(RETURN_TO)}
      onSubmit={handleSubmit}
      initialValues={{ minAmount: '500,000.01' }}
      checkerOptions={checkerOptions}
      superCheckerOptions={superCheckerOptions}
      checker3Options={checker3Options}
    />
  );
}
