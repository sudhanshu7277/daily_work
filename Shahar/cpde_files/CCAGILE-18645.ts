
// Exact Fix in src/app/pages/address-page-base.ts

//Replace the SystemUnavailable block (around lines 803–810) with:

if (outcome.kind === AddressValidationOutcomeKind.SystemUnavailable) {
    if (choice === AddressValidationChoice.Continue) {
      return of(outcome.address);
    }
    return of(
      choice === AddressValidationChoice.UseMyAddress ||
        choice === AddressValidationChoice.Override
        ? withPostalVerification(outcome.address, PostalVerificationCode.Overridden)
        : null,
    );
  }

  
  npx jest src/app/pages/address-page-base.spec.ts src/app/components/address-validation-dialog/address-validation-dialog.component.spec.ts
  