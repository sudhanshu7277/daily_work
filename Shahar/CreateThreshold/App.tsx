import { useState } from 'react';
import CreateThresholdDrawer from './CreateThreshold/CreateThresholdDrawer';
import type { SelectOption, ThresholdFormValues } from './CreateThreshold/types';

// Mock data until the APIs are wired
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

export default function App() {
  const [open, setOpen] = useState(true);
  const [submitted, setSubmitted] = useState<ThresholdFormValues | null>(null);

  return (
    <div style={{ padding: 32, fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ fontSize: 20, marginTop: 0 }}>Create Threshold – sandbox</h1>
      <button
        type="button"
        onClick={() => setOpen(true)}
        style={{ height: 40, padding: '0 20px', borderRadius: 999, cursor: 'pointer' }}
      >
        Open Create Threshold
      </button>

      {submitted && (
        <>
          <h2 style={{ fontSize: 16, marginTop: 24 }}>Submitted values</h2>
          <pre style={{ background: '#f4f5f7', padding: 16, borderRadius: 6 }}>
            {JSON.stringify(submitted, null, 2)}
          </pre>
        </>
      )}

      <CreateThresholdDrawer
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={(values) => {
          setSubmitted(values);
          setOpen(false);
        }}
        initialValues={{ minAmount: '500,000.01' }}
        checkerOptions={checkerOptions}
        superCheckerOptions={superCheckerOptions}
        checker3Options={checker3Options}
      />
    </div>
  );
}
