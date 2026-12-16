// Here are the exact changes for src/app/core/facades/address.facade.spec.ts, matching the structure and helpers already used in your file.
//1. Update Lines 318–338 (1004 Hard Validation reasonKey & Subcodes)
// Replace the existing it('returns the API reason for every uncorrectable-address 
// outcome', ...) test (which still expects reason: 'The house number is invalid.') 
// with assertions checking reasonKey across all 1004 subcodes (Z, D, H, B, P, M, R) 
// plus unknown/empty fallback (addressValidationReasonDefault).


it.each([
    { reasonCode: 'Z', expectedKey: 'addressValidationReasonZ' },
    { reasonCode: 'D', expectedKey: 'addressValidationReasonD' },
    { reasonCode: 'H', expectedKey: 'addressValidationReasonH' },
    { reasonCode: 'B', expectedKey: 'addressValidationReasonB' },
    { reasonCode: 'P', expectedKey: 'addressValidationReasonP' },
    { reasonCode: 'M', expectedKey: 'addressValidationReasonM' },
    { reasonCode: 'R', expectedKey: 'addressValidationReasonR' },
    { reasonCode: 'UNKNOWN', expectedKey: 'addressValidationReasonDefault' },
    { reasonCode: '', expectedKey: 'addressValidationReasonDefault' },
  ])(
    'returns HardValidation with $expectedKey for 1004 reasonCode "$reasonCode"',
    async ({ reasonCode, expectedKey }) => {
      partyContactPointService.validatePostalAddressCc.mockReturnValue(
        of({
          result: { code: '200', status: 'Success' },
          addressCC: {
            mailableCheckResult: {
              replyCode: '1004',
              reasonCode,
            },
          },
        }),
      );

      await expect(
        firstValueFrom(
          facade.validateAddressAndContinue(changedHome, outcome => of(outcome)),
        ),
      ).resolves.toMatchObject({
        kind: AddressValidationOutcomeKind.HardValidation,
        reasonKey: expectedKey,
      });
    },
  );


// 2. Add 1004 + 'X' Suggestion & Fallback Tests
// Inside describe('validation outcomes', ...), add coverage for replyCode: 
// '1004' with reasonCode: 'X' when postalAddressCC is present (and falling back to 
// HardValidation with addressValidationReasonDefault when postalAddressCC is missing):


it('returns Suggestion for replyCode 1004 with reasonCode X when postalAddressCC is present', async () => {
    partyContactPointService.validatePostalAddressCc.mockReturnValue(
      of({
        result: { code: '200', status: 'Success' },
        addressCC: {
          mailableCheckResult: {
            replyCode: '1004',
            reasonCode: 'X',
          },
          postalAddressCC: {
            streetNumber: '10',
            streetName: 'Queen St W',
            cityName: 'Toronto',
            provStateCode: 'ON',
            postalAreaCode: 'M5H 2N2',
          },
        },
      }),
    );

    const continuation = jest.fn((outcome: AddressValidationOutcome) =>
      of(outcome),
    );
    const outcome = await firstValueFrom(
      facade.validateAddressAndContinue(changedHome, continuation),
    );

    expect(outcome).toMatchObject({
      kind: AddressValidationOutcomeKind.Suggestion,
      address: changedHome,
      suggestedAddress: {
        streetNumber: '10',
        streetName: 'Queen St W',
        city: 'Toronto',
        province: 'ON',
        canadianPostalCode: 'M5H 2N2',
      },
    });
    expect(continuation).toHaveBeenCalledWith(outcome);
  });

  it('falls back to HardValidation with default reasonKey for 1004 reasonCode X without postalAddressCC', async () => {
    partyContactPointService.validatePostalAddressCc.mockReturnValue(
      of({
        result: { code: '200', status: 'Success' },
        addressCC: {
          mailableCheckResult: {
            replyCode: '1004',
            reasonCode: 'X',
          },
        },
      }),
    );

    await expect(
      firstValueFrom(
        facade.validateAddressAndContinue(changedHome, outcome => of(outcome)),
      ),
    ).resolves.toMatchObject({
      kind: AddressValidationOutcomeKind.HardValidation,
      reasonKey: 'addressValidationReasonDefault',
    });
  });



  // 3. Add SystemUnavailable (1005–1007 and Empty/Missing replyCode) Tests
// Still inside describe('validation outcomes', ...), add coverage for 1005, 
// 1006, 1007, empty string, and missing replyCode:


it.each(['1005', '1006', '1007', '', undefined])(
    'returns SystemUnavailable for replyCode %j',
    async replyCode => {
      partyContactPointService.validatePostalAddressCc.mockReturnValue(
        of({
          result: { code: '200', status: 'Success' },
          addressCC: {
            mailableCheckResult: replyCode !== undefined ? { replyCode } : {},
          },
        }),
      );

      await expect(
        firstValueFrom(
          facade.validateAddressAndContinue(changedHome, outcome => of(outcome)),
        ),
      ).resolves.toMatchObject({
        kind: AddressValidationOutcomeKind.SystemUnavailable,
        address: changedHome,
      });
    },
  );


