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





  /// Look at lines 23–33 in address-validation-dialog.component.spec.ts—that first test is currently broken by our reasonKey refactor because it sets reason: 'Uncorrectable address' on a HardValidation prompt.
// Here are the exact changes for src/app/components/address-validation-dialog/address-validation-dialog.component.spec.ts:
// 1. Update Lines 23–33 (HardValidation input property reasonKey)
// Replace reason: 'Uncorrectable address' with reasonKey: 'addressValidationReasonH':


fixture.componentRef.setInput('prompt', {
    kind: AddressValidationOutcomeKind.HardValidation,
    address: {
      addressType: '100000',
      country: 'CA',
      streetNumber: '1',
      streetName: 'Main St',
      city: 'Toronto',
    },
    reasonKey: 'addressValidationReasonH',
  });



// 2. Add HardValidation & SystemUnavailable Title, Reason, and Choice Tests
// Add these tests before the closing }); at line 166 to cover HardValidation (reasonKey vs.
//  addressValidationReasonDefault) and SystemUnavailable (addressValidationUnavailableTitle, 
// body/review keys, and AddressValidationChoice.Continue):


it('exposes the hard-validation title and suppresses the default reason key', () => {
    const component = new AddressValidationDialogComponent();
    const entered = {
      addressType: '100000' as const,
      country: 'CA' as const,
      streetNumber: '1',
      streetName: 'Main St',
      city: 'Toronto',
    };

    component.prompt = {
      kind: AddressValidationOutcomeKind.HardValidation,
      address: entered,
      reasonKey: 'addressValidationReasonZ',
    };
    expect(component.modalTitleKey).toBe('addressValidationHardTitle');
    expect(component.hardReasonKey).toBe('addressValidationReasonZ');

    component.prompt = {
      kind: AddressValidationOutcomeKind.HardValidation,
      address: entered,
      reasonKey: 'addressValidationReasonDefault',
    };
    expect(component.hardReasonKey).toBeNull();
  });

  it('renders system-unavailable copy and emits Continue when selected', async () => {
    jest.spyOn(ModalComponent.prototype, 'open').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({
      imports: [AddressValidationDialogComponent, TranslateModule.forRoot()],
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      addressValidationUnavailableTitle: 'Address verification unavailable',
      addressValidationUnavailableBody: 'System cannot verify address right now.',
      addressValidationUnavailableReview: 'Please review your address before continuing.',
    });
    translate.use('en');

    const fixture = TestBed.createComponent(AddressValidationDialogComponent);
    const selected = jest.fn();
    fixture.componentInstance.choice.subscribe(selected);

    fixture.componentRef.setInput('prompt', {
      kind: AddressValidationOutcomeKind.SystemUnavailable,
      address: {
        addressType: '100000',
        country: 'CA',
        streetNumber: '1',
        streetName: 'Main St',
        city: 'Toronto',
      },
    });
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.componentInstance.modalTitleKey).toBe(
      'addressValidationUnavailableTitle',
    );
    expect(fixture.nativeElement.textContent).toContain(
      'System cannot verify address right now.',
    );

    fixture.componentInstance.select(AddressValidationChoice.Continue);
    expect(selected).toHaveBeenCalledWith(AddressValidationChoice.Continue);

    fixture.destroy();
  });





