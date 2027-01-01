


/// Exact Fix

Revert just address.facade.spec.ts lines 555 and 1337 back to '100004':


// src/app/core/facades/address.facade.spec.ts (lines 555 & 1337)
- { replyCode: '1006', expectedCode: '100014' },
+ { replyCode: '1006', expectedCode: '100004' },



pnpm test -- address.facade.spec.ts
git add src/app/core/facades/address.facade.spec.ts
git commit -m "test(CCAGILE-18645): restore expected 100004 code for reply 1006 in address.facade.spec.ts"
git push


// 1. Required Fix in src/asset/i18n/fr.json
// Line 323 (phoneUpdatedSuccess — AC 3): Jira specifies Votre numéro de téléphone a bien
//  été mis à jour à [numéro de téléphone]., but your diff changed à to ::

- "phoneUpdatedSuccess": "Votre numéro de téléphone a bien été mis à jour : {{phone}}.",
+ "phoneUpdatedSuccess": "Votre numéro de téléphone a bien été mis à jour à {{phone}}.",



grep -nE "AddressUpdated|AddressDeleted|phoneDeleted|emailDeleted|contactUpdateFailed|phoneDuplicateDevice" src/asset/i18n/en.json src/asset/i18n/fr.json

/// src/app/pages/address-page-base.ts
// (lines 803–833),


if (outcome.kind === AddressValidationOutcomeKind.SystemUnavailable) {
    return of(
      choice === AddressValidationChoice.Continue ? outcome.address : null,
    );
  }

  


if (outcome.kind === AddressValidationOutcomeKind.SystemUnavailable) {
    return of(
-     choice === AddressValidationChoice.Continue ? outcome.address : null,
+     choice === AddressValidationChoice.Continue ||
+       choice === AddressValidationChoice.UseMyAddress
+       ? outcome.address
+       : null,
    );
  }


  sed -n '765,795p' src/app/pages/address-page-base.ts
  grep -n -C 12 "validateAddressForSave" src/app/pages/address-page-base.ts src/app/pages/home-address/home-address.component.ts
  
///////


grep -rn "address-validation-dialog\|validationChoiceSubject" src/app/
git diff src/asset/i18n/fr.json


sed -n '145,165p' src/app/pages/home-address/home-address.component.html
sed -n '840,865p' src/app/pages/address-page-base.ts


grep -n -C 5 "addressValidationUseMyAddress" src/app/components/address-validation-dialog/address-validation-dialog.component.html


// Exact Fix in src/app/pages/address-page-base.ts
//Include AddressValidationChoice.Override in the SystemUnavailable check (and wrap with 
// withPostalVerification if your facade/API expects an overridden code there, matching HardValidation on line 826):

if (outcome.kind === AddressValidationOutcomeKind.SystemUnavailable) {
    return of(
      choice === AddressValidationChoice.Continue ||
        choice === AddressValidationChoice.UseMyAddress ||
        choice === AddressValidationChoice.Override
        ? outcome.address
        : null,
    );
  }


  ///

  git diff src/app/pages/address-page-base.ts
grep -n -C 8 "updateAddressAfterValidation\|handleSaveError" src/app/pages/address-page-base.ts


/////

sed -n '785,840p' src/app/pages/address-page-base.ts
grep -n -C 15 "updateAddressAfterValidation(" src/app/pages/address-page-base.ts



awaitAddressValidationChoice
console.log('[addr-val]', { kind: outcome.kind, hasSuggested: !!outcome.suggestedAddress, choice });


return choiceSubject.pipe(
    take(1),
    concatMap(choice => {
      this.addressValidationPrompt.set(null);
      this.validationChoiceSubject = undefined;
      console.log('[addr-val]', {
        kind: outcome.kind,
        hasSuggested: 'suggestedAddress' in outcome && !!outcome.suggestedAddress,
        choice,
      });
      if (outcome.kind === AddressValidationOutcomeKind.Suggestion) {
  
  



        // Exact Fix in src/app/pages/address-page-base.ts
// Update the HardValidation && outcome.suggestedAddress override check 
// to accept AddressValidationChoice.Override as well (and remove the temporary console.log before pushing):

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
-      choice === AddressValidationChoice.UseMyAddress
+      choice === AddressValidationChoice.UseMyAddress ||
+        choice === AddressValidationChoice.Override
        ? withPostalVerification(outcome.address, PostalVerificationCode.Overridden)
        : null,
    );
  }



//////


// src/app/pages/address-page-base.ts (lines 812-816)
return of(
    -      choice === AddressValidationChoice.UseMyAddress
    +      choice === AddressValidationChoice.UseMyAddress ||
    +        choice === AddressValidationChoice.Override
             ? withPostalVerification(outcome.address, PostalVerificationCode.Overridden)
             : null,
         );
    ```[cite: 12, 40]
    
    Quick sanity check after saving:
    * Confirm lines 801–811 still have `if (choice === AddressValidationChoice.UseSuggested)` and `this.applyAddressToForm(selected);`[cite: 12, 40].
    * Keep the `SystemUnavailable` branch at **lines 791–798** with `Continue || UseMyAddress || Override`[cite: 40].
    


