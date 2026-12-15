Questions – CCAGILE-21106 (Canada Post error modals)

1) Blocker – What is the party-v2 code for "Unavailable" in the PostalManagementValidationCode table (Foreign is "100002")? Without it, Continue on the 1005/empty-response modal fails with a 500 error.

2) The ticket says Canada only, but the US validation prompt from CCAGILE-20695 is still active. Should US addresses keep the prompt or not?

3) Please confirm the behaviour for these cases:
 a) 1001/1002 with no suggested address – currently saves silently.
 b) X with no suggested address – currently shows the generic 1004 modal.
 c) Account address – does not call Canada Post validation at all. Is it in scope?

4) Should the "Resulting return code" from the ticket table (e.g. InvalidPostalCode) be saved when the user clicks Override? Currently it is not.

5) Please confirm or provide:
 a) French for the 1004 title and for the CONTINUE / CANCEL / ACCEPT buttons (not in the ticket; temporary text used for now).
 b) "disponibleà" in the 1005 French text – we corrected it to "disponible à".
 c) Unavailable modal – we used the first sentence of the message as the title. OK?
 d) Z wording differs from the other subcodes ("review the address" / "corrections"). Should Z keep its own text? Currently all subcodes share one review line.

QA note: until #1 is answered, Continue on the unavailable modal will not save. This is a known dependency.




// reply to Deian

Thanks Deian, went through #202. It doesn't conflict with my CCAGILE-21106 work. Your fix is in the account facade, and the change in address.facade.ts is just the mapper refactor. On the Home/Business/Physical pages, 1001/1002 already show the "Verify your address" modal, so the user chooses there, which matches CC. I'll pull #202 once it's in release/1.0 and re-run my tests.



// Fix for Z's review line

//en.json – add:

"addressValidationHardReviewZ": "Please review the address and make the required changes.",


//fr.json – add:

"addressValidationHardReviewZ": "Veuillez vérifier l’adresse et apporter les corrections nécessaires.",

//address-validation-dialog.component.html – replace:

<p class="body-2">{{ 'addressValidationHardReview' | translate }}</p>

//with:

<p class="body-2">
  {{ (hardPrompt.reason === 'addressValidationReasonZ'
        ? 'addressValidationHardReviewZ'
        : 'addressValidationHardReview') | translate }}
</p>


//Then remove the review-line wording from the Z key you added earlier, so addressValidationReasonZ has only its middle line.


// ITEMS COMPLETED

// CCAGILE-21106 – Canada Post error modals: status & open questions

- 1000 / 1003: no modal, save continues (1003 marked as foreign) – unchanged.
- 1001 / 1002: "Verify your address" modal with Use suggested / Use my address – unchanged.
- 1004: modal now shows the subcode-specific message from the ticket (Z, D, H, B, P, M, R) in EN and FR, instead of the raw API text. Unknown subcode shows only the title and "Please review and make the required changes". Title updated to "Address doesn't meet Canada Post Standards (CP)".
- 1004 + X (ExtraInfoFound): shows the entered and suggested addresses with Return / Accept / Override. Accept fills in the suggested address.
- 1005 / 1006 / 1007 / empty reply: new "Postal Management system is unavailable" modal with Continue / Cancel. Continue on 1005 or an empty reply saves the address with an "unavailable" status (see Q1).
- Unit tests added/updated for the facade, the validation dialog and the business address page (all passing).
- Reviewed PR #202 (Account address 1001/1002 now matches CC behaviour). No conflict with this work; will pull once merged to release/1.0.


//OPEN QUESTIONS

1) [Backend – blocker] Which party-v2 code should be saved for an "Unavailable" postal verification status (Foreign = "100002")? Without it, Continue on the unavailable modal fails with a 500.

2) [BA] CCAGILE-21106 is Canada-only, but CCAGILE-20695 added a validation prompt for US addresses. Should US keep it?

3) [BA] If 1001/1002 returns no suggested address, we currently save without a modal (existing behaviour). PR #202 treats "nothing to compare" as an error on Account address, matching CC. Should we do the same here and show the generic 1004 modal? Recommended: yes.

4) [Design/Content] Please confirm:
 a) The "Postal Management system unavailable" modal (1005–1007) has no separate title in the ticket or the .NET app. We use its first sentence as the title. Is that OK?
 b) French button labels not in the ticket: CONTINUER / ANNULER / ACCEPTER. Are these correct?



//customer id

65377932415695201320261028223929572


npx jest address-validation business-address address.facade



// CHANGES DECEMBER 15TH 2026


//Step 1: add a helper (after line 1061)

// After the closing } of validateAddress on line 1061, and before private 
// addressValidationChoiceRequired( on line 1063, paste:


  /** Unavailable popup (Continue/Cancel). 1005, empty reply and API failures mark the address unavailable. */
  private unavailableOutcome(address: Address, markUnavailable = true): AddressValidationOutcome {
    return {
      kind: AddressValidationOutcomeKind.SystemUnavailable,
      address: markUnavailable
        ? {
            ...address,
            postalManagementVerificationCode: POSTAL_MANAGEMENT_VERIFICATION_CODE_UNAVAILABLE,
          }
        : address,
    };
  }


  // Step 2: HTTP errors (lines 1057–1059)

// Replace these lines:

catchError(err =>
  throwError(() => new Error(`validateAddressCC failed: ${describeApiError(err)}`)),
),


//with:

catchError(() => of(this.unavailableOutcome(address))),

//Step 3: simplify the unavailable block (lines 1040–1053)

// Replace everything from 
if (isUnavailable) { through its closing } with:

// with

if (isUnavailable) {
  return this.unavailableOutcome(
    address,
    !replyCode || replyCode === AddressValidationReplyCode.SystemUnavailable,
  );
}


//Step 4: 1001/1002 with no suggestion (inside lines 1019–1032)

//Line 1031 is the } that closes 

if (suggestedAddress) {. Directly after it, 
  
  //and before line 1032 }, 

// add:

        // No suggested address to compare: show the generic 1004 modal (matches CC / PR #202)
        return {
          kind: AddressValidationOutcomeKind.HardValidation,
          address,
          reason: '',
        };


//  Step 5: delete the dead code (lines 986–995)

// Delete the whole commented-out // 
// 
// if (output && replyCode === ...UncorrectableAddress) { block.


// Step 6: non-Success result (lines 970–972)

// Replace:

if (result.result.code !== '200' || result.result.status !== 'Success') {
  throw new Error(result.result.messages?.join('; ') || 'Address validation failed.');
}

//with:

if (result?.result?.code !== '200' || result?.result?.status !== 'Success') {
  return this.unavailableOutcome(address);
}




/// So go ahead and replace lines 1023–1027 with the new code:

        // Canada Post returned the same address as entered: nothing to choose, continue
        if (output.postalAddressCC) {
          return { kind: AddressValidationOutcomeKind.Continue, address };
        }
        // No suggested address returned: show the generic 1004 modal (matches CC / PR #202)
        return {
          kind: AddressValidationOutcomeKind.HardValidation,
          address,
          reason: '',
        };


// UNIT TEST FIXES


// Next, update the spec and run the tests.

// 1. Fix the "rejects unsuccessful transport-level" test (line ~518) in address.facade.spec.ts.

// Rename it to 'shows the unavailable prompt for unsuccessful transport-level validation responses'.
// Replace its .rejects.toThrow('validateAddressCC failed') expectation with:

await expect(
  firstValueFrom(facade.validateAddressAndContinue(changedHome, outcome => of(outcome))),
).resolves.toMatchObject({
  kind: AddressValidationOutcomeKind.SystemUnavailable,
  address: {
    postalManagementVerificationCode: POSTAL_MANAGEMENT_VERIFICATION_CODE_UNAVAILABLE,
  },
});


// 2. Add the HTTP 500 test right after it:

it('shows the unavailable prompt when validateAddressCC fails with an HTTP error', async () => {
  partyContactPointService.validatePostalAddressCc.mockReturnValue(
    throwError(() => new HttpErrorResponse({ status: 500 })),
  );

  await expect(
    firstValueFrom(facade.validateAddressAndContinue(changedHome, outcome => of(outcome))),
  ).resolves.toMatchObject({
    kind: AddressValidationOutcomeKind.SystemUnavailable,
    address: {
      postalManagementVerificationCode: POSTAL_MANAGEMENT_VERIFICATION_CODE_UNAVAILABLE,
    },
  });
});



///////////////////////////////

// Replace lines 296–323, the whole it('continues without a prompt for an exact match or a response without a suggestion', …), with these two tests:

it('continues without a prompt for a valid (1000) response', async () => {
  partyContactPointService.validatePostalAddressCc.mockReturnValue(
    of({
      result: { code: '200', status: 'Success' },
      addressCC: { mailableCheckResult: { replyCode: '1000' } },
    }),
  );

  await expect(
    firstValueFrom(facade.validateAddressAndContinue(changedHome, outcome => of(outcome))),
  ).resolves.toMatchObject({
    kind: AddressValidationOutcomeKind.Continue,
    address: changedHome,
  });
});

it('shows the generic 1004 prompt when 1001/1002 returns no suggested address', async () => {
  partyContactPointService.validatePostalAddressCc.mockReturnValue(
    of({
      result: { code: '200', status: 'Success' },
      addressCC: { mailableCheckResult: { replyCode: '1002' } },
    }),
  );

  await expect(
    firstValueFrom(facade.validateAddressAndContinue(changedHome, outcome => of(outcome))),
  ).resolves.toMatchObject({
    kind: AddressValidationOutcomeKind.HardValidation,
    address: changedHome,
    reason: '',
  });
});


/// console log

console.log('[CCAGILE-21106] update payload address', {
  streetNumber: address.streetNumber,
  streetName: address.streetName,
  postalManagementVerificationCode: address.postalManagementVerificationCode,
});



// git diff origin/release/1.0...HEAD -- src/app/core/models/address.model.ts src/asset/i18n/fr.json src/asset/i18n/en.json
