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

  // 4. src/app/components/address-validation-dialog/address-validation-dialog.component.html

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

  
  // 5. src/app/pages/address-page-base.ts

// Inside awaitAddressValidationChoice(), handle UseSuggested and UseMyAddress when outcome.kind 
// === AddressValidationOutcomeKind.HardValidation && outcome.suggestedAddress, while keeping 
// Override as the fallback when no suggestedAddress exists:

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



// In address-page-base.ts, awaitAddressValidationChoice() runs from lines 756–816, and the exact block to replace is lines 808–812 inside the concatMap(choice => ...) callback.

// Current Lines 802–815


if (outcome.kind === AddressValidationOutcomeKind.SystemUnavailable) {
    return of(
      choice === AddressValidationChoice.Continue ? outcome.address : null,
    );
  }

  return of(
    choice === AddressValidationChoice.Override
      ? withPostalVerification(outcome.address, PostalVerificationCode.Overridden)
      : null,
  );
}),
```[cite: 28, 29]

### Replacement for Lines 808–812
```ts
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



// 1. src/app/components/address-validation-dialog/address-validation-dialog.component.html (Line 102)

//Change line 102 (} @else {) to:

} @else if (hardValidationPrompt?.suggestedAddress) {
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
    <aba-button
      type="tertiary"
      buttonSize="small"
      [label]="'addressValidationReturn' | translate"
      (btnClick)="select(choices.Return)"
    ></aba-button>
    <aba-button
      type="primary"
      buttonSize="small"
      [label]="'addressValidationOverride' | translate"
      (btnClick)="select(choices.Override)"
    ></aba-button>
  }



//2. src/app/pages/address-page-base.ts (Lines 808–812)

// In awaitAddressValidationChoice(), replace lines 808–812:

return of(
    choice === AddressValidationChoice.Override
      ? withPostalVerification(outcome.address, PostalVerificationCode.Overridden)
      : null,
  );


// with:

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


// 1. Bug in src/app/pages/address-page-base.ts (Lines 803–820)

// You accidentally overwrote the SystemUnavailable check instead of putting the HardValidation block after it:

// REMOVED:
if (outcome.kind === AddressValidationOutcomeKind.SystemUnavailable) {
    return of(
      choice === AddressValidationChoice.Continue ? outcome.address : null,
    );
  }

  
// Fix: Restore the SystemUnavailable block right above your new HardValidation block:

if (outcome.kind === AddressValidationOutcomeKind.SystemUnavailable) {
    return of(
      choice === AddressValidationChoice.Continue ? outcome.address : null,
    );
  }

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


  // Optional polish: fr.json line 259 (editBusinessAddress) dropped the apostrophe in "Modifier adresse de l'entreprise" (minor; won't break anything).


  // Fix in src/app/components/address-validation-dialog/address-validation-dialog.component.html

In the hardValidationPrompt block (lines 42 and 49), add { address: '' } to both translate pipes:


<p class="body-2 address-comparison__label">{{ 'addressValidationEntered' | translate: { address: '' } }}</p>


<p class="body-2 address-comparison__label">{{ 'addressValidationSuggested' | translate: { address: '' } }}</p>



// 1. Line 545 (1004 reasonCode X without postalAddressCC)

// Change 'addressValidationReasonDefault' to 'addressValidationReasonX':

).resolves.toMatchObject({
    kind: AddressValidationOutcomeKind.HardValidation,
    reasonKey: 'addressValidationReasonX',
  });


  // 2. Lines 610–613 (HTTP 500 SystemUnavailable)

// Replace the exact toHaveBeenCalledWith({...}) with expect.objectContaining:

expect(continuation).toHaveBeenCalledWith(
    expect.objectContaining({
      kind: AddressValidationOutcomeKind.SystemUnavailable,
      address: expect.objectContaining({
        ...canadianAddress,
        postalManagementVerificationCode: '100004',
      }),
    }),
  );



  // 3. Line 632 (addressCC absent on a Canadian address)

// Change AddressValidationOutcomeKind.Continue to

).resolves.toMatchObject({
    kind: AddressValidationOutcomeKind.SystemUnavailable,
    address: { ...changedHome, country: 'CA' },
  });


  // Update both lines to 'Verify your address':

//Line 264:

expect(fixture.nativeElement.textContent).toContain('Verify your address');


// Line 304:

expect(text).toContain('Verify your address');
```[cite: 85]


