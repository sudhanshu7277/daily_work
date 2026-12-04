import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import styles from './CreateThresholdDrawer.module.css';
import { EMPTY_THRESHOLD, REQUIRED_FIELDS } from './types';
import type { SelectOption, ThresholdFormValues } from './types';

interface CreateThresholdDrawerProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: ThresholdFormValues) => void;
  initialValues?: Partial<ThresholdFormValues>;
  checkerOptions?: SelectOption[];
  superCheckerOptions?: SelectOption[];
  checker3Options?: SelectOption[];
}

type Errors = Partial<Record<keyof ThresholdFormValues, boolean>>;

const formatAmount = (raw: string): string => {
  const num = Number(raw.replace(/,/g, ''));
  if (raw.trim() === '' || Number.isNaN(num)) return raw;
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

export default function CreateThresholdDrawer({
  open,
  onClose,
  onSubmit,
  initialValues,
  checkerOptions = [],
  superCheckerOptions = [],
  checker3Options = [],
}: CreateThresholdDrawerProps) {
  const [values, setValues] = useState<ThresholdFormValues>({ ...EMPTY_THRESHOLD, ...initialValues });
  const [errors, setErrors] = useState<Errors>({});

  // Reset the form each time the drawer opens (ref avoids resetting on every parent render)
  const initialRef = useRef(initialValues);
  initialRef.current = initialValues;
  useEffect(() => {
    if (open) {
      setValues({ ...EMPTY_THRESHOLD, ...initialRef.current });
      setErrors({});
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const setField = (name: keyof ThresholdFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: false }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    REQUIRED_FIELDS.forEach((f) => {
      if (!values[f].trim()) next[f] = true;
    });
    setErrors(next);
    if (Object.keys(next).length === 0) onSubmit(values);
  };

  const textField = (
    name: keyof ThresholdFormValues,
    label: string,
    opts: { disabled?: boolean; amount?: boolean } = {},
  ) => {
    const required = REQUIRED_FIELDS.includes(name);
    return (
      <div className={styles.field}>
        <label htmlFor={`ct-${name}`} className={styles.label}>
          {required && <span className={styles.required}>*</span>}
          {label}
        </label>
        <input
          id={`ct-${name}`}
          className={`${styles.input} ${errors[name] ? styles.inputError : ''}`}
          value={values[name]}
          disabled={opts.disabled}
          inputMode={opts.amount ? 'decimal' : undefined}
          aria-invalid={!!errors[name]}
          onChange={(e) => setField(name, e.target.value)}
          onBlur={opts.amount ? (e) => setField(name, formatAmount(e.target.value)) : undefined}
        />
        {errors[name] && <span className={styles.errorText}>{label} is required</span>}
      </div>
    );
  };

  const selectField = (name: keyof ThresholdFormValues, label: string, options: SelectOption[]) => (
    <div className={styles.field}>
      <label htmlFor={`ct-${name}`} className={styles.label}>
        {label}
      </label>
      <div className={styles.selectWrap}>
        <select
          id={`ct-${name}`}
          className={`${styles.input} ${styles.select}`}
          value={values[name]}
          onChange={(e) => setField(name, e.target.value)}
        >
          <option value="">Select</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg className={styles.chevron} width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );

  return (
    <div className={styles.backdrop} onClick={onClose}>
      <aside
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ct-title"
        onClick={(e) => e.stopPropagation()}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <header className={styles.header}>
            <h2 id="ct-title" className={styles.title}>
              Create Threshold
            </h2>
            <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </header>
          <div className={styles.body}>
            <section>
              <h3 className={styles.sectionTitle}>Threshold</h3>
              <div className={styles.grid}>
                {textField('productProcessor', 'Product Processor')}
                {textField('paymentType', 'Payment Type')}
                {textField('currency', 'Currency')}
                {textField('module', 'Module')}
                {textField('minAmount', 'Min Amount', { disabled: true, amount: true })}
                {textField('maxAmount', 'Max Amount', { amount: true })}
              </div>
            </section>
            <hr className={styles.divider} />
            <section>
              <h3 className={styles.sectionTitle}>Approval per checker</h3>
              <div className={styles.grid}>
                {selectField('checker', 'Checker', checkerOptions)}
                {selectField('superChecker', 'Super Checker', superCheckerOptions)}
                {selectField('checker3', 'Checker 3', checker3Options)}
              </div>
            </section>
          </div>
          <footer className={styles.footer}>
            <button type="button" className={styles.btnSecondary} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={styles.btnPrimary}>
              Submit for Approval
            </button>
          </footer>
        </form>
      </aside>
    </div>
  );
}
