import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import CreateThresholdDrawer from './CreateThresholdDrawer';

const input = (label: RegExp | string) => screen.getByLabelText(label) as HTMLInputElement;

const setup = (props = {}) => {
  const onClose = vi.fn();
  const onSubmit = vi.fn();
  render(<CreateThresholdDrawer open onClose={onClose} onSubmit={onSubmit} {...props} />);
  return { onClose, onSubmit };
};

describe('CreateThresholdDrawer', () => {
  afterEach(cleanup);

  it('renders nothing when closed', () => {
    render(<CreateThresholdDrawer open={false} onClose={vi.fn()} onSubmit={vi.fn()} />);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('renders title, sections and fields', () => {
    setup();
    expect(screen.getByRole('heading', { name: 'Create Threshold' })).toBeTruthy();
    expect(screen.getByText('Approval per checker')).toBeTruthy();
    expect(input(/Min Amount/).disabled).toBe(true);
    expect(screen.getByLabelText('Super Checker')).toBeTruthy();
  });

  it('calls onClose from Cancel, X and Escape', async () => {
    const { onClose } = setup();
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(3);
  });

  it('shows required errors and does not submit when empty', async () => {
    const { onSubmit } = setup();
    await userEvent.click(screen.getByRole('button', { name: 'Submit for Approval' }));
    expect(screen.getByText('Product Processor is required')).toBeTruthy();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('formats max amount on blur and submits when valid', async () => {
    const { onSubmit } = setup({ initialValues: { minAmount: '500,000.01' } });
    await userEvent.type(input(/Product Processor/), 'ADR');
    await userEvent.type(input(/Payment Type/), 'Wire');
    await userEvent.type(input(/Currency/), 'USD');
    await userEvent.type(input(/Module/), 'ADR');
    await userEvent.type(input(/Max Amount/), '1250000');
    await userEvent.tab();
    expect(input(/Max Amount/).value).toBe('1,250,000.00');

    await userEvent.click(screen.getByRole('button', { name: 'Submit for Approval' }));
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ productProcessor: 'ADR', maxAmount: '1,250,000.00' }),
    );
  });
});
