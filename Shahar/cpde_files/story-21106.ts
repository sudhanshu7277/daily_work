// 1. src/app/core/facades/address.facade.ts — Fix 1006 (GeneralError) SystemUnavailable Mapping

// In validateAddress(), 1006 (GeneralError) is currently omitted from the SystemUnavailable branch, 
// so it falls through to PostalVerificationCode.Invalid (100014) instead of 
// PostalVerificationCode.SystemUnavailable (100004).

// Lines 1091–1095: Inside validateAddress(), add 
// replyCode === AddressValidationReplyCode.GeneralError || 
// to the SystemUnavailable condition (right between SystemUnavailable on 
// line 1093 and SystemError on line 1094).


if (
    (policy.mailableAddressCheck && !replyCode) ||
    replyCode === AddressValidationReplyCode.SystemUnavailable ||
    replyCode === AddressValidationReplyCode.GeneralError ||
    replyCode === AddressValidationReplyCode.SystemError
  ) {
    return {
      kind: AddressValidationOutcomeKind.SystemUnavailable,
      address: withPostalVerification(address, PostalVerificationCode.SystemUnavailable),
    };
  }

  

  // 2. src/app/components/address-validation-dialog/address-validation-dialog.component.ts — Wire All 1004 Subcode Titles (Including P & X)

// UNCORRECTABLE_REASON_KEY_MAP already maps Z, D, H, B, P, M, R, X, and en.json / fr.json already 
// define the matching *Title keys (addressValidationReasonZTitle, addressValidationReasonDTitle, 
// addressValidationReasonHTitle, addressValidationReasonBTitle, addressValidationReasonPTitle, 
// addressValidationReasonMTitle, addressValidationReasonRTitle, addressValidationReasonXTitle, 
// addressValidationReasonDefaultTitle). Update modalTitleKey() so 1004 + P (and B, M, R, X) 
// do not fall back to addressValidationHardTitle:

// Lines 72–83: Inside get modalTitleKey(): string, add case 
// 'addressValidationReasonB':, case 'addressValidationReasonP':, 
// case 'addressValidationReasonM':, case 'addressValidationReasonR':, 
// and case 'addressValidationReasonX': (each returning its matching *Title key)
//  before case 'addressValidationReasonDefault':


switch (this.hardValidationPrompt?.reasonKey) {
    case 'addressValidationReasonZ':
      return 'addressValidationReasonZTitle';
    case 'addressValidationReasonD':
      return 'addressValidationReasonDTitle';
    case 'addressValidationReasonH':
      return 'addressValidationReasonHTitle';
    case 'addressValidationReasonB':
      return 'addressValidationReasonBTitle';
    case 'addressValidationReasonP':
      return 'addressValidationReasonPTitle';
    case 'addressValidationReasonM':
      return 'addressValidationReasonMTitle';
    case 'addressValidationReasonR':
      return 'addressValidationReasonRTitle';
    case 'addressValidationReasonX':
      return 'addressValidationReasonXTitle';
    case 'addressValidationReasonDefault':
      return 'addressValidationReasonDefaultTitle';
    default:
      return 'addressValidationHardTitle';
  }

  
// 3. src/app/components/address-validation-dialog/address-validation-dialog.component.spec.ts

// Here are the exact before-and-after code changes for src/app/components/address-validation-dialog/address-validation-dialog.component.spec.ts, using the copy confirmed in your en.json:

// 1. Line 224 — Fix Enum Typo
// Replace:

expect(component.prompt).toMatchObject({
    kind: AddressValidationOqtccomeKind.HardValidation,
    reasonKey: 'addressValidationReasonDefault',
  });

  
// With:

expect(component.prompt).toMatchObject({
    kind: AddressValidationOutcomeKind.HardValidation,
    reasonKey: 'addressValidationReasonDefault',
  });

  
// 2. Lines 237–240 & 278–281 — Update Stale SystemUnavailable Translation Stubs

// In both tests ('renders system-unavailable copy and emits Continue when selected' 
// and 'renders both unavailable body and review messages in the DOM'), update 
// translate.setTranslation('en', ...) to match your current en.json values:
// Replace lines 237–240:

addressValidationUnavailableTitle: 'Address verification unavailable',
addressValidationUnavailableBody: 'System cannot verify address right now.',
addressValidationUnavailableReview: 'Please review your address before continuing.',


//With:

addressValidationUnavailableTitle: 'Verify your address',
addressValidationUnavailableBody:
  "We're unable to verify your address at this time. Please review the suggested address before continuing.",
addressValidationUnavailableReview:
  'Please review the suggested address before continuing.',

//Replace lines 278–281:

addressValidationUnavailableTitle: 'Address verification unavailable',
addressValidationUnavailableBody: 'Service is temporarily unavailable.',
addressValidationUnavailableReview: 'Review your details and continue.',


//With:

addressValidationUnavailableTitle: 'Verify your address',
addressValidationUnavailableBody:
  "We're unable to verify your address at this time. Please review the suggested address before continuing.",
addressValidationUnavailableReview:
  'Please review the suggested address before continuing.',


  // 3. Line 408 — Fix dnModalClosed Typo
//(Lines 357–412 test the current SystemUnavailable Continue/Cancel footer buttons in address-validation-dialog.component.html. If PO/QA confirms keeping Continue/Cancel as-is, only fix the typo on line 408 below.)

// Replace line 408:

fixture.componentInstance.dnModalClosed();
expect(emitted).toContain(AddressValidationChoice.Cancel);


//With:

fixture.componentInstance.onModalClosed();
expect(emitted).toContain(AddressValidationChoice.Cancel);


// 4. Here are the exact before-and-after changes for src/app/core/facades/address.facade.spec.ts:

// 1. Lines 551–558 (it.each in validation outcomes)
// Replace line 556:


it.each([
    { replyCode: '1005', expectedCode: '100004' },
    { replyCode: '1007', expectedCode: '100004' },
    { replyCode: '', expectedCode: '100004' },
    { replyCode: undefined, expectedCode: '100004' },
    { replyCode: '1006', expectedCode: '100014' },
    { replyCode: '9999', expectedCode: '100014' },
  ])(

// With:

it.each([
    { replyCode: '1005', expectedCode: '100004' },
    { replyCode: '1007', expectedCode: '100004' },
    { replyCode: '', expectedCode: '100004' },
    { replyCode: undefined, expectedCode: '100004' },
    { replyCode: '1006', expectedCode: '100004' },
    { replyCode: '9999', expectedCode: '100014' },
  ])(


// 2. Lines 1327–1331 (it.each in updateAddress)
//Replace line 1329:

it.each([
    { replyCode: '1005', expectedCode: '100004' },
    { replyCode: '1006', expectedCode: '100014' },
    { replyCode: '9999', expectedCode: '100014' },
  ])('sends $expectedCode when continuing after reply $replyCode', async ({ replyCode, expectedCode }) => {

// With:

it.each([
    { replyCode: '1005', expectedCode: '100004' },
    { replyCode: '1006', expectedCode: '100004' },
    { replyCode: '9999', expectedCode: '100014' },
  ])('sends $expectedCode when continuing after reply $replyCode', async ({ replyCode, expectedCode }) => {

// 1. src/app/core/models/address-validation.model.ts (Lines 54–58)
//Add optional suggestedAddress to the HardValidation outcome variant.
//Replace:

| {
    kind: AddressValidationOutcomeKind.HardValidation;
    address: Address;
    reasonKey: string;
  }


// With:

| {
    kind: AddressValidationOutcomeKind.HardValidation;
    address: Address;
    reasonKey: string;
    suggestedAddress?: Address;
  }


// 2. `src/app/core/facades/address.facade.ts` (Lines 1082–1089)
/// Pass `suggestedAddress` on `HardValidation` whenever `postalAddressCC` is returned for `1004` (`Z, D, H, B, P, M, R, X`, or unknown).

// Replace

if (output && replyCode === AddressValidationReplyCode.UncorrectableAddress) {
return {
  kind: AddressValidationOutcomeKind.HardValidation,
  address,
  reasonKey: resolveUncorrectableReasonKey(reasonCode),
};
}

// With:

if (output && replyCode === AddressValidationReplyCode.UncorrectableAddress) {
    const suggestedAddress =
      this.mapSuggestedAddress(address, output.postalAddressCC) ?? undefined;
    return {
      kind: AddressValidationOutcomeKind.HardValidation,
      address,
      reasonKey: resolveUncorrectableReasonKey(reasonCode),
      ...(suggestedAddress ? { suggestedAddress } : {}),
    };
  }

  
// 3. src/app/components/address-validation-dialog/address-validation-dialog.component.ts (Lines 72–83)
//Wire B, P, M, R, and X in modalTitleKey() so every 1004 subcode resolves to its own *Title key instead of falling back to addressValidationHardTitle.

//Replace:

switch (this.hardValidationPrompt?.reasonKey) {
    case 'addressValidationReasonZ':
      return 'addressValidationReasonZTitle';
    case 'addressValidationReasonD':
      return 'addressValidationReasonDTitle';
    case 'addressValidationReasonH':
      return 'addressValidationReasonHTitle';
    case 'addressValidationReasonDefault':
      return 'addressValidationReasonDefaultTitle';
    default:
      return 'addressValidationHardTitle';
  }

  
  // With:

  switch (this.hardValidationPrompt?.reasonKey) {
    case 'addressValidationReasonZ':
      return 'addressValidationReasonZTitle';
    case 'addressValidationReasonD':
      return 'addressValidationReasonDTitle';
    case 'addressValidationReasonH':
      return 'addressValidationReasonHTitle';
    case 'addressValidationReasonB':
      return 'addressValidationReasonBTitle';
    case 'addressValidationReasonP':
      return 'addressValidationReasonPTitle';
    case 'addressValidationReasonM':
      return 'addressValidationReasonMTitle';
    case 'addressValidationReasonR':
      return 'addressValidationReasonRTitle';
    case 'addressValidationReasonX':
      return 'addressValidationReasonXTitle';
    case 'addressValidationReasonDefault':
      return 'addressValidationReasonDefaultTitle';
    default:
      return 'addressValidationHardTitle';
  }

  // 4

} @else if (hardValidationPrompt) {
    @if (hardValidationPrompt.reasonKey === 'addressValidationReasonDefault') {
      <p class="body-2">{{ 'addressValidationReasonDefaultBody' | translate }}</p>
    } @else {
      <p class="body-2">{{ hardValidationPrompt.reasonKey | translate }}</p>
      @if (hardValidationPrompt.suggestedAddress) {
        <div class="address-comparison">
          <div class="address-comparison__address">
            <p class="body-2 address-comparison__label">{{ 'addressValidationEntered' | translate }}</p>
            <p class="body-2 address-comparison__value">{{ addressText(hardValidationPrompt.address) }}</p>
            <ng-container
              *ngTemplateOutlet="deliveryAndInstallation; context: { $implicit: hardValidationPrompt.address }"
            ></ng-container>
          </div>
          <div class="address-comparison__address">
            <p class="body-2 address-comparison__label">{{ 'addressValidationSuggested' | translate }}</p>
            <p class="body-2 address-comparison__value">{{ addressText(hardValidationPrompt.suggestedAddress) }}</p>
            <ng-container
              *ngTemplateOutlet="deliveryAndInstallation; context: { $implicit: hardValidationPrompt.suggestedAddress }"
            ></ng-container>
          </div>
        </div>
      }
    }
  } @else if (systemUnavailablePrompt) {



    
    // Footer (Lines 84–96):
// Leave addressValidationReasonDefault untouched (USE MY ADDRESS / CLOSE). 
// For non-default hardValidationPrompt, add the suggestedAddress branch right 
// before the RETURN / OVERRIDE fallback:


} @else if (hardValidationPrompt.reasonKey === 'addressValidationReasonDefault') {
    <aba-button
      type="tertiary"
      buttonSize="small"
      [label]="'addressValidationUseMyAddress' | translate"
      (btnClick)="select(choices.UseMyAddress)"
    ></aba-button>
    <aba-button
      type="primary"
      buttonSize="small"
      [label]="'addressValidationClose' | translate"
      (btnClick)="select(choices.Cancel)"
    ></aba-button>
  } @else if (hardValidationPrompt.suggestedAddress) {
    <aba-button
      type="tertiary"
      buttonSize="small"
      [label]="'addressValidationUseMyAddress' | translate"
      (btnClick)="select(choices.UseMyAddress)"
    ></aba-button>
    <aba-button
      type="primary"
      buttonSize="small"
      [label]="'addressValidationUseSuggested' | translate"
      (btnClick)="select(choices.UseSuggested)"
    ></aba-button>
  } @else {
    <!-- Keep your existing RETURN / OVERRIDE buttons here for hardValidationPrompt without suggestedAddress -->
  }
  
  

  // 5. src/app/pages/address-page-base.ts (Lines 808–813)
//Handle UseSuggested / UseMyAddress for HardValidation when outcome.suggestedAddress exists, 
// keeping Override as the fallback when it doesn't.

//Replace:

return of(
    choice === AddressValidationChoice.Override
      ? withPostalVerification(outcome.address, PostalVerificationCode.Overridden)
      : null,
  );

  
// With:

if (
    outcome.kind === AddressValidationOutcomeKind.HardValidation &&
    outcome.suggestedAddress
  ) {
    if (choice === AddressValidationChoice.UseSuggested) {
      const selected = withPostalVerification(
        outcome.suggestedAddress,
        PostalVerificationCode.Accurate,
      );
      this.applyAddressToForm(selected);
      return of(selected);
    }
    return of(
      choice === AddressValidationChoice.UseMyAddress
        ? withPostalVerification(outcome.address, PostalVerificationCode.Overridden)
        : null,
    );
  }
  
  return of(
    choice === AddressValidationChoice.Override
      ? withPostalVerification(outcome.address, PostalVerificationCode.Overridden)
      : null,
  );

  
  //### What You Should Leave Alone
  * **`en.json` & `fr.json` (lines 60–92):** All `1004` subcode titles, bodies, and `USE MY ADDRESS` / `USE SUGGESTED` / `CLOSE` labels are already present and match Jira (without Jira's stray space before the period in `P`)[cite: 62, 80, 99].
  * **`default/unknown` (`addressValidationReasonDefault`):** Already renders with no address comparison and `USE MY ADDRESS` / `CLOSE`[cite: 110, 111].
  
  Once you save those 5 files and reload your `1004 + P` override in Chrome, 
  you should see the subcode copy, `You entered:` / `Suggested:`, and **`USE MY ADDRESS` / `USE SUGGESTED`** 
  in both EN and FR—then we can test the rest of the scenarios.

  




