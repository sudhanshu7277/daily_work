//फ़ाइल: pages/business-address/business-address.component.spec.ts
//Step 1: import

//लाइन 18 से 24 वाले import में, जो '../../core/models/address.model' से आता है, ADDRESS_TYPE_BUSINESS के नीचे ये एक नाम जोड़िए:


POSTAL_MANAGEMENT_VERIFICATION_CODE_UNAVAILABLE,


//Step 2: नए tests

// लाइन 185 पर 'does not save until the user accepts a suggested address' वाला test }); 
// से ख़त्म होता है। उसके ठीक नीचे, और लाइन 187 के it('accepts a suggestion that only changes case… से पहले, ये पूरा block डालिए:


describe('CCAGILE-21106 validation choices', () => {
  const entered: Address = {
    addressType: ADDRESS_TYPE_BUSINESS,
    country: 'CA',
    streetNumber: '10',
    streetName: 'Queen St W',
    city: 'Toronto',
    province: 'ON',
    canadianPostalCode: 'M5H2N2',
  };
  const suggested: Address = {
    ...entered,
    streetNumber: '1',
    streetName: 'Yonge St',
    canadianPostalCode: 'M5E1E5',
  };

  function saveWithOutcome(outcome: AddressValidationOutcome) {
    const facade = TestBed.inject(AddressFacade);
    jest.spyOn(facade, 'getActivePartyContext').mockReturnValue({
      partyId: 'E123',
      partyType: EnumPartyType.Person,
    });
    jest
      .spyOn(facade, 'validateAddressAndContinue')
      .mockImplementation((_address, continuation) => continuation(outcome));
    const saveSpy = jest
      .spyOn(facade, 'createAddressAfterValidation')
      .mockReturnValue(NEVER);

    component.pageMode = 'newAddress';
    component.activeForm.patchValue(entered);
    expect(component.activeForm.valid).toBe(true);

    component.onSave();
    return saveSpy;
  }

  it('saves the unavailable-marked address when the user continues on 1005', () => {
    const saveSpy = saveWithOutcome({
      kind: AddressValidationOutcomeKind.SystemUnavailable,
      address: {
        ...entered,
        postalManagementVerificationCode: POSTAL_MANAGEMENT_VERIFICATION_CODE_UNAVAILABLE,
      },
    });

    expect(component.addressValidationPrompt()).toMatchObject({
      kind: AddressValidationOutcomeKind.SystemUnavailable,
    });
    expect(saveSpy).not.toHaveBeenCalled();

    component.onAddressValidationChoice(AddressValidationChoice.Continue);

    expect(saveSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        streetNumber: '10',
        postalManagementVerificationCode: POSTAL_MANAGEMENT_VERIFICATION_CODE_UNAVAILABLE,
      }),
      expect.objectContaining({ partyId: 'E123' }),
      [],
    );
  });

  it('does not save when the user cancels the unavailable prompt', () => {
    const saveSpy = saveWithOutcome({
      kind: AddressValidationOutcomeKind.SystemUnavailable,
      address: entered,
    });

    component.onAddressValidationChoice(AddressValidationChoice.Cancel);

    expect(saveSpy).not.toHaveBeenCalled();
    expect(component.addressValidationPrompt()).toBeNull();
  });

  it('saves the suggested address when the user accepts an X (ExtraInfoFound) prompt', () => {
    const saveSpy = saveWithOutcome({
      kind: AddressValidationOutcomeKind.HardValidation,
      address: entered,
      reason: '',
      suggestedAddress: suggested,
    });

    expect(component.addressValidationPrompt()).toMatchObject({
      kind: AddressValidationOutcomeKind.HardValidation,
      suggestedAddress: expect.anything(),
    });

    component.onAddressValidationChoice(AddressValidationChoice.UseSuggested);

    expect(saveSpy).toHaveBeenCalledWith(
      expect.objectContaining({ streetNumber: '1', streetName: 'Yonge St' }),
      expect.objectContaining({ partyId: 'E123' }),
      [],
    );
  });

  it('saves the entered address when the user overrides an X prompt', () => {
    const saveSpy = saveWithOutcome({
      kind: AddressValidationOutcomeKind.HardValidation,
      address: entered,
      reason: '',
      suggestedAddress: suggested,
    });

    component.onAddressValidationChoice(AddressValidationChoice.Override);

    expect(saveSpy).toHaveBeenCalledWith(
      expect.objectContaining({ streetNumber: '10', streetName: 'Queen St W' }),
      expect.objectContaining({ partyId: 'E123' }),
      [],
    );
  });
});


////

npx jest business-address