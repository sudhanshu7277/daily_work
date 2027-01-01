// In the Network tab, do you see a POST / PUT save call 
// (like updatePartyUsingPost or similar) after validateAddressCC now?
// In src/app/pages/address-page-base.ts, drop that one quick log at the top of
//  next: savedAddress => { (around line 731) and inside error: err => { (around line 742):


next: savedAddress => {
    console.log('[addr-val:saved]', savedAddress);
    if (!savedAddress) {
      this.isSaving = false;
      return;
    }

    
//and:

error: err => {
    console.log('[addr-val:error]', err);
    this.handleSaveError();
  }

  

  git diff src/app/pages/address-page-base.ts


  sed -n '795,840p' src/app/pages/address-page-base.ts
grep -n -C 5 "AddressValidationChoice\.Override" src/app/pages/address-page-base.ts



//Also, if you haven't already, add the two temporary logs inside onSave()'s .subscribe({ ... }) block in src/app/pages/address-page-base.ts:

next: savedAddress => {
    console.log('[addr-val:saved]', savedAddress);
    if (!savedAddress) {
      this.isSaving = false;
      return;
    }
    ...
  },
  error: err => {
    console.log('[addr-val:error]', err);
    this.handleSaveError();
  },
  

  // Exact Fix (src/app/pages/address-page-base.ts)
// At line ~840 (inside HardValidation && outcome.suggestedAddress, right below UseSuggested), 
// add || choice === AddressValidationChoice.Override:


return of(
    -    choice === AddressValidationChoice.UseMyAddress
    +    choice === AddressValidationChoice.UseMyAddress ||
    +      choice === AddressValidationChoice.Override
           ? withPostalVerification(outcome.address, PostalVerificationCode.Overridden)
           : null,
       );
    

//////////

if (outcome.kind === AddressValidationOutcomeKind.SystemUnavailable) {
    return of(
      choice === AddressValidationChoice.UseMyAddress ||
        choice === AddressValidationChoice.Override
        ? withPostalVerification(outcome.address, PostalVerificationCode.Overridden)
        : null,
    );
  }

  


///////////



return of(
    choice === AddressValidationChoice.UseMyAddress ||
      choice === AddressValidationChoice.Override
      ? withPostalVerification(outcome.address, PostalVerificationCode.Overridden)
      : null,
  );
  
