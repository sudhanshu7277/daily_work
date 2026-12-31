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

Line 224: Fix AddressValidationOqtccomeKind.HardValidation → AddressValidationOutcomeKind.HardValidation

Lines 237–239 & 278–280: Update the stale SystemUnavailable translation stubs ('System cannot verify address right now.' / 'Review your address before continuing.') to match your current template/copy.

Lines 357–412: Update the SystemUnavailable button/close assertions (currently expecting Continue / Cancel) and fix line 408 (fixture.componentInstance.dnModalClosed(); → fixture.componentInstance.onModalClosed();).


// 4. src/app/core/facades/address.facade.spec.ts

Line 556: In the first SystemUnavailable it.each table ({ replyCode: '1006', expectedCode: '100014' }), change '100014' to '100004' once you apply the facade edit above.

Line 1329: In the updateAddress it.each table ({ replyCode: '1006', expectedCode: '100014' }), change '100014' to '100004' to stay consistent with the facade edit.

