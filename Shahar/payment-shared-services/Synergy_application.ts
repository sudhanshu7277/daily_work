//address-validation-dialog.component.spec.ts

//Step 1: imports

//File ke sabse upar dekhiye ki ye imports pehle se hain ya nahi. Jo nahi hain, sirf 
// wahi jodiye. Do baar import karne par error aayega.

import { AddressValidationDialogComponent } from './address-validation-dialog.component';
import {
  AddressValidationChoice,
  AddressValidationOutcomeKind,
  type AddressValidationOutcome,
} from '../../core/models/address-validation.model';
import type { Address } from '../../core/models/address.model';


//Step 2: naye tests

// File ke bilkul aakhir mein, aakhri }); ke baad, ye poora block paste kijiye. Ye ek alag describe hai:


describe('AddressValidationDialogComponent – CCAGILE-21106 logic', () => {
  let component: AddressValidationDialogComponent;
  const entered = { city: 'KINGSTON' } as Address;
  const suggested = { city: 'TORONTO' } as Address;

  const unavailable: AddressValidationOutcome = {
    kind: AddressValidationOutcomeKind.SystemUnavailable,
    address: entered,
  };
  const hard: AddressValidationOutcome = {
    kind: AddressValidationOutcomeKind.HardValidation,
    address: entered,
    reason: 'addressValidationReasonP',
  };
  const hardWithSuggestion: AddressValidationOutcome = {
    kind: AddressValidationOutcomeKind.HardValidation,
    address: entered,
    reason: '',
    suggestedAddress: suggested,
  };
  const suggestion: AddressValidationOutcome = {
    kind: AddressValidationOutcomeKind.Suggestion,
    address: entered,
    suggestedAddress: suggested,
  };

  beforeEach(() => {
    component = new AddressValidationDialogComponent();
  });

  describe('unavailablePrompt', () => {
    it('returns the prompt for a SystemUnavailable outcome', () => {
      component.prompt = unavailable;
      expect(component.unavailablePrompt).toBe(unavailable);
    });

    it.each([hard, suggestion, null])('returns null for other prompts', prompt => {
      component.prompt = prompt;
      expect(component.unavailablePrompt).toBeNull();
    });
  });

  describe('modalTitleKey', () => {
    it('uses the unavailable title for SystemUnavailable', () => {
      component.prompt = unavailable;
      expect(component.modalTitleKey).toBe('addressValidationUnavailableTitle');
    });

    it('uses the suggestion title for a Suggestion', () => {
      component.prompt = suggestion;
      expect(component.modalTitleKey).toBe('addressValidationSuggestionTitle');
    });

    it.each([hard, hardWithSuggestion])('uses the hard title for HardValidation', prompt => {
      component.prompt = prompt;
      expect(component.modalTitleKey).toBe('addressValidationHardTitle');
    });
  });

  describe('hardValidationPrompt', () => {
    it('exposes the reason key for a 1004 subcode', () => {
      component.prompt = hard;
      expect(component.hardValidationPrompt?.reason).toBe('addressValidationReasonP');
      expect(component.hardValidationPrompt?.suggestedAddress).toBeUndefined();
    });

    it('exposes the suggested address for reason code X', () => {
      component.prompt = hardWithSuggestion;
      expect(component.hardValidationPrompt?.suggestedAddress).toBe(suggested);
    });
  });

  describe('choices', () => {
    it.each([
      AddressValidationChoice.Continue,
      AddressValidationChoice.Cancel,
      AddressValidationChoice.UseSuggested,
    ])('emits %s when selected', choice => {
      const emitted: AddressValidationChoice[] = [];
      component.choice.subscribe(value => emitted.push(value));

      component.select(choice);

      expect(emitted).toEqual([choice]);
    });

    it('emits Cancel when the modal is closed without a choice', () => {
      const emitted: AddressValidationChoice[] = [];
      component.choice.subscribe(value => emitted.push(value));

      component.onModalClosed();

      expect(emitted).toEqual([AddressValidationChoice.Cancel]);
    });
  });
});





