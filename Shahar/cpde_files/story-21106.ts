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


    