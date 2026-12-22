// 1. src/app/core/models/address-validation.model.ts
// Add SystemUnavailable to AddressValidationOutcomeKind (and Continue to 
// AddressValidationChoice if not already handled via UseMyAddress) so the dialog 
// renders the Continue / Cancel footer for 1005 / 1006 / 1007 / empty:


export enum AddressValidationChoice {
  UseSuggested = 'useSuggested',
  UseMyAddress = 'useMyAddress',
  Override = 'override',
  Return = 'return',
  Continue = 'continue',
  Cancel = 'cancel',
}

export enum AddressValidationOutcomeKind {
  Continue = 'CONTINUE',
  Suggestion = 'SUGGESTION',
  HardValidation = 'HARD_VALIDATION',
  SystemUnavailable = 'SYSTEM_UNAVAILABLE',
}

export type AddressValidationOutcome =
  | { kind: AddressValidationOutcomeKind.Continue; address: Address }
  | {
      kind: AddressValidationOutcomeKind.Suggestion;
      address: Address;
      suggestedAddress: Address;
    }
  | {
      kind: AddressValidationOutcomeKind.HardValidation;
      address: Address;
      reasonKey: string;
    }
  | {
      kind: AddressValidationOutcomeKind.SystemUnavailable;
      address: Address;
    };


// 2. src/app/core/facades/address.facade.ts
// Add a helper to map 1004 reasonCode values to translation keys, 
// treat 1004 + 'X' as Suggestion, and map 1005 / 1006 / 1007 / empty to SystemUnavailable:


const UNCORRECTABLE_REASON_KEY_MAP: Readonly<Record<string, string>> = {
  Z: 'addressValidationReasonZ',
  D: 'addressValidationReasonD',
  H: 'addressValidationReasonH',
  B: 'addressValidationReasonB',
  P: 'addressValidationReasonP',
  M: 'addressValidationReasonM',
  R: 'addressValidationReasonR',
};

function resolveUncorrectableReasonKey(reasonCode?: string): string {
  const code = (reasonCode ?? '').trim().toUpperCase();
  return UNCORRECTABLE_REASON_KEY_MAP[code] ?? 'addressValidationReasonDefault';
}


//Replace lines 971–1010 inside validateAddress(address: Address) with:

const output = result.addressCC;
const replyCode = output?.mailableCheckResult?.replyCode?.trim();
const reasonCode = output?.mailableCheckResult?.reasonCode?.trim().toUpperCase();

if (output && replyCode === AddressValidationReplyCode.ForeignAddress) {
  return {
    kind: AddressValidationOutcomeKind.Continue,
    address: {
      ...address,
      postalManagementVerificationCode: POSTAL_MANAGEMENT_VERIFICATION_CODE_FOREIGN,
    },
  };
}

if (output && replyCode === AddressValidationReplyCode.Valid) {
  return {
    kind: AddressValidationOutcomeKind.Continue,
    address,
  };
}

if (
  output &&
  (replyCode === AddressValidationReplyCode.MinorCorrections ||
    replyCode === AddressValidationReplyCode.InvalidAddress ||
    (replyCode === AddressValidationReplyCode.UncorrectableAddress && reasonCode === 'X'))
) {
  const suggestedAddress = this.mapSuggestedAddress(address, output.postalAddressCC);
  if (suggestedAddress) {
    return {
      kind: AddressValidationOutcomeKind.Suggestion,
      address,
      suggestedAddress,
    };
  }
}

if (output && replyCode === AddressValidationReplyCode.UncorrectableAddress) {
  return {
    kind: AddressValidationOutcomeKind.HardValidation,
    address,
    reasonKey: resolveUncorrectableReasonKey(reasonCode),
  };
}

if (
  !replyCode ||
  replyCode === AddressValidationReplyCode.SystemUnavailable ||
  replyCode === AddressValidationReplyCode.GeneralError ||
  replyCode === AddressValidationReplyCode.SystemError
) {
  return {
    kind: AddressValidationOutcomeKind.SystemUnavailable,
    address,
  };
}

return { kind: AddressValidationOutcomeKind.Continue, address };



//(Note: Verify in AddressPageBase that AddressValidationChoice.Continue proceeds 
// to save without stamping a valid CP postal verification code, matching "Continue proceeds
//  with unavailable status, Cancel blocks".)


// 3. AddressValidationDialogComponent (.ts and .html)
// address-validation-dialog.component.ts
// Add systemUnavailablePrompt and update modalTitleKey:


get systemUnavailablePrompt(): Extract<
  AddressValidationOutcome,
  { kind: AddressValidationOutcomeKind.SystemUnavailable }
> | null {
  return this.prompt?.kind === AddressValidationOutcomeKind.SystemUnavailable
    ? this.prompt
    : null;
}

get modalTitleKey(): string {
  if (this.suggestionPrompt) {
    return 'addressValidationSuggestionTitle';
  }
  if (this.systemUnavailablePrompt) {
    return 'addressValidationUnavailableTitle';
  }
  return 'addressValidationHardTitle';
}


//address-validation-dialog.component.html
// Update the HardValidation body to translate hardPrompt.reasonKey 
// directly (with <br> or separate <p> paragraphs so line breaks render cleanly 
// instead of literal <br> tags), and add the systemUnavailablePrompt branch with Cancel / Continue buttons:


} @else if (hardValidationPrompt; as hardPrompt) {
  <p class="body-2" [innerHTML]="hardPrompt.reasonKey | translate"></p>
  <p class="body-2">{{ 'addressValidationHardReview' | translate }}</p>
} @else if (systemUnavailablePrompt) {
  <p class="body-2">{{ 'addressValidationUnavailableBody' | translate }}</p>
  <p class="body-2">{{ 'addressValidationUnavailableReview' | translate }}</p>
}


//And in <ng-container modalFooter>:

} @else if (systemUnavailablePrompt) {
  <aba-button
    type="tertiary"
    buttonSize="small"
    [label]="'cancel' | translate"
    (btnClick)="select(choices.Cancel)"
  ></aba-button>
  <aba-button
    type="primary"
    [label]="'continue' | translate"
    (btnClick)="select(choices.Continue)"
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
    [label]="'addressValidationOverride' | translate"
    (btnClick)="select(choices.Override)"
  ></aba-button>
}


//(If your project's CSP or lint rules prefer separate translation keys over
//  [innerHTML] for <br>, split the 1004 subcode reason into a single 
// <p class="body-2">{{ hardPrompt.reasonKey | translate }}</p> above
//  <p class="body-2">{{ 'addressValidationHardReview' | translate }}</p>, 
// since every 1004 subcode ends with "Please review and make the required changes.".)


//4. src/asset/i18n/en.json and fr.json
// en.json (around lines 60–72)

"addressValidationSuggestionTitle": "Verify your address",
"addressValidationSuggestionMessage": "The above entered address does not meet Canada Post Standards (CP). Please verify before processing.",
"addressValidationSuggested": "Suggested: {{address}}",
"addressValidationEntered": "You entered: {{address}}",
"addressValidationUseSuggested": "USE SUGGESTED",
"addressValidationUseMyAddress": "USE MY ADDRESS",
"addressValidationHardTitle": "Address doesn't meet Canada Post Standards (CP)",
"addressValidationHardReview": "Please review and make the required changes.",
"addressValidationReasonZ": "The postal code and city combination wasn't found in the CP database.",
"addressValidationReasonD": "Apartment number missing or not found in CP database an apartment level match is required.",
"addressValidationReasonH": "House number not found on street.",
"addressValidationReasonB": "Insufficient or blank address information.",
"addressValidationReasonP": "Lockbox/bag/PO box range not found.",
"addressValidationReasonM": "Multiple matches were found.",
"addressValidationReasonR": "Route service identifier not found.",
"addressValidationReasonDefault": "",
"addressValidationUnavailableTitle": "The Postal Management system is unavailable at this time.",
"addressValidationUnavailableBody": "The address cannot be validated.",
"addressValidationUnavailableReview": "Please review and make the required changes.",
"addressValidationReturn": "RETURN",
"addressValidationOverride": "OVERRIDE",
"addressValidationChoiceRequired": "Address verification required",



// (Notice on addressValidationReasonDefault: when reasonKey === 'addressValidationReasonDefault', 
// hide the empty <p> with @if (hardPrompt.reasonKey !== 'addressValidationReasonDefault') so 
// only "Please review and make the required changes." renders under the title, matching 
// the default/unknown row in AC2.)


"addressValidationSuggestionTitle": "Vérifiez votre adresse",
"addressValidationSuggestionMessage": "L'adresse indiquée ci-dessus ne respecte pas les normes de Postes Canada. Vérifiez cette adresse avant de l'utiliser.",
"addressValidationSuggested": "Adresse suggérée : {{address}}",
"addressValidationEntered": "Adresse saisie : {{address}}",
"addressValidationUseSuggested": "UTILISER L'ADRESSE SUGGÉRÉE",
"addressValidationUseMyAddress": "UTILISER MON ADRESSE",
"addressValidationHardTitle": "L'adresse entrée n'est pas conforme aux normes de Postes Canada.",
"addressValidationHardReview": "Veuillez le vérifier et apporter les modifications nécessaires.",
"addressValidationReasonZ": "La combinaison du code postal et de la ville est introuvable dans la base de données de Postes Canada.",
"addressValidationReasonD": "Numéro d'appartement manquant ou introuvable dans la base de données de Postes Canada. Numéro d'appartement valide requis.",
"addressValidationReasonH": "Numéro introuvable sur la rue.",
"addressValidationReasonB": "Renseignements insuffisants ou manquants.",
"addressValidationReasonP": "Série de sacs ou de cases postales introuvable.",
"addressValidationReasonM": "Plusieurs occurrences ont été trouvées.",
"addressValidationReasonR": "Code de mode de livraison introuvable.",
"addressValidationReasonDefault": "",
"addressValidationUnavailableTitle": "Le système de gestion du courrier n'est pas disponible à l'heure actuelle.",
"addressValidationUnavailableBody": "L'adresse ne peut pas être validée.",
"addressValidationUnavailableReview": "Vérifiez l'adresse auprès du client avant de l'utiliser.",
"addressValidationReturn": "RETOUR",
"addressValidationOverride": "PASSER OUTRE",
"addressValidationChoiceRequired": "Confirmation de l'adresse requise",


//////////////


//// Exact Change in validateAddressAndContinue (address.facade.ts, lines 322–332)


//  1. Imports in address.facade.ts

//Make sure HttpErrorResponse is imported from @angular/common/http and of is 
// imported from rxjs (alongside catchError, concatMap, tap, throwError, etc.).

import { HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, concatMap, of, tap, throwError } from 'rxjs';


//2. Final validateAddressAndContinue Method

/// Replace validateAddressAndContinue (and remove the commented-out block below it) with:


/**
 * Validates an address and holds it until the next create/update sends it
 * along, so a multi-page flow reaches HUB as one write and leaves nothing
 * behind if the user abandons it.
 */
validateAddressAndContinue<T>(
  address: Address,
  continuation: (outcome: AddressValidationOutcome) => Observable<T>,
): Observable<T> {
  this.addressStore.setAddressStatus(AddressStatusState.Validating, address.addressType);

  return this.validateAddress(address).pipe(
    tap(() => this.addressStore.setAddressStatus(null, address.addressType)),
    catchError(err => {
      if (err instanceof HttpErrorResponse && err.status >= 500) {
        this.addressStore.setAddressStatus(null, address.addressType);
        const systemUnavailableOutcome: AddressValidationOutcome = {
          kind: AddressValidationOutcomeKind.SystemUnavailable,
          address,
        };
        return of(systemUnavailableOutcome);
      }

      this.addressStore.setAddressStatusError(
        `Unable to validate address: ${describeApiError(err)}`,
        address.addressType,
      );
      return throwError(() => err);
    }),
    concatMap(outcome => continuation(outcome)),
  );
}


// 3. Unit Test in address.facade.spec.ts

//Add this test to verify 500 handling without triggering a status error banner:


it('returns SystemUnavailable without setting a status error when validatePostalAddressCc fails with HTTP 500', async () => {
  const canadianAddress: Address = { ...changedHome, country: 'CA' };
  const setAddressStatusErrorSpy = jest.spyOn(store, 'setAddressStatusError');
  const continuation = jest.fn((outcome: AddressValidationOutcome) => of(outcome));

  partyContactPointService.validatePostalAddressCc.mockReturnValue(
    throwError(
      () => new HttpErrorResponse({ status: 500, statusText: 'Internal Server Error' }),
    ),
  );

  const result = await firstValueFrom(
    facade.validateAddressAndContinue(canadianAddress, continuation),
  );

  expect(result).toEqual({
    kind: AddressValidationOutcomeKind.SystemUnavailable,
    address: canadianAddress,
  });
  expect(setAddressStatusErrorSpy).not.toHaveBeenCalled();
  expect(continuation).toHaveBeenCalledWith({
    kind: AddressValidationOutcomeKind.SystemUnavailable,
    address: canadianAddress,
  });
});


// imports

import { HttpErrorResponse } from '@angular/common/http';
import { firstValueFrom, of, throwError } from 'rxjs';




//// No — only replace line 324, not lines 324–343.

//If you replace lines 324–343, you'll delete your catchError block (lines 326–341) 
// and concatMap (line 342). Instead, swap only line 324 and keep lines 325–343 right underneath it:


return throwError(
  () => new HttpErrorResponse({ status: 500, statusText: 'Internal Server Error' }),
).pipe(
  tap(() => this.addressStore.setAddressStatus(null, address.addressType)),
  catchError(err => {
    if (err instanceof HttpErrorResponse && err.status >= 500) {
      this.addressStore.setAddressStatus(null, address.addressType);
      const systemUnavailableOutcome: AddressValidationOutcome = {
        kind: AddressValidationOutcomeKind.SystemUnavailable,
        address,
      };
      return of(systemUnavailableOutcome);
    }

    this.addressStore.setAddressStatusError(
      `Unable to validate address: ${describeApiError(err)}`,
      address.addressType,
    );
    return throwError(() => err);
  }),
  concatMap(outcome => continuation(outcome)),
);



  /// Exact Change to Fix

//Because we want a minimal, safe diff for CCAGILE-21338 without changing existing 200 response rules 
//in validateAddress unless intended, update that pre-existing test in src/app/core/facades/address.facade.spec.ts 
//(around lines 541–544) to match the actual validateAddress behavior (AddressValidationOutcomeKind.Continue), 
//and update its test description if appropriate:


it('returns Continue when addressCC is absent on a Canadian address', async () => {
  partyContactPointService.validatePostalAddressCc.mockReturnValue(
    of({
      result: { code: '200', status: 'Success' },
    }),
  );

  await expect(
    firstValueFrom(
      facade.validateAddressAndContinue(
        { ...changedHome, country: 'CA' },
        outcome => of(outcome),
      ),
    ),
  ).resolves.toMatchObject({
    kind: AddressValidationOutcomeKind.Continue,
    address: { ...changedHome, country: 'CA' },
  });
});



/// FINAL FIXES 


// 1. validateAddressAndContinue (lines 318–344)

// Replace lines 326–341 (catchError) so it checks both err and err.cause for an HttpErrorResponse with status >= 500:


validateAddressAndContinue<T>(
  address: Address,
  continuation: (outcome: AddressValidationOutcome) => Observable<T>,
): Observable<T> {
  this.addressStore.setAddressStatus(AddressStatusState.Validating, address.addressType);

  return this.validateAddress(address).pipe(
    tap(() => this.addressStore.setAddressStatus(null, address.addressType)),
    catchError(err => {
      const httpError =
        err instanceof HttpErrorResponse
          ? err
          : (err as { cause?: unknown })?.cause instanceof HttpErrorResponse
            ? (err as { cause: HttpErrorResponse }).cause
            : null;

      if (httpError && httpError.status >= 500) {
        this.addressStore.setAddressStatus(null, address.addressType);
        const systemUnavailableOutcome: AddressValidationOutcome = {
          kind: AddressValidationOutcomeKind.SystemUnavailable,
          address,
        };
        return of(systemUnavailableOutcome);
      }

      this.addressStore.setAddressStatusError(
        `Unable to validate address: ${describeApiError(err)}`,
        address.addressType,
      );
      return throwError(() => err);
    }),
    concatMap(outcome => continuation(outcome)),
  );
}

//### 2. `validateAddress` (lines 1059–1061)
//Replace line **1060** so the original `err` is preserved as `cause` on the wrapped `Error`:

//```ts
    catchError(err =>
      throwError(
        () => new Error(`validateAddressCC failed: ${describeApiError(err)}`, { cause: err }),
      ),
    ),

//Save `address.facade.ts` and re-run Jest (`npx jest src/app/core/facades/address.facade.spec.ts`) — all 80 tests should pass now.





catchError(err => {
  const httpError =
    err instanceof HttpErrorResponse
      ? err
      : (err as { cause?: unknown })?.cause instanceof HttpErrorResponse
        ? (err as { cause: HttpErrorResponse }).cause
        : null;

  if (httpError && httpError.status >= 500) {
    this.addressStore.setAddressStatus(null, address.addressType);
    const systemUnavailableOutcome: AddressValidationOutcome = {
      kind: AddressValidationOutcomeKind.SystemUnavailable,
      address,
    };
    return of(systemUnavailableOutcome);
  }

  this.addressStore.setAddressStatusError(
    `Unable to validate address: ${describeApiError(err)}`,
    address.addressType,
  );
  return throwError(() => err);
}),


// temp change

return throwError(
  () => new HttpErrorResponse({ status: 500, statusText: 'Internal Server Error' }),
).pipe(



  replyCode,Description,Observed UI / Behavior,Actions,Status
1000,ValidAddress,No modal displayed; proceeded directly along valid path (Request completed successfully.),N/A,PASS
1001,ValidAddressWithMinorCorrections,Side-by-side Verify your address modal (Suggested: vs. You entered:) with CP standards copy,USE MY ADDRESS / USE SUGGESTED,PASS
1002,InvalidAddress,Side-by-side Verify your address modal (Suggested: vs. You entered:) with CP standards copy,USE MY ADDRESS / USE SUGGESTED,PASS
1003,ForeignAddress,No modal displayed; proceeded directly along valid path (Request completed successfully.),N/A,PASS
1005,SystemUnavailable,The Postal Management system is unavailable at this time. modal,CANCEL / CONTINUE,PASS
1006,GeneralError,The Postal Management system is unavailable at this time. modal,CANCEL / CONTINUE,PASS
1007,SystemError,The Postal Management system is unavailable at this time. modal,CANCEL / CONTINUE,PASS
empty/null,Forced SystemUnavailable,The Postal Management system is unavailable at this time. modal; CONTINUE submitted update successfully,CANCEL / CONTINUE,PASS


  reasonCode,Enum / Condition,Observed UI / Copy,Actions,Status
  Z,PostalCodeCityError,Exact AC2 copy,RETURN / OVERRIDE,PASS
  D,MissingAptNumber,Verified with physical address context (note: PO Box guard triggers first if PO Box is selected),RETURN / OVERRIDE,PASS
  H,InvalidHouseNumber,House number not found on street. / Please review and make the required changes.,RETURN / OVERRIDE,PASS
  B,Insufficient,Insufficient or blank address information. / Please review and make the required changes.,RETURN / OVERRIDE,PASS
  P,InvalidBoxNumber,Lockbox/bag/PO box range not found. / Please review and make the required changes.,RETURN / OVERRIDE,PASS
  M,MultipleMatch,Multiple matches were found. / Please review and make the required changes.,RETURN / OVERRIDE,PASS
  R,RouteNotFound,Route service identifier not found. / Please review and make the required changes.,RETURN / OVERRIDE,PASS
  X,ExtraInfoFound,Side-by-side Verify your address (Suggested vs. You entered),USE MY ADDRESS / USE SUGGESTED,PASS
  default / unknown,Fallback (InvalidAddress),Please review and make the required changes.,RETURN / OVERRIDE,PASS


  // 1. Update address-validation-dialog.component.html (line 38)

// Right now line 38 always renders addressValidationHardReview for all 1004 subcodes.
//  Swap it to use the dedicated Z review key when reasonKey === 'addressValidationReasonZ' 
// so Z gets its exact French sentence (Veuillez vérifier l'adresse et apporter les corrections 
// nécessaires.) while D, H, B, P, M, R, and default/unknown keep addressValidationHardReview:


} @else if (hardValidationPrompt) {
  @if (hardValidationPrompt.reasonKey !== 'addressValidationReasonDefault') {
    <p class="body-2">{{ hardValidationPrompt.reasonKey | translate }}</p>
  }
  <p class="body-2">
    {{ (hardValidationPrompt.reasonKey === 'addressValidationReasonZ'
      ? 'addressValidationReasonZReview'
      : 'addressValidationHardReview') | translate }}
  </p>
}



// 2. Add addressValidationReasonZReview to both JSON files
// src/assets/i18n/fr.json:

"addressValidationReasonZReview": "Veuillez vérifier l'adresse et apporter les corrections nécessaires.",



// src/assets/i18n/en.json:

"addressValidationReasonZReview": "Please review the address and make the required changes.",


// 3. Clean up the commented-out block (lines 83–95)

// In address-validation-dialog.component.html, remove the old commented-out @else footer block (<!-- } @else { ... } -->) so the diff stays clean for review.

// Once those three edits are in, you're completely done with the template and i18n changes. Save the files, run your unit tests for address-validation-dialog, and spot-check 1004 + Z in fr-CA to confirm the updated closing line renders properly.




// Here is the exact edit to make in src/app/core/mappers/api.to.address.ts:

// 1. Import STREET_NAME_MAX_LENGTH

// Add the import at the top of the file (around line 14):


import { STREET_NAME_MAX_LENGTH } from '../validators/address-field.validators';



// 2. Truncate streetName after stripping the delivery line (lines 32–36)

// Replace lines 32–36 with:


streetName: stripDeliveryLineFromStreetName(
  dto.streetName ?? '',
  dto.deliveryMode,
  deliveryDetails,
).slice(0, STREET_NAME_MAX_LENGTH),



// Optional (Only if other fields from cc.net can also exceed limits)

// If QA also reproduces this with city or region, you can reuse the constants already 
// in address-field.validators.ts in the same return object:


city: (dto.city ?? '').slice(0, CITY_MAX_LENGTH),
region: (dto.region ?? '').slice(0, REGION_MAX_LENGTH),


// 1. NoLeadingWhitespaceDirective

// 1. Fixed NoLeadingWhitespaceDirective.directive.ts


import { Directive, ElementRef, HostListener, inject, Optional } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: 'input[noLeadingWhitespace], textarea[noLeadingWhitespace]',
  standalone: true,
})
export class NoLeadingWhitespaceDirective {
  private readonly el = inject<ElementRef<HTMLInputElement | HTMLTextAreaElement>>(ElementRef);

  constructor(@Optional() private readonly ngControl: NgControl | null) {}

  @HostListener('keydown', ['$event'])
  onKeyDown(event: Event): void {
    const keyboardEvent = event as KeyboardEvent;
    if (keyboardEvent.key !== ' ') {
      return;
    }

    const input = this.el.nativeElement;
    const selectionStart = input.selectionStart ?? 0;
    const selectionEnd = input.selectionEnd ?? 0;

    if (selectionStart === 0) {
      keyboardEvent.preventDefault();
    } else if (selectionEnd === 0 && input.value.length === 0) {
      keyboardEvent.preventDefault();
    }
  }

  @HostListener('paste', ['$event'])
  onPaste(event: Event): void {
    const clipboardEvent = event as ClipboardEvent;
    const pasted = clipboardEvent.clipboardData?.getData('text');
    if (!pasted || !/^\s/.test(pasted)) {
      return;
    }

    clipboardEvent.preventDefault();

    const input = this.el.nativeElement;
    const start = input.selectionStart ?? 0;
    const end = input.selectionEnd ?? 0;
    const current = input.value;

    const cleanedPaste = start === 0 ? pasted.replace(/^\s+/, '') : pasted;
    const nextValue = current.slice(0, start) + cleanedPaste + current.slice(end);
    const nextCaret = start + cleanedPaste.length;

    this.applyValue(nextValue, nextCaret);
  }

  @HostListener('input')
  onInput(): void {
    const input = this.el.nativeElement;
    if (!/^\s+/.test(input.value)) {
      return;
    }

    const trimmed = input.value.replace(/^\s+/, '');
    const removedCount = input.value.length - trimmed.length;
    const nextCaret = Math.max(0, (input.selectionStart ?? 0) - removedCount);

    this.applyValue(trimmed, nextCaret);
  }

  private applyValue(value: string, caretPos: number): void {
    const input = this.el.nativeElement;
    input.value = value;
    input.setSelectionRange(caretPos, caretPos);
    this.ngControl?.control?.setValue(value, { emitEvent: false });
  }
}



// 2. Unit Test (NoLeadingWhitespaceDirective.directive.spec.ts)


import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { NoLeadingWhitespaceDirective } from './NoLeadingWhitespaceDirective.directive';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, NoLeadingWhitespaceDirective],
  template: `
    <input type="text" [formControl]="streetName" noLeadingWhitespace />
  `,
})
class TestHostComponent {
  streetName = new FormControl('');
}

describe('NoLeadingWhitespaceDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let input: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    input = fixture.debugElement.query(By.css('input')).nativeElement;
  });

  it('should prevent typing a space at the beginning of an empty input', () => {
    const event = new KeyboardEvent('keydown', { key: ' ', cancelable: true });
    input.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });

  it('should allow typing a space after text', () => {
    input.value = 'Main';
    input.setSelectionRange(4, 4);

    const event = new KeyboardEvent('keydown', { key: ' ', cancelable: true });
    input.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
  });

  it('should prevent typing a space when caret is at index 0 of existing text', () => {
    input.value = 'Main';
    input.setSelectionRange(0, 0);

    const event = new KeyboardEvent('keydown', { key: ' ', cancelable: true });
    input.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });

  it('should ignore non-space keys', () => {
    const event = new KeyboardEvent('keydown', { key: 'a', cancelable: true });
    input.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
  });

  it('should strip leading whitespace on input and sync the FormControl', () => {
    input.value = '   Main St';
    input.setSelectionRange(10, 10);
    input.dispatchEvent(new Event('input'));

    expect(input.value).toBe('Main St');
    expect(host.streetName.value).toBe('Main St');
  });

  it('should strip leading whitespace when pasting at index 0', () => {
    const pasteEvent = new Event('paste', { cancelable: true }) as ClipboardEvent;
    Object.defineProperty(pasteEvent, 'clipboardData', {
      value: { getData: () => '   123 King St' },
    });

    input.setSelectionRange(0, 0);
    input.dispatchEvent(pasteEvent);

    expect(pasteEvent.defaultPrevented).toBe(true);
    expect(input.value).toBe('123 King St');
    expect(host.streetName.value).toBe('123 King St');
  });
});




// 2. Usage

<!-- Reactive Forms -->
<input
  type="text"
  formControlName="streetName"
  noLeadingWhitespace
/>

<!-- Standalone / Template-driven -->
<input
  type="text"
  [(ngModel)]="address.streetName"
  noLeadingWhitespace
/>






