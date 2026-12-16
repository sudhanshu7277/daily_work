// Exact Line-by-Line Additions & Changes
//File 1: src/app/core/models/address-validation.model.ts
//Lines 14–20 (AddressValidationChoice): Add Continue = 'continue'.
//Lines 22–26 (AddressValidationOutcomeKind): Add SystemUnavailable = 'SYSTEM_UNAVAILABLE'.
///Lines 32–39 (AddressValidationOutcome): Replace reason: string on HardValidation with 
// reasonKey: string (so the template translates the subcode key in both EN and FR) and add the
//  SystemUnavailable union member.


// Lines 14–39
export enum AddressValidationChoice {
    UseSuggested = 'useSuggested',
    UseMyAddress = 'useMyAddress',
    Override = 'override',
    Return = 'return',
    Continue = 'continue',
    Cancel = 'cancel',
  }
  
  export enum AddressValidationOutcomeKind {
    Continue = 'CONTINUE',
    Suggestion = 'SUGGESTION',
    HardValidation = 'HARD_VALIDATION',
    SystemUnavailable = 'SYSTEM_UNAVAILABLE',
  }
  
  export enum AddressValidationErrorCode {
    ChoiceRequired = 'ADDRESS_VALIDATION_CHOICE_REQUIRED',
  }
  
  export type AddressValidationOutcome =
    | { kind: AddressValidationOutcomeKind.Continue; address: Address }
    | {
        kind: AddressValidationOutcomeKind.Suggestion;
        address: Address;
        suggestedAddress: Address;
      }
    | {
        kind: AddressValidationOutcomeKind.HardValidation;
        address: Address;
        reasonKey: string;
      }
    | {
        kind: AddressValidationOutcomeKind.SystemUnavailable;
        address: Address;
      };

      
// File 2: src/app/core/facades/address.facade.ts
// Lines 84–103 (module-level helpers above @Injectable): Add the 1004 subcode-to-translation-key map and resolver.

// Add right after line 103 (above @Injectable)
const UNCORRECTABLE_REASON_KEY_MAP: Readonly<Record<string, string>> = {
    Z: 'addressValidationReasonZ',
    D: 'addressValidationReasonD',
    H: 'addressValidationReasonH',
    B: 'addressValidationReasonB',
    P: 'addressValidationReasonP',
    M: 'addressValidationReasonM',
    R: 'addressValidationReasonR',
  };
  
  function resolveUncorrectableReasonKey(reasonCode?: string): string {
    const code = (reasonCode ?? '').trim().toUpperCase();
    return UNCORRECTABLE_REASON_KEY_MAP[code] ?? 'addressValidationReasonDefault';
  }

  

// Lines 971–1010 (inside private validateAddress): Update reply-code branching so 1004 + 'X' 
// maps to Suggestion, all other 1004 subcodes map to HardValidation with reasonKey, and 
// 1005/1006/1007/empty map to SystemUnavailable.

// Replace lines 971–1010
const output = result.addressCC;
const replyCode = output?.mailableCheckResult?.replyCode?.trim();
const reasonCode = output?.mailableCheckResult?.reasonCode?.trim().toUpperCase();

if (output && replyCode === AddressValidationReplyCode.ForeignAddress) {
  return {
    kind: AddressValidationOutcomeKind.Continue,
    address: {
      ...address,
      postalManagementVerificationCode: POSTAL_MANAGEMENT_VERIFICATION_CODE_FOREIGN,
    },
  };
}

if (output && replyCode === AddressValidationReplyCode.Valid) {
  return {
    kind: AddressValidationOutcomeKind.Continue,
    address,
  };
}

if (
  output &&
  (replyCode === AddressValidationReplyCode.MinorCorrections ||
    replyCode === AddressValidationReplyCode.InvalidAddress ||
    (replyCode === AddressValidationReplyCode.UncorrectableAddress && reasonCode === 'X'))
) {
  const suggestedAddress = this.mapSuggestedAddress(address, output.postalAddressCC);
  if (suggestedAddress) {
    return {
      kind: AddressValidationOutcomeKind.Suggestion,
      address,
      suggestedAddress,
    };
  }
}

if (output && replyCode === AddressValidationReplyCode.UncorrectableAddress) {
  return {
    kind: AddressValidationOutcomeKind.HardValidation,
    address,
    reasonKey: resolveUncorrectableReasonKey(reasonCode),
  };
}

if (
  !replyCode ||
  replyCode === AddressValidationReplyCode.SystemUnavailable ||
  replyCode === AddressValidationReplyCode.GeneralError ||
  replyCode === AddressValidationReplyCode.SystemError
) {
  return {
    kind: AddressValidationOutcomeKind.SystemUnavailable,
    address,
  };
}

return { kind: AddressValidationOutcomeKind.Continue, address };


// File 3: src/app/components/address-validation-dialog/address-validation-dialog.component.ts
// Lines 45–56: Add systemUnavailablePrompt getter and update modalTitleKey to return 
// 'addressValidationUnavailableTitle' when systemUnavailablePrompt is active.

// Replace lines 45–56
get hardValidationPrompt(): Extract<
  AddressValidationOutcome,
  { kind: AddressValidationOutcomeKind.HardValidation }
> | null {
  return this.prompt?.kind === AddressValidationOutcomeKind.HardValidation
    ? this.prompt
    : null;
}

get systemUnavailablePrompt(): Extract<
  AddressValidationOutcome,
  { kind: AddressValidationOutcomeKind.SystemUnavailable }
> | null {
  return this.prompt?.kind === AddressValidationOutcomeKind.SystemUnavailable
    ? this.prompt
    : null;
}

get modalTitleKey(): string {
  if (this.suggestionPrompt) {
    return 'addressValidationSuggestionTitle';
  }
  if (this.systemUnavailablePrompt) {
    return 'addressValidationUnavailableTitle';
  }
  return 'addressValidationHardTitle';
}


// File 4: src/app/components/address-validation-dialog/address-validation-dialog.component.html
// Lines 33–43 (modal body): Render the 1004 subcode reason via hardPrompt.reasonKey | 
// translate (hiding the reason paragraph for default/unknown so only "Please review and make 
// the required changes." displays under the title), and add the @else if (systemUnavailablePrompt) body block.


<!-- Replace lines 33–43 -->
} @else if (hardValidationPrompt; as hardPrompt) {
  @if (hardPrompt.reasonKey !== 'addressValidationReasonDefault') {
    <p class="body-2">{{ hardPrompt.reasonKey | translate }}</p>
  }
  <p class="body-2">{{ 'addressValidationHardReview' | translate }}</p>
} @else if (systemUnavailablePrompt) {
  <p class="body-2">{{ 'addressValidationUnavailableBody' | translate }}</p>
  <p class="body-2">{{ 'addressValidationUnavailableReview' | translate }}</p>
}



// Lines 58–70 (modalFooter): Add the @else if (systemUnavailablePrompt) branch with CANCEL 
// (choices.Cancel) and CONTINUE (choices.Continue) buttons.


<!-- Replace lines 58–70 -->
} @else if (systemUnavailablePrompt) {
  <aba-button
    type="tertiary"
    buttonSize="small"
    [label]="'cancel' | translate"
    (btnClick)="select(choices.Cancel)"
  ></aba-button>
  <aba-button
    type="primary"
    [label]="'continue' | translate"
    (btnClick)="select(choices.Continue)"
  ></aba-button>
} @else {
  <aba-button
    type="tertiary"
    buttonSize="small"
    [label]="'addressValidationReturn' | translate"
    (btnClick)="select(choices.Return)"
  ></aba-button>
  <aba-button
    type="primary"
    [label]="'addressValidationOverride' | translate"
    (btnClick)="select(choices.Override)"
  ></aba-button>
}



// File 5: src/asset/i18n/en.json
// Lines 60–72: Update addressValidationHardTitle to match the Jira reference screenshot 
// ("Address doesn't meet Canada Post Standards (CP)"), remove the unused addressValidationHardReason 
// / addressValidationUnknownReason keys, and add the 1004 subcode keys (Z, D, H, B, P, M, R) plus the 
// 1005–1007 unavailable keys.

// Replace lines 60–72
"addressValidationSuggestionTitle": "Verify your address",
"addressValidationSuggestionMessage": "The above entered address does not meet Canada Post Standards (CP). Please verify before processing.",
"addressValidationSuggested": "Suggested: {{address}}",
"addressValidationEntered": "You entered: {{address}}",
"addressValidationUseSuggested": "USE SUGGESTED",
"addressValidationUseMyAddress": "USE MY ADDRESS",
"addressValidationHardTitle": "Address doesn't meet Canada Post Standards (CP)",
"addressValidationHardReview": "Please review and make the required changes.",
"addressValidationReasonZ": "The postal code and city combination wasn't found in the CP database.",
"addressValidationReasonD": "Apartment number missing or not found in CP database an apartment level match is required.",
"addressValidationReasonH": "House number not found on street.",
"addressValidationReasonB": "Insufficient or blank address information.",
"addressValidationReasonP": "Lockbox/bag/PO box range not found.",
"addressValidationReasonM": "Multiple matches were found.",
"addressValidationReasonR": "Route service identifier not found.",
"addressValidationUnavailableTitle": "The Postal Management system is unavailable at this time.",
"addressValidationUnavailableBody": "The address cannot be validated.",
"addressValidationUnavailableReview": "Please review and make the required changes.",
"addressValidationReturn": "RETURN",
"addressValidationOverride": "OVERRIDE",
"addressValidationChoiceRequired": "Address verification required",


// File 6: src/asset/i18n/fr.json
// Lines 60–72: Update the French strings to match the exact French text in AC1 and AC2.

// Replace lines 60–72
"addressValidationSuggestionTitle": "Vérifiez votre adresse",
"addressValidationSuggestionMessage": "L'adresse indiquée ci-dessus ne respecte pas les normes de Postes Canada. Vérifiez cette adresse avant de l'utiliser.",
"addressValidationSuggested": "Adresse suggérée : {{address}}",
"addressValidationEntered": "Adresse saisie : {{address}}",
"addressValidationUseSuggested": "UTILISER L'ADRESSE SUGGÉRÉE",
"addressValidationUseMyAddress": "UTILISER MON ADRESSE",
"addressValidationHardTitle": "L'adresse entrée n'est pas conforme aux normes de Postes Canada.",
"addressValidationHardReview": "Veuillez le vérifier et apporter les modifications nécessaires.",
"addressValidationReasonZ": "La combinaison du code postal et de la ville est introuvable dans la base de données de Postes Canada.",
"addressValidationReasonD": "Numéro d'appartement manquant ou introuvable dans la base de données de Postes Canada. Numéro d'appartement valide requis.",
"addressValidationReasonH": "Numéro introuvable sur la rue.",
"addressValidationReasonB": "Renseignements insuffisants ou manquants.",
"addressValidationReasonP": "Série de sacs ou de cases postales introuvable.",
"addressValidationReasonM": "Plusieurs occurrences ont été trouvées.",
"addressValidationReasonR": "Code de mode de livraison introuvable.",
"addressValidationUnavailableTitle": "Le système de gestion du courrier n'est pas disponible à l'heure actuelle.",
"addressValidationUnavailableBody": "L'adresse ne peut pas être validée.",
"addressValidationUnavailableReview": "Vérifiez l'adresse auprès du client avant de l'utiliser.",
"addressValidationReturn": "RETOUR",
"addressValidationOverride": "PASSER OUTRE",
"addressValidationChoiceRequired": "Confirmation de l'adresse requise",





//// Final Step: Apply the AddressPageBase Edit
// Apply the exact change in src/app/pages/address-page-base.ts (lines 772–777) so 
// HomeAddressComponent, BusinessAddressComponent, and PhysicalAddressComponent proceed 
// cleanly when the user selects CONTINUE on the SystemUnavailable (1005 / 1006 / 1007 / empty) dialog:


// src/app/pages/address-page-base.ts (lines 772–777)
}

if (outcome.kind === AddressValidationOutcomeKind.SystemUnavailable) {
  return of(
    choice === AddressValidationChoice.Continue ? outcome.address : null,
  );
}

return of(
  choice === AddressValidationChoice.Override ? outcome.address : null,
);
}),




