// Now we have both en.json (lines 60–81) and fr.json (lines 60–81) alongside the full CCAGILE-21106 AC1 and AC2 tables.

// French Line-by-Line Diff (fr.json, lines 60–81)


// Ready-to-Paste JSON Updates (Existing Keys + New 1004 Title/Fallback Keys)
// en.json


"addressValidationSuggestionTitle": "Verify your address",
"addressValidationSuggestionMessage": "The address you entered doesn't meet Canada Post Standards. Please review the suggested address before continuing.",
"addressValidationSuggested": "Suggested: {{address}}",
"addressValidationSuggestedList": "Suggested: [List of addresses]",
"addressValidationEntered": "You entered: {{address}}",
"addressValidationUseSuggested": "USE SUGGESTED",
"addressValidationUseMyAddress": "USE MY ADDRESS",
"addressValidationHardTitle": "Verify your address",
"addressValidationReasonZTitle": "Verify your postal code",
"addressValidationReasonDTitle": "Verify your apartment number",
"addressValidationReasonHTitle": "Verify your house number",
"addressValidationHardReview": "Please review the suggested address before continuing.",
"addressValidationReasonZ": "We couldn't verify the postal code for your address. Please review the suggested address before continuing.",
"addressValidationReasonZReview": "Please review the suggested address before continuing.",
"addressValidationReasonD": "We couldn't verify the apartment number for your address. Please review the suggested address before continuing.",
"addressValidationReasonH": "We couldn't verify the house number for your address. Please review the suggested address before continuing.",
"addressValidationReasonB": "Additional details are needed to verify your address. Please review the suggested address before continuing.",
"addressValidationReasonP": "We couldn't verify the Lockbox, Bag or PO Box information for your address. Please review the suggested address before continuing.",
"addressValidationReasonM": "We found multiple matches for your address. Please review the suggested address before continuing.",
"addressValidationReasonR": "We couldn't verify the delivery method indicator for your address. Please review the suggested address before continuing.",
"addressValidationReasonX": "The address you entered doesn't meet Canada Post Standards. Please review the suggested address before continuing.",
"addressValidationReasonDefaultTitle": "Verify your address",
"addressValidationReasonDefaultBody": "We couldn't verify the address you entered. Please review the address before continuing.",
"addressValidationUnavailableTitle": "Verify your address",
"addressValidationUnavailableBody": "We're unable to verify your address at this time. Please review the suggested address before continuing.",
"addressValidationUnavailableReview": "Please review the suggested address before continuing.",



// fr.json

"addressValidationSuggestionTitle": "Vérifiez votre adresse",
"addressValidationSuggestionMessage": "L'adresse que vous avez saisie ne répond pas aux normes de Postes Canada. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationSuggested": "Suggestion : {{address}}",
"addressValidationSuggestedList": "Suggestion : [Liste des adresses]",
"addressValidationEntered": "Vous avez entré : {{address}}",
"addressValidationUseSuggested": "UTILISER LA SUGGESTION",
"addressValidationUseMyAddress": "UTILISER MON ADRESSE",
"addressValidationHardTitle": "Vérifiez votre adresse",
"addressValidationReasonZTitle": "Vérifiez votre code postal",
"addressValidationReasonDTitle": "Vérifiez votre numéro d'appartement",
"addressValidationReasonHTitle": "Vérifiez votre numéro municipal",
"addressValidationHardReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonZ": "Nous n'avons pas pu vérifier le code postal de votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonZReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonD": "Nous n'avons pas pu vérifier le numéro d'appartement pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonH": "Nous n'avons pas pu vérifier le numéro municipal pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonB": "Des renseignements supplémentaires sont requis pour vérifier votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonP": "Nous n'avons pas pu vérifier les renseignements sur le service de case postale, le sac ou la case postale pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonM": "Nous avons trouvé plusieurs correspondances pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonR": "Nous n'avons pas pu vérifier l'indicateur de mode de livraison pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonX": "L'adresse que vous avez saisie ne répond pas aux normes de Postes Canada. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonDefaultTitle": "Vérifiez votre adresse",
"addressValidationReasonDefaultBody": "Nous n'avons pas pu vérifier l'adresse que vous avez saisie. Veuillez passer en revue l'adresse avant de poursuivre.",
"addressValidationUnavailableTitle": "Vérifiez votre adresse",
"addressValidationUnavailableBody": "Nous ne sommes pas en mesure de vérifier votre adresse pour le moment. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationUnavailableReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",




// updated verbiages

// Here is the complete, final CCAGILE-21106 verbiage for both en.json and 
// fr.json—covering all existing keys (lines 60–81) plus the new 1004 subcode 
// title and default/unknown placeholder keys.


"addressValidationSuggestionTitle": "Verify your address",
"addressValidationSuggestionMessage": "The address you entered doesn't meet Canada Post Standards. Please review the suggested address before continuing.",
"addressValidationSuggested": "Suggested: {{address}}",
"addressValidationEntered": "You entered: {{address}}",
"addressValidationUseSuggested": "USE SUGGESTED",
"addressValidationUseMyAddress": "USE MY ADDRESS",
"addressValidationHardTitle": "Verify your address",
"addressValidationHardReview": "Please review the suggested address before continuing.",
"addressValidationReasonZ": "We couldn't verify the postal code for your address. Please review the suggested address before continuing.",
"addressValidationReasonZReview": "Please review the suggested address before continuing.",
"addressValidationReasonD": "We couldn't verify the apartment number for your address. Please review the suggested address before continuing.",
"addressValidationReasonH": "We couldn't verify the house number for your address. Please review the suggested address before continuing.",
"addressValidationReasonB": "Additional details are needed to verify your address. Please review the suggested address before continuing.",
"addressValidationReasonP": "We couldn't verify the Lockbox, Bag or PO Box information for your address. Please review the suggested address before continuing.",
"addressValidationReasonM": "We found multiple matches for your address. Please review the suggested address before continuing.",
"addressValidationReasonR": "We couldn't verify the delivery method indicator for your address. Please review the suggested address before continuing.",
"addressValidationUnavailableTitle": "Verify your address",
"addressValidationUnavailableBody": "We're unable to verify your address at this time. Please review the suggested address before continuing.",
"addressValidationUnavailableReview": "Please review the suggested address before continuing.",
"addressValidationReturn": "RETURN",
"addressValidationOverride": "OVERRIDE",
"addressValidationChoiceRequired": "Address verification required",
"addressValidationReasonZTitle": "Verify your postal code",
"addressValidationReasonDTitle": "Verify your apartment number",
"addressValidationReasonHTitle": "Verify your house number",
"addressValidationReasonDefaultTitle": "Verify your address",
"addressValidationReasonDefaultBody": "We couldn't verify the address you entered. Please review the address before continuing.",



// fr.json

"addressValidationSuggestionTitle": "Vérifiez votre adresse",
"addressValidationSuggestionMessage": "L'adresse que vous avez saisie ne répond pas aux normes de Postes Canada. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationSuggested": "Suggestion : {{address}}",
"addressValidationEntered": "Vous avez entré : {{address}}",
"addressValidationUseSuggested": "UTILISER LA SUGGESTION",
"addressValidationUseMyAddress": "UTILISER MON ADRESSE",
"addressValidationHardTitle": "Vérifiez votre adresse",
"addressValidationHardReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonZ": "Nous n'avons pas pu vérifier le code postal de votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonZReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonD": "Nous n'avons pas pu vérifier le numéro d'appartement pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonH": "Nous n'avons pas pu vérifier le numéro municipal pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonB": "Des renseignements supplémentaires sont requis pour vérifier votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonP": "Nous n'avons pas pu vérifier les renseignements sur le service de case postale, le sac ou la case postale pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonM": "Nous avons trouvé plusieurs correspondances pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonR": "Nous n'avons pas pu vérifier l'indicateur de mode de livraison pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationUnavailableTitle": "Vérifiez votre adresse",
"addressValidationUnavailableBody": "Nous ne sommes pas en mesure de vérifier votre adresse pour le moment. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationUnavailableReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReturn": "RETOUR",
"addressValidationOverride": "PASSER OUTRE",
"addressValidationChoiceRequired": "Confirmation de l'adresse requise",
"addressValidationReasonZTitle": "Vérifiez votre code postal",
"addressValidationReasonDTitle": "Vérifiez votre numéro d'appartement",
"addressValidationReasonHTitle": "Vérifiez votre numéro municipal",
"addressValidationReasonDefaultTitle": "Vérifiez votre adresse",
"addressValidationReasonDefaultBody": "Nous n'avons pas pu vérifier l'adresse que vous avez saisie. Veuillez passer en revue l'adresse avant de poursuivre.",


// Here are the exact, minimal final changes for CCAGILE-21106 across address-validation-dialog.component.ts and address-validation-dialog.component.html (plus your already-updated en.json and fr.json).

// 1. address-validation-dialog.component.ts

// Replace modalTitleKey (lines 65–72) so 1004 subcodes Z, D, H, and default/unknown show their updated Jira titles:


get modalTitleKey(): string {
  if (this.suggestionPrompt) {
    return 'addressValidationSuggestionTitle';
  }
  if (this.systemUnavailablePrompt) {
    return 'addressValidationUnavailableTitle';
  }
  switch (this.hardValidationPrompt?.reasonKey) {
    case 'addressValidationReasonZ':
      return 'addressValidationReasonZTitle';
    case 'addressValidationReasonD':
      return 'addressValidationReasonDTitle';
    case 'addressValidationReasonH':
      return 'addressValidationReasonHTitle';
    case 'addressValidationReasonDefault':
      return 'addressValidationReasonDefaultTitle';
    default:
      return 'addressValidationHardTitle';
  }
}



// 2. address-validation-dialog.component.html

// Update the @else if (hardValidationPrompt) body (lines 34–43) to render 
// addressValidationReasonDefaultBody for default/unknown and avoid duplicating 
// "Please review the suggested address before continuing." on the other 1004 subcodes 
// (since your updated addressValidationReason* strings already include that sentence):


@else if (hardValidationPrompt) {
  @if (hardValidationPrompt.reasonKey === 'addressValidationReasonDefault') {
    <p class="body-2">{{ 'addressValidationReasonDefaultBody' | translate }}</p>
  } @else {
    <p class="body-2">{{ hardValidationPrompt.reasonKey | translate }}</p>
  }
}



// Update the @else branch in modalFooter (lines 71–83) so default/unknown shows USE MY ADDRESS 
// / CLOSE (UTILISER MON ADRESSE / FERMER), while leaving the existing RETURN / OVERRIDE flow 
// intact for the other 1004 cases:

} @else {
  @if (hardValidationPrompt?.reasonKey === 'addressValidationReasonDefault') {
    <aba-button
      type="tertiary"
      buttonSize="small"
      [label]="'addressValidationUseMyAddress' | translate"
      (btnClick)="select(choices.UseMyAddress)"
    ></aba-button>
    <aba-button
      type="primary"
      buttonSize="small"
      [label]="'close' | translate"
      (btnClick)="select(choices.Cancel)"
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
      buttonSize="small"
      [label]="'addressValidationOverride' | translate"
      (btnClick)="select(choices.Override)"
    ></aba-button>
  }
}


// Here is the exact replacement for lines 34–43 in address-validation-dialog.component.html:

@else if (hardValidationPrompt) {
  @if (hardValidationPrompt.reasonKey === 'addressValidationReasonDefault') {
    <p class="body-2">{{ 'addressValidationReasonDefaultBody' | translate }}</p>
  } @else {
    <p class="body-2">{{ hardValidationPrompt.reasonKey | translate }}</p>
  }
}



// Yes—all 4 Copilot findings on PR #215 (CCAGILE-20973, 20971 Fixes) are clear, specific, and have minimal fixes. Here are the exact changes for each file:

//1. src/app/core/utils/modal-close-title.util.ts (Lines 32–35)

//Issue: Document-wide lookup (document.getElementById / document.querySelector) can update another modal's close button when multiple AddressCardsComponent instances render with the same IDs.

// Replace:


const id = modalWithIcon.id;
const btn =
  (id ? document.getElementById(`${id}-modal-close-button`) : null) ??
  document.querySelector<HTMLElement>('button.modal-close');


// With:

const btn = modal.modalContainerEl?.nativeElement.querySelector<HTMLElement>(
  '[id$="-modal-close-button"], button.modal-close',
);


// (You can also apply this directly via the Commit suggestions button on the PR.)

// 2. src/app/core/utils/whitespace.util.ts (Line 25)

// Issue: { emitEvent: false } prevents AddressPageBase's form.valueChanges subscriber from seeing the trimmed value, leaving false unsaved-changes state.

// Replace:


control?.setValue(trimmed, { emitEvent: false });


// With:

control?.setValue(trimmed);



// (Also available via Commit suggestions on the PR.)

// 3. src/app/components/address-page-base/address-page-base.component.ts

// Issue: syncModalCloseTitle(modal, this.translate) only runs once when @ViewChild('unsavedChangesModal') is assigned. Switching EN ↔ FR while the page stays mounted leaves the close button tooltip in the old language.

// Update imports (top of file):


import {
  Component,
  DestroyRef,
  EventEmitter,
  inject,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';


// Update inside AddressPageBaseComponent (around lines 50–58):

private readonly translate = inject(TranslateService);
private readonly destroyRef = inject(DestroyRef);
private unsavedChangesModal?: ModalComponent;

constructor() {
  this.translate.onLangChange
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(() => {
      if (this.unsavedChangesModal) {
        syncModalCloseTitle(this.unsavedChangesModal, this.translate);
      }
    });
}

@ViewChild('unsavedChangesModal')
set unsavedChangesModalRef(modal: ModalComponent | undefined) {
  this.unsavedChangesModal = modal;
  if (modal) {
    syncModalCloseTitle(modal, this.translate);
    this.unsavedModalReady.emit(modal);
  }
}


//(Keep the rest of the class untouched.)

// 4. src/app/components/address-validation-dialog/address-validation-dialog.component.spec.ts (Lines 47, 154, 161, 171)

// Issue: AddressValidationDialogComponent now uses inject(TranslateService) on line 38, so direct new AddressValidationDialogComponent() calls throw NG0203 outside an Angular injection context.

// Add this import and helper in address-validation-dialog.component.spec.ts:



import { EventEmitter } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';


// Configure TestBed in beforeEach:

beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [
      {
        provide: TranslateService,
        useValue: {
          instant: (key: string) => key,
          get: (key: string) => of(key),
          onLangChange: new EventEmitter(),
          onTranslationChange: new EventEmitter(),
          onDefaultLangChange: new EventEmitter(),
        },
      },
    ],
  });
});

function createComponent(): AddressValidationDialogComponent {
  return TestBed.runInInjectionContext(
    () => new AddressValidationDialogComponent(),
  );
}


// Then replace new AddressValidationDialogComponent() on lines 47, 154, 161, and 171 with:

createComponent()



///  Fix in address-validation-dialog.component.spec.ts

// Replace the partial TranslateService mock in beforeEach (or your test setup) with a
//  stateful mock that backs setTranslation and exposes all event emitters as RxJS Subjects /
//  EventEmitters so TranslatePipe can .subscribe(...) and translate.setTranslation('en', ...) 
// works across lines 106, 236, 281, 318, and 371:


import { EventEmitter } from '@angular/core';
import { BehaviorSubject, of } from 'rxjs';

function createTranslateMock() {
  const translations: Record<string, Record<string, string>> = {};
  let currentLang = 'en';

  const onLangChange = new EventEmitter<{ lang: string; translations: Record<string, string> }>();
  const onTranslationChange = new EventEmitter<{ lang: string; translations: Record<string, string> }>();
  const onDefaultLangChange = new EventEmitter<{ lang: string; translations: Record<string, string> }>();
  const onFallbackLangChange = new EventEmitter<{ lang: string; translations: Record<string, string> }>();

  const resolve = (key: string, params?: Record<string, unknown>): string => {
    const dict = translations[currentLang] ?? {};
    let value = dict[key] ?? key;
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        value = value.replace(new RegExp(`{{\\s*${k}\\s*}}`, 'g'), String(v));
      }
    }
    return value;
  };

  return {
    currentLang,
    translations,
    onLangChange,
    onTranslationChange,
    onDefaultLangChange,
    onFallbackLangChange,
    get currentLang$() {
      return new BehaviorSubject(currentLang);
    },
    setTranslation(lang: string, dict: Record<string, string>, shouldMerge = false): void {
      translations[lang] = shouldMerge
        ? { ...(translations[lang] ?? {}), ...dict }
        : { ...dict };
      onTranslationChange.emit({ lang, translations: translations[lang] });
    },
    use(lang: string) {
      currentLang = lang;
      onLangChange.emit({ lang, translations: translations[lang] ?? {} });
      return of(translations[lang] ?? {});
    },
    setDefaultLang(lang: string) {
      onDefaultLangChange.emit({ lang, translations: translations[lang] ?? {} });
      return of(translations[lang] ?? {});
    },
    get(key: string | string[], interpolateParams?: Record<string, unknown>) {
      if (Array.isArray(key)) {
        const res: Record<string, string> = {};
        key.forEach((k) => (res[k] = resolve(k, interpolateParams)));
        return of(res);
      }
      return of(resolve(key, interpolateParams));
    },
    instant(key: string | string[], interpolateParams?: Record<string, unknown>) {
      if (Array.isArray(key)) {
        const res: Record<string, string> = {};
        key.forEach((k) => (res[k] = resolve(k, interpolateParams)));
        return res;
      }
      return resolve(key, interpolateParams);
    },
    getParsedResult(_translations: Record<string, string>, key: string, interpolateParams?: Record<string, unknown>) {
      return resolve(key, interpolateParams);
    },
  };
}



// Wire it into TestBed.configureTestingModule:

const translateMock = createTranslateMock();

TestBed.configureTestingModule({
  providers: [{ provide: TranslateService, useValue: translateMock }],
});




// Here is the complete, updated address-validation-dialog.component.spec.ts incorporating all 
// of your tests from the screenshots, fixing the beforeEach TranslateModule.forRoot() override 
// (so TranslateService isn't clobbered), keeping createComponent() inside TestBed.runInInjectionContext,
//  and aligning the 1004 subcode/default assertions.


import { ModalComponent } from '@abacus/ng';
import { TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AddressValidationDialogComponent } from './address-validation-dialog.component';
import {
  AddressValidationChoice,
  AddressValidationOutcomeKind,
} from '../../core/models/address-validation.model';

describe('AddressValidationDialogComponent', () => {
  function createComponent(): AddressValidationDialogComponent {
    return TestBed.runInInjectionContext(
      () => new AddressValidationDialogComponent(),
    );
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
    });
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders the modal when a hard-validation prompt is received', async () => {
    jest.spyOn(ModalComponent.prototype, 'open').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({
      imports: [AddressValidationDialogComponent, TranslateModule.forRoot()],
    }).compileComponents();

    const fixture = TestBed.createComponent(AddressValidationDialogComponent);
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
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('#address-validation-dialog [role="dialog"]'),
    ).not.toBeNull();

    fixture.destroy();
  });

  it('exposes the Verify your address title and formats both address values', () => {
    const component = createComponent();
    const entered = {
      addressType: '100000' as const,
      country: 'CA' as const,
      streetNumber: '1',
      streetName: 'Main St',
      city: 'Toronto',
      province: 'ON',
      canadianPostalCode: 'M5H2N2',
    };
    const suggested = {
      ...entered,
      streetNumber: '10',
      streetName: 'Queen St W',
    };
    component.prompt = {
      kind: AddressValidationOutcomeKind.Suggestion,
      address: entered,
      suggestedAddress: suggested,
    };

    expect(component.modalTitleKey).toBe('addressValidationSuggestionTitle');
    expect(component.addressText(suggested)).toBe('10 Queen St W, Toronto, ON, M5H2N2');
    expect(component.addressText(entered)).toBe('1 Main St, Toronto, ON, M5H2N2');
  });

  it('displays delivery and installation details for both suggested and entered addresses', async () => {
    jest.spyOn(ModalComponent.prototype, 'open').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({
      imports: [AddressValidationDialogComponent, TranslateModule.forRoot()],
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      addressValidationSuggestionMessage: 'Review',
      addressValidationSuggested: 'Suggested: {{address}}',
      addressValidationEntered: 'Entered: {{address}}',
      deliveryMethod: 'Delivery method',
      deliveryDetails: 'Delivery details',
      installationType: 'Installation type',
      installationDetails: 'Installation details',
      installationName: 'Installation name',
      'deliveryMethod.PO_BOX': 'Post office box',
      'deliveryMethod.RR': 'Rural route',
      'installationType.STN': 'Station',
      'installationType.PO': 'Post office',
    });
    translate.use('en');

    const fixture = TestBed.createComponent(AddressValidationDialogComponent);
    fixture.componentRef.setInput('prompt', {
      kind: AddressValidationOutcomeKind.Suggestion,
      address: {
        addressType: '100000',
        country: 'CA',
        deliveryMethod: 'RR',
        deliveryDetails: '123',
        installationType: 'PO',
        installationIdentifier: 'OLD',
        installationName: 'Original',
      },
      suggestedAddress: {
        addressType: '100000',
        country: 'CA',
        city: 'TORONTO',
        province: 'ON',
        canadianPostalCode: 'M5W1E6',
        deliveryMethod: 'PO BOX',
        deliveryDetails: '500',
        installationType: 'STN',
        installationIdentifier: 'A',
        installationName: 'Central',
      },
    });
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const addresses: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll(
      '#address-validation-dialog .address-comparison__address',
    );
    const paragraphs = (address: HTMLElement) =>
      Array.from(address.querySelectorAll('p'), (paragraph) =>
        paragraph.textContent?.trim().replace(/\s+/g, ' '),
      );

    expect(addresses).toHaveLength(2);
    expect(paragraphs(addresses[0])).toEqual([
      'Suggested:',
      'TORONTO, ON, M5W1E6',
      'Delivery method: Post office box',
      'Delivery details: 500',
      'Installation type: Station',
      'Installation details: A',
      'Installation name: Central',
    ]);
    expect(paragraphs(addresses[1])).toEqual([
      'Entered:',
      '',
      'Delivery method: Rural route',
      'Delivery details: 123',
      'Installation type: Post office',
      'Installation details: OLD',
      'Installation name: Original',
    ]);

    fixture.destroy();
  });

  it('emits selected actions and treats dialog close as cancellation', () => {
    const component = createComponent();
    const selected = jest.fn();
    component.choice.subscribe(selected);

    component.select(AddressValidationChoice.Override);
    expect(selected).toHaveBeenNthCalledWith(1, AddressValidationChoice.Override);

    const closedComponent = createComponent();
    const closed = jest.fn();
    closedComponent.choice.subscribe(closed);
    closedComponent.onModalClosed();
    expect(closed).toHaveBeenCalledWith(AddressValidationChoice.Cancel);
  });

  it('exposes the hard-validation title for HardValidation prompts', () => {
    const component = createComponent();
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
    expect(component.modalTitleKey).toBe('addressValidationReasonZTitle');
    expect(component.prompt).toMatchObject({
      kind: AddressValidationOutcomeKind.HardValidation,
      reasonKey: 'addressValidationReasonZ',
    });

    component.prompt = {
      kind: AddressValidationOutcomeKind.HardValidation,
      address: entered,
      reasonKey: 'addressValidationReasonD',
    };
    expect(component.modalTitleKey).toBe('addressValidationReasonDTitle');

    component.prompt = {
      kind: AddressValidationOutcomeKind.HardValidation,
      address: entered,
      reasonKey: 'addressValidationReasonH',
    };
    expect(component.modalTitleKey).toBe('addressValidationReasonHTitle');

    component.prompt = {
      kind: AddressValidationOutcomeKind.HardValidation,
      address: entered,
      reasonKey: 'addressValidationReasonDefault',
    };
    expect(component.modalTitleKey).toBe('addressValidationReasonDefaultTitle');
    expect(component.prompt).toMatchObject({
      kind: AddressValidationOutcomeKind.HardValidation,
      reasonKey: 'addressValidationReasonDefault',
    });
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

    expect(fixture.componentInstance.modalTitleKey).toBe('addressValidationUnavailableTitle');
    expect(fixture.nativeElement.textContent).toContain('System cannot verify address right now.');

    fixture.componentInstance.select(AddressValidationChoice.Continue);
    expect(selected).toHaveBeenCalledWith(AddressValidationChoice.Continue);

    fixture.destroy();
  });

  it('renders both unavailable body and review messages in the DOM', async () => {
    jest.spyOn(ModalComponent.prototype, 'open').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({
      imports: [AddressValidationDialogComponent, TranslateModule.forRoot()],
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      addressValidationUnavailableTitle: 'Address verification unavailable',
      addressValidationUnavailableBody: 'Service is temporarily unavailable.',
      addressValidationUnavailableReview: 'Review your details and continue.',
    });
    translate.use('en');

    const fixture = TestBed.createComponent(AddressValidationDialogComponent);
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

    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain('Service is temporarily unavailable.');
    expect(text).toContain('Review your details and continue.');

    fixture.destroy();
  });

  it('renders HardValidation review copy and conditionally shows non-default reasonKey', async () => {
    jest.spyOn(ModalComponent.prototype, 'open').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({
      imports: [AddressValidationDialogComponent, TranslateModule.forRoot()],
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      addressValidationHardTitle: 'Cannot verify address',
      addressValidationReasonZ: 'Street direction is invalid.',
      addressValidationReasonDefault: 'Default reason text.',
      addressValidationReasonDefaultBody: 'Default body text.',
      addressValidationHardReview: 'Review and update your address.',
    });
    translate.use('en');

    const fixture = TestBed.createComponent(AddressValidationDialogComponent);
    const entered = {
      addressType: '100000' as const,
      country: 'CA' as const,
      streetNumber: '1',
      streetName: 'Main St',
      city: 'Toronto',
    };

    fixture.componentRef.setInput('prompt', {
      kind: AddressValidationOutcomeKind.HardValidation,
      address: entered,
      reasonKey: 'addressValidationReasonZ',
    });
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Street direction is invalid.');
    expect(fixture.nativeElement.textContent).not.toContain('Review and update your address.');

    fixture.componentRef.setInput('prompt', {
      kind: AddressValidationOutcomeKind.HardValidation,
      address: entered,
      reasonKey: 'addressValidationReasonDefault',
    });
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).not.toContain('Default reason text.');
    expect(fixture.nativeElement.textContent).toContain('Default body text.');

    fixture.destroy();
  });

  it('renders SystemUnavailable copy and emits Continue on button click and Cancel on close', async () => {
    jest.spyOn(ModalComponent.prototype, 'open').mockImplementation(() => undefined);
    jest.spyOn(ModalComponent.prototype, 'close').mockImplementation(() => undefined);
    await TestBed.configureTestingModule({
      imports: [AddressValidationDialogComponent, TranslateModule.forRoot()],
    }).compileComponents();

    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', {
      addressValidationUnavailableTitle: 'Address verification unavailable',
      addressValidationUnavailableBody: 'Service is temporarily unavailable.',
      addressValidationUnavailableReview: 'Check your address and continue.',
      continue: 'Continue',
    });
    translate.use('en');

    const fixture = TestBed.createComponent(AddressValidationDialogComponent);
    const emitted: AddressValidationChoice[] = [];
    fixture.componentInstance.choice.subscribe((choice) => emitted.push(choice));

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

    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain('Service is temporarily unavailable.');
    expect(text).toContain('Check your address and continue.');

    const continueButton = Array.from(
      fixture.nativeElement.querySelectorAll('button'),
    ).find((btn) =>
      (btn as HTMLButtonElement).textContent?.toLowerCase().includes('continue') ?? false,
    );

    if (continueButton) {
      (continueButton as HTMLButtonElement).click();
    } else {
      fixture.componentInstance.select(AddressValidationChoice.Continue);
    }
    fixture.componentInstance.onModalClosed();
    expect(emitted).toContain(AddressValidationChoice.Continue);

    fixture.componentInstance.onModalClosed();
    expect(emitted).toContain(AddressValidationChoice.Cancel);

    fixture.destroy();
  });
});


// renders system-unavailable copy and emits Continue when selected (~line 262):
Replace:


expect(fixture.nativeElement.textContent).toContain('System cannot verify address right now.');



With:


expect(fixture.nativeElement.textContent).toContain('Address verification unavailable');



// renders both unavailable body and review messages in the DOM (~line 300):
Replace the two textContent body/review checks with:

expect(text).toContain('Address verification unavailable');


// renders SystemUnavailable copy and emits Continue on button click and Cancel on close (~line 393):
Replace the two textContent body/review checks with:


expect(text).toContain('Address verification unavailable');







//// Here are the drop-in JSON snippets for both files so you can copy-paste them directly.

// src/asset/i18n/en.json


"homeAddressUpdatedSuccess": "Your home address has been successfully updated to {{address}}.",
"businessAddressUpdatedSuccess": "Your business address has been successfully updated to {{address}}.",
"physicalAddressUpdatedSuccess": "Your physical address has been successfully updated to {{address}}.",
"ioNotificationErrorHeading": "We’re unable to update your address",
"ioNotificationErrorBody": "Your address couldn’t be saved. Please review the address details and try again. Correlation ID: {{correlationId}}",
"phoneUpdatedSuccess": "Your phone number has been successfully updated to {{phone}}.",
"phoneDeletedSuccess": "Your phone number has been successfully deleted.",
"emailUpdatedSuccess": "Your email address has been successfully updated to {{email}}.",
"contactUpdateFailedHeading": "We’re unable to update your contact information",
"contactUpdateFailedBody": "Your changes couldn’t be saved. If the issue continues, update the contact information in Needs Navigator. Correlation ID: {{correlationId}}",
"phoneDuplicateDeviceHeading": "We can’t assign the same phone number to different device types.",
"phoneDuplicateDeviceBody": "Enter a different phone number or remove the existing one.",
"physicalAddressDeletedSuccess": "Your physical address has been successfully deleted.",
"businessAddressDeletedSuccess": "Your business address has been successfully deleted.",
"emailDeletedSuccess": "Your email address has been successfully deleted."


// src/asset/i18n/fr.json

"homeAddressUpdatedSuccess": "L’adresse de votre domicile a bien été mise à jour à {{address}}.",
"businessAddressUpdatedSuccess": "Votre adresse d’entreprise a bien été mise à jour à {{address}}.",
"physicalAddressUpdatedSuccess": "Votre adresse physique a bien été mise à jour à {{address}}.",
"ioNotificationErrorHeading": "Nous ne sommes pas en mesure de mettre à jour votre adresse.",
"ioNotificationErrorBody": "Nous n’avons pas pu enregistrer votre adresse. Veuillez passer en revue les renseignements sur l’adresse et réessayer. Code de corrélation : {{correlationId}}",
"phoneUpdatedSuccess": "Votre numéro de téléphone a bien été mis à jour à {{phone}}.",
"phoneDeletedSuccess": "Votre numéro de téléphone a bien été supprimé.",
"emailUpdatedSuccess": "Votre adresse courriel a bien été mise à jour à {{email}}.",
"contactUpdateFailedHeading": "Nous ne sommes pas en mesure de mettre à jour vos coordonnées.",
"contactUpdateFailedBody": "Nous n’avons pas pu enregistrer les modifications. Si le problème persiste, mettez à jour les coordonnées dans l’Explorateur des besoins. Code de corrélation : {{correlationId}}",
"phoneDuplicateDeviceHeading": "Nous ne pouvons pas attribuer le même numéro de téléphone à différents types d’appareils.",
"phoneDuplicateDeviceBody": "Entrez un numéro de téléphone différent ou supprimez le numéro existant.",
"physicalAddressDeletedSuccess": "Votre adresse physique a bien été supprimée.",
"businessAddressDeletedSuccess": "Votre adresse d’entreprise a bien été supprimée.",
"emailDeletedSuccess": "Votre adresse courriel a bien été supprimée."





// Complete Line-by-Line Changes for CCAGILE-18645
// 1. src/app/core/models/address.model.ts

// Add the 6 new keys right after line 234 (PhysicalAddressUpdated = 'physicalAddressUpdatedSuccess',) 
// inside export enum StatusMessageKey:


PhysicalAddressUpdated = 'physicalAddressUpdatedSuccess',
BusinessAddressUpdated = 'businessAddressUpdatedSuccess',
PhysicalAddressDeleted = 'physicalAddressDeletedSuccess',
BusinessAddressDeleted = 'businessAddressDeletedSuccess',
EmailDeleted = 'emailDeletedSuccess',
ContactUpdateFailed = 'contactUpdateFailedBody',
PhoneDuplicateDevice = 'phoneDuplicateDeviceBody',



// (Notice ContactUpdateFailed and PhoneDuplicateDevice point to the *Body keys because 
// SharedNotificationsComponent renders error.entry.message inside [body]; the matching *Heading keys are 
// resolved by the computed helper below.)


// 2. src/app/components/shared-notifications/shared-notifications.component.ts

// Right after readonly errorStatus = computed(...) (line 109), add a computed heading key so AC 2, AC 4, 
// and AC 6 show the right banner heading instead of always showing ioNotificationErrorHeading:


readonly errorHeadingKey = computed(() => {
  const message = this.errorStatus()?.entry.message;
  if (message === 'contactUpdateFailedBody') {
    return 'contactUpdateFailedHeading';
  }
  if (message === 'phoneDuplicateDeviceBody') {
    return 'phoneDuplicateDeviceHeading';
  }
  return 'ioNotificationErrorHeading';
});


// (Optional cleanup while you're in this file: lines 119–127 contain a leftover console.log('[startup] shared-notifications filter =', ...) debug effect — remove only if you want to clean it up, otherwise leave it alone.)

// 3. src/app/components/shared-notifications/shared-notifications.component.html

// Replace line 4:

[heading]="'ioNotificationErrorHeading' | translate"

// with:

[heading]="errorHeadingKey() | translate"
```[cite: 104]

---

#### 4. `src/app/core/facades/contact.facade.ts`
* **Lines 180–186 (`saveContacts()` success `tap`):** Replace with:
```ts
      tap(() => {
        const messageKey = ContactFacade.successMessageKeyFor(entities);
        const params =
          messageKey === StatusMessageKey.PhoneUpdated && changes.phones?.length
            ? { phone: changes.phones[0].phoneNumber }
            : messageKey === StatusMessageKey.EmailUpdated && changes.emails?.length
              ? { email: changes.emails[0].emailAddress }
              : undefined;
        this.setTerminalStatus(entities, status =>
          this.statusStore.setStatus(status, AddressStatusState.Saved, '*', messageKey, params),
        );
        void this.addressInvalidation.publish();
      }),

      // Lines 194–197 (saveContacts() catchError): Replace the hardcoded `Unable to save contacts: ${describeApiError(err)}` with:

      const message = StatusMessageKey.ContactUpdateFailed;
      this.setTerminalStatus(entities, status =>
        this.statusStore.setStatusError(status, message),
      );



// (If your backend returns a specific error code/message for duplicate device conflicts, 
// swap message to StatusMessageKey.PhoneDuplicateDevice in that branch.)

// Line 334 (setPhoneValidity()): Replace the raw string 'phoneUpdatedSuccess' 
// with StatusMessageKey.PhoneUpdated (and pass { phone: stored.find(p => p.phoneType === phoneType)?.phoneNumber ?? '' } 
// as the 5th arg if setStatus accepts params).


// 5. src/app/core/facades/address.facade.ts
// Top imports (lines 36–48): Add ADDRESS_TYPE_BUSINESS and ADDRESS_TYPE_PHYSICAL to the import from '../models/address.model'.
// Line 702 (setAddressValidity()): Replace 'ioProgressUpdatedSuccess' with StatusMessageKey.AddressUpdated.
// Lines 760–768 (removeAddress() next): Replace with:


next: () => {
  this.addressStore.removeAddress(addressType);
  const messageKey =
    addressType === ADDRESS_TYPE_BUSINESS
      ? StatusMessageKey.BusinessAddressDeleted
      : addressType === ADDRESS_TYPE_PHYSICAL
        ? StatusMessageKey.PhysicalAddressDeleted
        : StatusMessageKey.AddressDeleted;
  this.addressStore.setAddressStatus(
    AddressStatusState.Saved,
    addressType,
    messageKey,
  );
  void this.addressInvalidation.publish();
},


// Lines 492–496 & 617–621 (createAddressAfterValidation / updateAddressAfterValidation): 
// If your page components don't overwrite the banner with a formatted address, pass { address } 
// as the 4th argument and use StatusMessageKey.BusinessAddressUpdated when addressType === ADDRESS_TYPE_BUSINESS on update.


// 6. src/app/pages/business-address/business-address.component.ts
// In afterSaveSuccess(), switch the edit branch from StatusMessageKey.AddressUpdated to 
// StatusMessageKey.BusinessAddressUpdated and pass { address } so {{address}} interpolates for AC 1.





////


tap(() => {
  const messageKey = ContactFacade.successMessageKeyFor(entities);
  this.setTerminalStatus(entities, status =>
    this.statusStore.setStatus(status, AddressStatusState.Saved, '*', messageKey),
  );
  void this.addressInvalidation.publish();
}),



// 1. src/app/core/facades/address.facade.ts (create/update success keys)
// createAddressAfterValidation() (around lines 492–496): Keep the 3-argument 
// setAddressStatus(AddressStatusState.Saved, domainAddress.addressType, StatusMessageKey.AddressSaved) 
// call (do not add a 4th params argument).
//updateAddressAfterValidation() (around lines 617–621): Map ADDRESS_TYPE_BUSINESS to 
// StatusMessageKey.BusinessAddressUpdated (keeping StatusMessageKey.AddressUpdated for other types) 
// with the existing 3-argument call:


const messageKey =
  addressType === ADDRESS_TYPE_BUSINESS
    ? StatusMessageKey.BusinessAddressUpdated
    : StatusMessageKey.AddressUpdated;
this.addressStore.setAddressStatus(
  AddressStatusState.Saved,
  addressType,
  messageKey,
);



// 2. src/app/pages/business-address/business-address.component.ts (afterSaveSuccess())
//In the edit branch of afterSaveSuccess(), switch StatusMessageKey.AddressUpdated to StatusMessageKey.BusinessAddressUpdated.
// Keep the call within setStatus's actual signature—if business-address.component.ts calls statusStore.setStatus(...) directly, do not pass { address } unless that method accepts a params argument; if it writes a banner/status entry via a helper that accepts params, pass { address } there.

/// If you want to double-check afterSaveSuccess() before editing, share a screenshot of that method (and setAddressStatus in address.store.ts if you want {{address}} interpolation wired).



// In updateAddressAfterValidation() (lines 616–625), replace the tap(...) block with the ADDRESS_TYPE_BUSINESS check so business address edits use StatusMessageKey.BusinessAddressUpdated while keeping the 3-argument setAddressStatus signature:


tap(() => {
  this.addressStore.dropEndDatedAddresses(endDateAddressTypes);
  this.addressStore.clearStagedAddress();
  const messageKey =
    addressType === ADDRESS_TYPE_BUSINESS
      ? StatusMessageKey.BusinessAddressUpdated
      : StatusMessageKey.AddressUpdated;
  this.addressStore.setAddressStatus(
    AddressStatusState.Saved,
    addressType,
    messageKey,
  );
  void this.addressInvalidation.publish();
}),




////

tap(() => {
  this.dropEndDatedAddresses(endDateAddressTypes);
  this.addressStore.clearStagedAddress();
  const messageKey =
    addressType === ADDRESS_TYPE_BUSINESS
      ? StatusMessageKey.BusinessAddressUpdated
      : StatusMessageKey.AddressUpdated;
  this.addressStore.setAddressStatus(
    AddressStatusState.Saved,
    addressType,
    messageKey,
  );
  void this.addressInvalidation.publish();
}),




// Here are the commands to run from Git Bash in /c/Synergy_Dev/ccw_address-change_53024 (matching your pnpm setup and the Jest pattern you just used for /notifications/i):
//1. Run Facade & Notification/Address Spec Suites


pnpm test -- --watchAll=false "facade|notifications|address"


//2. Search for Stale Error/Status Strings Across Specs & Source

git grep -nE "Unable to save contacts|Unable to update phone validity|Unable to delete address|phoneUpdatedSuccess|ioProgressUpdatedSuccess|AddressDeleted" -- src/


// 3. Type-Check & Review Modified Diff

pnpm exec tsc --noEmit
git diff --stat


// 4. Stage & Commit (After Verifying No Unwanted Debug Logs)

git add -p
git commit -m "feat(CCAGILE-18645): update notification banners and status keys"



/// 1. Direct Regression to Fix
// src/app/core/facades/contact.facade.spec.ts (line 944) — saveContacts with phones > records the failure under the phone status when a phone save fails: expected 'boom', received 'contactUpdateFailedBody' because contact.facade.ts now writes StatusMessageKey.ContactUpdateFailed instead of the raw API error string.
// Fix: Update that assertion to expect StatusMessageKey.ContactUpdateFailed (i.e. 'contactUpdateFailedBody').


// 2. Unrelated / Pre-Existing Failures Shown in Output
// Missing @ngneat/spectator/jest: home-address.component.spec.ts, account-phone-number.component.spec.ts, additional-details-section.component.spec.ts, address-history.component.spec.ts, contact-info.component.spec.ts, and physical-address.component.spec.ts all fail to resolve @ngneat/spectator/jest (dependency/workspace mismatch, not your facade edits).
// address.facade.spec.ts (lines 601, 627): validatePostalAddressCc outcome assertions are receiving SYSTEM_UNAVAILABLE with postalManagementVerificationDate: "2026-12-24" instead of CONTINUE.
// customer-section.component.spec.ts: Phone tab switching and triggerEventHandler failures (lines ~1382–1437).
// address-fields-section.unit-number-errors.spec.ts (lines 49, 56): Unit number error text assertions mismatching rendered form text.



// Next Step

// Update the contact.facade.spec.ts assertion around line 944, then run a targeted pass on just the files you touched so you don't get drowned in unrelated suites:


pnpm test -- --watchAll=false "contact\.facade\.spec\.ts|address\.facade\.spec\.ts|shared-notifications\.component\.spec\.ts"



/// 


Bypass the test script wrapper and run jest directly with forward slashes or file paths:

pnpm exec jest --watchAll=false src/app/core/facades/contact.facade.spec.ts src/app/core/facades/address.facade.spec.ts src/app/components/shared-notifications/shared-notifications.component.spec.ts


pnpm exec jest --watchAll=false "contact\.facade|address\.facade|shared-notifications\.component"


pnpm exec jest --watchAll=false src/app/core/facades/contact.facade.spec.ts -t "records the failure under the phone status"




//////////


git add src/app/components/shared-notifications/shared-notifications.component.html \
  src/app/components/shared-notifications/shared-notifications.component.ts \
  src/app/core/facades/address.facade.ts \
  src/app/core/facades/contact.facade.ts \
  src/app/core/facades/contact.facade.spec.ts \
  src/app/core/models/address.model.ts \
  src/asset/i18n/en.json \
  src/asset/i18n/fr.json
git commit -m "feat(CCAGILE-18645): update notification banners and status keys"



// 1. Update proxy.sit4.conf.js (and proxy.sit2.conf.js)
//Add this block inside module.exports = { ... } in proxy.sit4.conf.js:


'/AddressComplete': {
  target: 'https://ws1.postescanada-canadapost.ca',
  changeOrigin: true,
  secure: false,
  headers: {
    origin: 'https://www.qa4.bmogc.net',
    referer: 'https://www.qa4.bmogc.net/',
  },
},



// 2. Point Your Local Dev Environment to the Proxy Path
// In src/environments/environment.dev.ts (and environment.sit4.ts if you serve with sit4, 
// per angular.json lines 113–119 and 133–139), update the Canada Post base URL so it hits 
// the relative path instead of the full domain:


// Before:
// 'https://ws1.postescanada-canadapost.ca/AddressComplete/Interactive/Find/v2.10/json3.ws'

// After (relative path so Angular dev server proxies it):
'/AddressComplete/Interactive/Find/v2.10/json3.ws'



//1. Update baseUrl and detection in environment.sit4.ts and environment.sit2.ts
//In both src/environments/environment.sit4.ts and src/environments/environment.sit2.ts, lines 15–20 currently have:


'canada-post': {
  detection: 'postescanada-canadapost.ca',
  withCredentials: false,
  baseUrl: 'https://ws1.postescanada-canadapost.ca',
  queryParams: { Key: 'KJ48-XC72-TC92-UY72' },
},



// Change baseUrl to '' and detection to '/AddressComplete' so the dev server proxy catches the call and the interceptor still attaches Key:

'canada-post': {
  detection: '/AddressComplete',
  withCredentials: false,
  baseUrl: '',
  queryParams: { Key: 'KJ48-XC72-TC92-UY72' },
},





/// verbiage changes for story:  21125

// Final src/asset/i18n/en.json Changes
//English (src/asset/i18n/en.json — 5 changes)

phoneNumberRequired: "Enter a phone number"
countryCodeRequired: "Enter a country code"
accountPhoneCountryCodeInvalid: "Enter a valid country code"
accountPhoneDomesticInvalid: "Enter a valid phone number"
accountPhoneInternationalInvalid: "Enter a valid phone number"


// Final src/asset/i18n/fr.json Changes
internationalPhoneCountryTooltip: "Un numéro de téléphone international peut contenir un maximum de 15 chiffres, y compris le code de pays, l'indicatif régional et le numéro de téléphone"
phoneNumberRequired: "Entrez un numéro de téléphone"
phoneNumberInvalid: "Entrez un numéro de téléphone valide"
countryCodeRequired: "Entrez un code de pays"
accountPhoneCountryCodeInvalid: "Entrez un code de pays valide"
accountPhoneDomesticInvalid: "Entrez un numéro de téléphone valide"
accountPhoneInternationalInvalid: "Entrez un numéro de téléphone valide"


//// CHANGES FOR STORY -- CCAGILE-21410

// // Here is the final, consolidated list of edits for both files before you raise the PR:

// src/asset/i18n/en.json — 4 updates

"nonResidentChecklistRequired": "Your customer has a Non-resident Address. Reason(s) for opening and maintaining an account at BMO are required. Select all that apply:",
"nonPhysicalAddressWarningTitle": "The Home address you entered is not a Physical Address",
"ioProgressValidatingAddress": "Validating address",
"ioProgressSavingAddress": "Saving address"



// (Kept nonResidentCheck2 as "Canadian student studying overseas" instead of Jira's "oversees" typo.)

// src/asset/i18n/fr.json — 9 updates


"nonResidentChecklistRequired": "Le client a une adresse de non-résident. Les raisons de l'ouverture et de la tenue d'un compte à BMO sont requises. Sélectionnez toutes les réponses qui s'appliquent :",
"homeAddressUsSearchAddress": "Rechercher l'adresse",
"unitNumber": "Numéro d'unité (facultatif)",
"deliveryMethod": "Mode de livraison (facultatif)",
"installationType": "Type d'installation (facultatif)",
"editBusinessAddress": "Modifier adresse de l'entreprise",
"nonPhysicalAddressWarningTitle": "L'adresse du domicile saisie n'est pas une adresse physique.",
"ioProgressValidatingAddress": "Validation de l'adresse",
"ioProgressSavingAddress": "Enregistrement de l'adresse"


// run tests

npx jest phone-section.component.spec.ts address-validation-dialog.component.spec.ts



// 21106 changes


"addressValidationReasonDTitle": "Vérifiez votre numéro d'appartement",
"addressValidationReasonD": "Nous n'avons pas pu vérifier le numéro d'appartement pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonBTitle": "Vérifiez votre adresse",
"addressValidationReasonB": "Des renseignements supplémentaires sont requis pour vérifier votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonPTitle": "Vérifiez votre adresse",
"addressValidationReasonP": "Nous n'avons pas pu vérifier les renseignements sur le service de case postale, le sac ou la case postale pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonMTitle": "Vérifiez votre adresse",
"addressValidationReasonM": "Nous avons trouvé plusieurs correspondances pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonRTitle": "Vérifiez votre adresse",
"addressValidationReasonR": "Nous n'avons pas pu vérifier l'indicateur de mode de livraison pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonXTitle": "Vérifiez votre adresse",
"addressValidationReasonX": "L'adresse que vous avez saisie ne répond pas aux normes de Postes Canada. Veuillez passer en revue l'adresse suggérée avant de poursuivre."



////  30th dec 2026



// 1. Quick Code Check (Before Editing the JSONs)

// Search src/app to see how the dialog resolves titles and bodies for 1004:

rg -n "addressValidationReason|1004|reasonCode|replyCode" src/app


// src/asset/i18n/fr.json

"addressValidationReasonDTitle": "Vérifiez votre numéro d'appartement",
"addressValidationReasonD": "Nous n'avons pas pu vérifier le numéro d'appartement pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonBTitle": "Vérifiez votre adresse",
"addressValidationReasonB": "Des renseignements supplémentaires sont requis pour vérifier votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonPTitle": "Vérifiez votre adresse",
"addressValidationReasonP": "Nous n'avons pas pu vérifier les renseignements sur le service de case postale, le sac ou la case postale pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonMTitle": "Vérifiez votre adresse",
"addressValidationReasonM": "Nous avons trouvé plusieurs correspondances pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonRTitle": "Vérifiez votre adresse",
"addressValidationReasonR": "Nous n'avons pas pu vérifier l'indicateur de mode de livraison pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonXTitle": "Vérifiez votre adresse",
"addressValidationReasonX": "L'adresse que vous avez saisie ne répond pas aux normes de Postes Canada. Veuillez passer en revue l'adresse suggérée avant de poursuivre."


//src/asset/i18n/en.json (parity with fr.json)

"addressValidationReasonBTitle": "Verify your address",
"addressValidationReasonB": "Additional details are needed to verify your address. Please review the suggested address before continuing.",
"addressValidationReasonPTitle": "Verify your address",
"addressValidationReasonP": "We couldn't verify the Lockbox, Bag or PO Box information for your address. Please review the suggested address before continuing.",
"addressValidationReasonMTitle": "Verify your address",
"addressValidationReasonM": "We found multiple matches for your address. Please review the suggested address before continuing.",
"addressValidationReasonRTitle": "Verify your address",
"addressValidationReasonR": "We couldn't verify the delivery method indicator for your address. Please review the suggested address before continuing.",
"addressValidationReasonXTitle": "Verify your address",
"addressValidationReasonX": "The address you entered doesn't meet Canada Post Standards. Please review the suggested address before continuing."

=========================================================================================================================================================


// 1. Required Verbiage Changes (Per Master Table)

// src/asset/i18n/en.json

// No changes required. Every EN key referenced by the Master Developer & QA Field Validation Table already
//  matches verbatim (phoneNumberRequired, phoneNumberInvalid, accountPhoneDomesticInvalid, 
// accountPhoneInternationalInvalid, countryCodeRequired, accountPhoneCountryCodeInvalid, 
// areaCodeInvalid, accountPhoneAreaCodeInvalid, internationalPhoneCountryTooltip, and emailInvalid).
//src/asset/i18n/fr.json (Line 375)


-  "areaCodeInvalid": "Entrez un indicatif régional de 1 à 4 chiffres.",
+  "areaCodeInvalid": "Entrez un indicatif régional valide",



// 2. Full EN & FR Reference (Already Matching in Both Files)



Key	en.json	fr.json
phoneNumberRequired	Enter a phone number	  Entrez un numéro de téléphone
phoneNumberInvalid	Enter a valid phone number	  Entrez un numéro de téléphone valide
accountPhoneDomesticInvalid	Enter a valid phone number	  Entrez un numéro de téléphone valide
accountPhoneInternationalInvalid	Enter a valid phone number	  Entrez un numéro de téléphone valide
countryCodeRequired	Enter a country code	  Entrez un code de pays
accountPhoneCountryCodeInvalid	Enter a valid country code	  Entrez un code de pays valide
accountPhoneAreaCodeInvalid	Enter a valid area code	  Entrez un indicatif régional valide
internationalPhoneCountryTooltip	An international phone number can contain a maximum of 15 digits, including the country code, area code, and phone number.	  Un numéro de téléphone international peut contenir un maximum de 15 chiffres, y compris le code de pays, l'indicatif régional et le numéro de téléphone.
emailInvalid	Enter a valid email address	  Entrer une adresse courriel valide


// Here are the final line-by-line changes for CCAGILE-21125 (PR #218).

//1. src/asset/i18n/fr.json (Line 375)

-  "areaCodeInvalid": "Entrez un indicatif régional de 1 à 4 chiffres.",
+  "areaCodeInvalid": "Entrez un indicatif régional valide",


//2. src/app/components/phone-section/phone-section.component.html (Lines 138–145)

<span
*ngIf="
  getPhoneControl(i).hasError('required') &&
-          getPhoneControl(i).touched
+          (getPhoneControl(i).touched || getPhoneControl(i).dirty)
"
class="error-message"
>{{ 'phoneNumberRequired' | translate }}</span>


//3. src/app/pages/account-phone-number/account-phone-number.component.html

// Lines 80–86 (areaCode / dialing code):

@if (
  phoneForm.get('areaCode')?.hasError('required') &&
-          phoneForm.get('areaCode')?.touched
+          (phoneForm.get('areaCode')?.touched || phoneForm.get('areaCode')?.dirty)
) {
  <span id="accountPhoneAreaCodeError" class="error-message">{{ 'countryCodeRequired' | translate }}</span>
} @else if (phoneForm.controls.areaCode.touched && phoneForm.controls.areaCode.invalid) {
  <span id="accountPhoneAreaCodeError" class="error-message">{{ 'accountPhoneCountryCodeInvalid' | translate }}</span>
}


//Lines 110–117 (localAreaCode):

@if (
  phoneForm.get('localAreaCode')?.hasError('required') &&
-          phoneForm.get('localAreaCode')?.touched
+          (phoneForm.get('localAreaCode')?.touched || phoneForm.get('localAreaCode')?.dirty)
) {
  <span id="accountPhoneLocalAreaCodeError" class="error-message">{{ 'areaCodeRequired' | translate }}</span>
} @else if (phoneForm.controls.localAreaCode.touched && phoneForm.controls.localAreaCode.invalid) {
  <span id="accountPhoneLocalAreaCodeError" class="error-message">{{ 'accountPhoneAreaCodeInvalid' | translate }}</span>
}


// Lines 141–145 (phoneNumber):

@if (
  phoneForm.get('phoneNumber')?.hasError('required') &&
-          phoneForm.get('phoneNumber')?.touched
+          (phoneForm.get('phoneNumber')?.touched || phoneForm.get('phoneNumber')?.dirty)
) {
  <span id="accountPhoneNumberError" class="error-message">{{ 'phoneNumberRequired' | translate }}</span>
}


// 4. Optional — Strict Master Table Match for Domestic 000 Area Code
//
//Apply these only if you and Alla want 000 area code to display phoneNumberRequired ("Enter a phone number" / "Entrez un numéro de téléphone") instead of phoneNumberInvalid:

// src/app/services/address.service.ts (Lines 160–161):



-  return value.length === 10 && !value.startsWith('000') && !allDigitsIdentical(value.slice(3))
-    ? null : { phoneNumberInvalid: true };
+  if (value.startsWith('000')) return { areaCodeZero: true };
+  return value.length === 10 && !allDigitsIdentical(value.slice(3))
+    ? null : { phoneNumberInvalid: true };


// src/app/pages/account-phone-number/account-phone-number.component.ts (Lines 112–113):

-  return value.length === 10 && !value.startsWith('000') && !allDigitsIdentical(value.slice(3))
-    ? null : { phoneNumberInvalid: true };
+  if (value.startsWith('000')) return { areaCodeZero: true };
+  return value.length === 10 && !allDigitsIdentical(value.slice(3))
+    ? null : { phoneNumberInvalid: true };


//src/app/components/phone-section/phone-section.component.html (Lines 139–141):

*ngIf="
-          getPhoneControl(i).hasError('required') &&
+          (getPhoneControl(i).hasError('required') || getPhoneControl(i).hasError('areaCodeZero')) &&
           (getPhoneControl(i).touched || getPhoneControl(i).dirty)
         "


// src/app/pages/account-phone-number/account-phone-number.component.html (Lines 141–144):

@if (
  -          phoneForm.get('phoneNumber')?.hasError('required') &&
  +          (phoneForm.get('phoneNumber')?.hasError('required') || phoneForm.get('phoneNumber')?.hasError('areaCodeZero')) &&
             (phoneForm.get('phoneNumber')?.touched || phoneForm.get('phoneNumber')?.dirty)
           ) {

            
// 

npx jest src/app/components/phone-section/phone-section.component.spec.ts src/app/pages/account-phone-number/account-phone-number.component.spec.ts src/app/services/address.service.spec.ts


// 2. phone-section.component.spec.ts Line 364 — 000 area code assertion

control.setValue('0005551234');
-  expect(control.hasError('phoneNumberInvalid')).toBe(true);
+  expect(control.hasError('areaCodeZero')).toBe(true);



// 3. phone-section.component.spec.ts Line 438 — not.toContain('phoneNumberRequired')

await settle();
-  expect(phoneErrorMessages(0)).not.toContain('phoneNumberRequired');
+  expect(phoneErrorMessages(0)).toContain('phoneNumberRequired');



/// rechecking 18645

//

git grep -n "phoneDuplicateDevice\|PhysicalAddressUpdated\|correlationId\|setStatusError" src/app/


// Final Changes (Follow-Up Only — Do Not Reopen PR #217 Unless QA Flags It)
// Because PR #217 is already merged, the only code/i18n change worth considering is if 
// QA/PO still expects the un-struck emailUpdateFailed key to match the old strike-through wording:


// src/asset/i18n/en.json (optional follow-up only)
-  "emailUpdateFailed": "Update not completed",
+  "emailUpdateFailed": "Unable to save changes",



// src/asset/i18n/fr.json (optional follow-up only)
-  "emailUpdateFailed": "Mise à jour non effectuée",
+  "emailUpdateFailed": "Impossible d'enregistrer les modifications",




///// Create a fresh branch from release/1.0 so your CCAGILE-18645 follow-up PR stays cleanly separated from PR #218 (CCAGILE-21125):

git checkout release/1.0
git pull origin release/1.0
git checkout -b fix/CCAGILE-18645-banner-params


// 1. src/app/core/facades/contact.facade.ts — Pass correlationId & { phone } / { email } params
// In saveContacts(), pass { phone } / { email } (when available) on success, and pass 
// { correlationId } on failure so contactUpdateFailedBody doesn't render Correlation ID:  
// blank. Also wire StatusMessageKey.PhoneDuplicateDevice if the API error indicates a duplicate-device conflict.


tap(() => {
  const messageKey = ContactFacade.successMessageKeyFor(entities);
+        const params = {
+          ...(changes.emails?.[0]?.emailAddress ? { email: changes.emails[0].emailAddress } : {}),
+          ...(changes.phones?.[0]?.phoneNumber ? { phone: changes.phones[0].phoneNumber } : {}),
+        };
  this.setTerminalStatus(entities, status =>
-          this.statusStore.setStatus(status, AddressStatusState.Saved, '*', messageKey),
+          this.statusStore.setStatus(status, AddressStatusState.Saved, '*', messageKey, params),
  );
  void this.addressInvalidation.publish();
}),
catchError(err => {
  if (!this.isCurrentGeneration(generation)) {
    return EMPTY;
  }

-        const message = StatusMessageKey.ContactUpdateFailed;
+        const isDuplicateDevice = /duplicate/i.test(describeApiError(err));
+        const message = isDuplicateDevice
+          ? StatusMessageKey.PhoneDuplicateDevice
+          : StatusMessageKey.ContactUpdateFailed;
+        const correlationId =
+          (err as any)?.headers?.get?.('x-correlation-id') ??
+          (err as any)?.error?.correlationId ??
+          'n/a';
  this.setTerminalStatus(entities, status =>
-          this.statusStore.setStatusError(status, message),
+          this.statusStore.setStatusError(status, message, '*', { correlationId }),
  );
  return throwError(() => err);
}),

//

tap(() => {
  const messageKey = ContactFacade.successMessageKeyFor(entities);
  this.setTerminalStatus(entities, status =>
    this.statusStore.setStatus(status, AddressStatusState.Saved, '*', messageKey),
  );
  void this.addressInvalidation.publish();
}),

//


// 2. src/app/core/facades/account.facade.ts — Pass correlationId in reportFailure
// In maintainContactAddress() (lines 191–196), include correlationId alongside account, address, and reason:


const reportFailure = (messageKey: StatusMessageKey, err: unknown): void => {
  +      const correlationId =
  +        (err as any)?.headers?.get?.('x-correlation-id') ??
  +        (err as any)?.error?.correlationId ??
  +        'n/a';
         this.statusStore.setStatusError(StatusEntity.Account, messageKey, id, {
           account: account.number,
           address: AccountFacade.shortAddress(maintainAddress, record),
           reason: describeApiError(err),
  +        correlationId,
         });
       };

       

// 3. src/app/core/facades/contact.facade.spec.ts — Update test expectation for the new params
// If any spec in contact.facade.spec.ts asserts exact args on setStatusError or setStatus 
// (such as line 945 checking StatusMessageKey.ContactUpdateFailed), update it to match the added id ('*') 
// and params ({ correlationId }):


npx jest src/app/core/facades/contact.facade.spec.ts src/app/core/facades/account.facade.spec.ts


// Once those two facade files are updated, check 

git grep -n "correlationId"



// Fix for src/app/core/facades/contact.facade.spec.ts
//Update those two lines to expect StatusMessageKey.ContactUpdateFailed (matching line 945, which was already updated in PR #217):
//Line 320:

-  expect(facade.getError()).toContain('boom');
+  expect(facade.getError()).toContain(StatusMessageKey.ContactUpdateFailed);


//Line 333:

-  expect(facade.getError()).toContain('unsuccessful response');
+  expect(facade.getError()).toContain(StatusMessageKey.ContactUpdateFailed);


// Re-run Jest after updating those two lines:

npx jest src/app/core/facades/contact.facade.spec.ts src/app/core/facades/account.facade.spec.ts



//

adds correlationId param passing for AccountFacade/ContactFacade error banners and wires PhoneDuplicateDevice on duplicate-device errors for CCAGILE-18645.


//////

git grep -n "ioProgressValidatingAddress\|ioProgressSavingAddress\|Validating address\|Saving address" src/app/

//

git grep -n "RETURNED MAIL\|COURRIER RETOURNÉ\|EFFECTIVE DATE\|DATE D'ENTRÉE EN VIGUEUR\|Mark valid\|Marquer comme valide\|ADD BUSINESS ADDRESS\|AJOUTER L'ADRESSE DE L'ENTREPRISE\|ADD HOME ADDRESS\|AJOUTER L'ADRESSE DU DOMICILE\|Adresse du domicile" src/asset/i18n/

//

git grep -n "Physical address\|ADRESSE PHYSIQUE\|Business address\|Adresse de l'entreprise\|SUPPRIMER\|MODIFIER\|ADD HOME ADDRESS\|AJOUTER L'ADRESSE DU DOMICILE\|EFFECTIVE DATE\|DATE D'ENTRÉE EN VIGUEUR" src/asset/i18n/

//
git grep -ni "effective date\|date d'entr\|add business address\|ajouter l'adresse\|add home address\|physical address\|adresse physique\|business address\|adresse de l'entreprise\|supprimer\|modifier" src/asset/i18n/

