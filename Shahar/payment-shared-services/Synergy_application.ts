// नीचे फ़ाइल के हिसाब से सारे बदलाव हैं। ये पिछले सारे code की जगह लेते हैं।

//तीन फ़ाइलें छोटी हैं, उन्हें पूरा बदलना है, तो वहाँ लाइन नंबर की गड़बड़ नहीं होगी। Facade बड़ी है, 
// उसमें लाइन नंबर दिए हैं। Facade में नीचे से ऊपर की तरह बदलाव कीजिए, ताकि ऊपर वाले लाइन नंबर न खिसकें।

//फ़ाइल 1: core/models/address-validation.model.ts

//पूरी फ़ाइल, लाइन 1 से 40, इससे बदल दीजिए:


import type { Address } from './address.model';

export enum AddressValidationReplyCode {
  Valid = '1000',
  MinorCorrections = '1001',
  InvalidAddress = '1002',
  ForeignAddress = '1003',
  UncorrectableAddress = '1004',
  SystemUnavailable = '1005',
  GeneralError = '1006',
  SystemError = '1007',
}

export enum AddressValidationChoice {
  UseSuggested = 'useSuggested',
  UseMyAddress = 'useMyAddress',
  Override = 'override',
  Return = 'return',
  Cancel = 'cancel',
  Continue = 'continue',
}

export enum AddressValidationOutcomeKind {
  Continue = 'CONTINUE',
  Suggestion = 'SUGGESTION',
  HardValidation = 'HARD_VALIDATION',
  SystemUnavailable = 'SYSTEM_UNAVAILABLE',
}

export enum AddressValidationErrorCode {
  ChoiceRequired = 'ADDRESS_VALIDATION_CHOICE_REQUIRED',
}

export type AddressValidationOutcome =
  | { kind: AddressValidationOutcomeKind.Continue; address: Address }
  | {
      kind: AddressValidationOutcomeKind.Suggestion;
      address: Address;
      suggestedAddress: Address;
    }
  | { kind: AddressValidationOutcomeKind.HardValidation; address: Address; reason: string }
  | { kind: AddressValidationOutcomeKind.SystemUnavailable; address: Address };

const REASON_KEY_PREFIX = 'addressValidationReason';
const KNOWN_REASON_CODES = ['Z', 'D', 'H', 'B', 'P', 'M', 'R'];

/** 1004 के reasonCode से translation key; unknown हो तो '' (तब सिर्फ़ title + review दिखेगा) */
export function getAddressValidationReasonKey(reasonCode?: string | null): string {
  const code = (reasonCode ?? '').trim().toUpperCase();
  return KNOWN_REASON_CODES.includes(code) ? `${REASON_KEY_PREFIX}${code}` : '';
}


//फ़ाइल 2: core/facades/address.facade.ts

//पहले, VS Code में POSTAL_MANAGEMENT_VERIFICATION_CODE_ सर्च कीजिए। ये देखना है कि "unavailable" 
// वाला constant है या नहीं, और उसका असली नाम क्या है। नीचे मैंने POSTAL_MANAGEMENT_VERIFICATION_CODE_UNAVAILABLE
//  लिखा है। असली नाम अलग हो तो वही लगाइए। अगर constant है ही नहीं, तो मुझे बताइए, उसकी value MD फ़ाइल से लेंगे।

//कदम A: लाइन 1010। ये लाइन है return { kind: AddressValidationOutcomeKind.Continue, address };। 
// इसे वैसे ही रहने दीजिए, बस इसके ठीक ऊपर, लाइन 1009 के बाद, ये डालिए:


const isUnavailable =
!replyCode ||
replyCode === AddressValidationReplyCode.SystemUnavailable ||
replyCode === AddressValidationReplyCode.GeneralError ||
replyCode === AddressValidationReplyCode.SystemError;

if (isUnavailable) {
// 1005 और खाली जवाब: Continue पर पता "unavailable" स्टेटस के साथ जाएगा
const markUnavailable =
  !replyCode || replyCode === AddressValidationReplyCode.SystemUnavailable;
return {
  kind: AddressValidationOutcomeKind.SystemUnavailable,
  address: markUnavailable
    ? {
        ...address,
        postalManagementVerificationCode:
          POSTAL_MANAGEMENT_VERIFICATION_CODE_UNAVAILABLE,
      }
    : address,
};
}


//कदम B: लाइन 984 से 993 हटाइए, यानी if (output && replyCode === ...UncorrectableAddress) 
// { से लेकर उसके बंद होने वाले } तक। उनकी जगह ये डालिए:


if (output && replyCode === AddressValidationReplyCode.UncorrectableAddress) {
  return {
    kind: AddressValidationOutcomeKind.HardValidation,
    address,
    reason: getAddressValidationReasonKey(output.mailableCheckResult?.reasonCode),
  };
}


//कदम C: फ़ाइल के सबसे ऊपर, imports में। जो import '../models/address-validation.model' से आ रहा है, 
// उसकी list में getAddressValidationReasonKey जोड़ दीजिए। और जहाँ से POSTAL_MANAGEMENT_VERIFICATION_CODE_FOREIGN
//  import हो रहा है, उसी लाइन में unavailable वाला constant भी जोड़िए।


//फ़ाइल 3: components/address-validation-dialog/address-validation-dialog.component.ts

//पूरी फ़ाइल, लाइन 1 से 93, इससे बदल दीजिए:


import { ButtonComponent, ModalComponent } from '@abacus/ng';
import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { DELIVERY_METHODS, INSTALLATION_TYPES } from '../../core/mappers/address.code-map';
import {
  AddressValidationChoice,
  AddressValidationOutcomeKind,
  type AddressValidationOutcome,
} from '../../core/models/address-validation.model';
import type { Address } from '../../core/models/address.model';

@Component({
  standalone: true,
  selector: 'app-address-validation-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ModalComponent, ButtonComponent, TranslateModule],
  templateUrl: './address-validation-dialog.component.html',
  styleUrl: './address-validation-dialog.component.scss',
})
export class AddressValidationDialogComponent {
  @Input() prompt: AddressValidationOutcome | null = null;
  @Output() readonly choice = new EventEmitter<AddressValidationChoice>();

  @ViewChild('validationModal') private validationModal?: ModalComponent;

  readonly choices = AddressValidationChoice;
  private choiceOnClose: AddressValidationChoice | null = null;

  get suggestionPrompt(): Extract<
    AddressValidationOutcome,
    { kind: AddressValidationOutcomeKind.Suggestion }
  > | null {
    return this.prompt?.kind === AddressValidationOutcomeKind.Suggestion ? this.prompt : null;
  }

  get hardValidationPrompt(): Extract<
    AddressValidationOutcome,
    { kind: AddressValidationOutcomeKind.HardValidation }
  > | null {
    return this.prompt?.kind === AddressValidationOutcomeKind.HardValidation ? this.prompt : null;
  }

  get unavailablePrompt(): Extract<
    AddressValidationOutcome,
    { kind: AddressValidationOutcomeKind.SystemUnavailable }
  > | null {
    return this.prompt?.kind === AddressValidationOutcomeKind.SystemUnavailable
      ? this.prompt
      : null;
  }

  get modalTitleKey(): string {
    if (this.suggestionPrompt) return 'addressValidationSuggestionTitle';
    if (this.unavailablePrompt) return 'addressValidationUnavailableTitle';
    return 'addressValidationHardTitle';
  }

  ngOnChanges(): void {
    if (this.prompt) {
      queueMicrotask(() => this.validationModal?.open());
    }
  }

  addressText(address: Address): string {
    const street = [address.streetNumber, address.streetName].filter(Boolean).join(' ');
    const unit = [address.unitType, address.unitNumber].filter(Boolean).join(' ');
    const region = address.province || address.state || address.region;
    const postalCode = address.canadianPostalCode || address.usZipCode;
    return [street, unit, address.city, region, postalCode].filter(Boolean).join(', ');
  }

  deliveryMethodKey(value?: string): string {
    return DELIVERY_METHODS.find(method => method.value === value)?.key ?? value ?? '';
  }

  installationTypeKey(value?: string): string {
    return INSTALLATION_TYPES.find(type => type.value === value)?.key ?? value ?? '';
  }

  select(choice: AddressValidationChoice): void {
    this.choiceOnClose = choice;
    this.validationModal?.close();
    if (!this.validationModal) {
      this.choice.emit(choice);
      this.choiceOnClose = null;
    }
  }

  onModalClosed(): void {
    this.choice.emit(this.choiceOnClose ?? AddressValidationChoice.Cancel);
    this.choiceOnClose = null;
  }
}


//इसमें सिर्फ़ दो चीज़ें नई हैं: unavailablePrompt getter, और modalTitleKey में unavailable वाली एक लाइन। बाकी सब 
// वैसा ही है जैसा पहले था। फिर भी paste करने के बाद अपनी फ़ाइल से एक बार मिला लीजिए, क्योंकि ये मैंने स्क्रीनशॉट से पढ़कर लिखा है।


//फ़ाइल 4: components/address-validation-dialog/address-validation-dialog.component.html

//पूरी फ़ाइल, लाइन 1 से 96, इससे बदल दीजिए:


<aba-modal
#validationModal
id="address-validation-dialog"
[showModal]="!!prompt"
[modalTitle]="modalTitleKey | translate"
(modalClosed)="onModalClosed()"
>
<div modalContent>
  @if (suggestionPrompt; as prompt) {
    <div class="address-comparison">
      <div class="address-comparison__address">
        <p class="body-2 address-comparison__heading">
          {{ 'addressValidationSuggested' | translate: { address: '' } }}
        </p>
        <p class="body-2 address-comparison__value">{{ addressText(prompt.suggestedAddress) }}</p>
        <ng-container
          *ngTemplateOutlet="deliveryAndInstallation; context: { $implicit: prompt.suggestedAddress }"
        ></ng-container>
      </div>
      <div class="address-comparison__address">
        <p class="body-2 address-comparison__heading">
          {{ 'addressValidationEntered' | translate: { address: '' } }}
        </p>
        <p class="body-2 address-comparison__value">{{ addressText(prompt.address) }}</p>
        <ng-container
          *ngTemplateOutlet="deliveryAndInstallation; context: { $implicit: prompt.address }"
        ></ng-container>
      </div>
    </div>
    <p class="body-2 address-comparison__message">
      {{ 'addressValidationSuggestionMessage' | translate }}
    </p>
  } @else if (unavailablePrompt) {
    <p class="body-2">{{ 'addressValidationUnavailableLine2' | translate }}</p>
    <p class="body-2">{{ 'addressValidationUnavailableLine3' | translate }}</p>
  } @else {
    @if (hardValidationPrompt; as hardPrompt) {
      @if (hardPrompt.reason) {
        <p class="body-2">{{ hardPrompt.reason | translate }}</p>
      }
      <p class="body-2">{{ 'addressValidationHardReview' | translate }}</p>
    }
  }
</div>
<ng-container modalFooter>
  @if (suggestionPrompt) {
    <aba-button
      type="tertiary"
      buttonSize="small"
      [label]="'addressValidationUseMyAddress' | translate"
      (btnClick)="select(choices.UseMyAddress)"
    ></aba-button>
    <aba-button
      type="primary"
      [label]="'addressValidationUseSuggested' | translate"
      (btnClick)="select(choices.UseSuggested)"
    ></aba-button>
  } @else if (unavailablePrompt) {
    <aba-button
      type="tertiary"
      buttonSize="small"
      [label]="'addressValidationCancel' | translate"
      (btnClick)="select(choices.Cancel)"
    ></aba-button>
    <aba-button
      type="primary"
      [label]="'addressValidationContinue' | translate"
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
</ng-container>
</aba-modal>

<ng-template #deliveryAndInstallation let-address>
<div class="address-comparison__details">
  @if (address.deliveryMethod) {
    <p class="body-2">
      {{ 'deliveryMethod' | translate }}: {{ deliveryMethodKey(address.deliveryMethod) | translate }}
    </p>
  }
  @if (address.deliveryDetails) {
    <p class="body-2">{{ 'deliveryDetails' | translate }}: {{ address.deliveryDetails }}</p>
  }
  @if (address.installationType) {
    <p class="body-2">
      {{ 'installationType' | translate }}: {{ installationTypeKey(address.installationType) | translate }}
    </p>
  }
  @if (address.installationIdentifier) {
    <p class="body-2">{{ 'installationDetails' | translate }}: {{ address.installationIdentifier }}</p>
  }
  @if (address.installationName) {
    <p class="body-2">{{ 'installationName' | translate }}: {{ address.installationName }}</p>
  }
</div>
</ng-template>


//इसमें बदला सिर्फ़ इतना है। Hard वाले हिस्से में अब API का मैसेज नहीं, reasonCode वाली लाइन translate होकर दिखेगी। 
// पुराना unknownReason template हटा दिया है। और unavailable के लिए नया content और Cancel/Continue वाले बटन जुड़ गए हैं।


//फ़ाइल 5: en.json

//"addressValidationHardReason": "{{reason}}", वाली लाइन (लगभग लाइन 62) के ठीक नीचे ये जोड़िए:


"addressValidationReasonZ": "The postal code and city combination wasn’t found in the CP database.",
"addressValidationReasonD": "Apartment number missing or not found in CP database an apartment level match is required.",
"addressValidationReasonH": "House number not found on street.",
"addressValidationReasonB": "Insufficient or blank address information.",
"addressValidationReasonP": "Lockbox/bag/PO box range not found.",
"addressValidationReasonM": "Multiple matches were found.",
"addressValidationReasonR": "Route service identifier not found.",
"addressValidationUnavailableTitle": "The Postal Management system is unavailable at this time.",
"addressValidationUnavailableLine2": "The address cannot be validated.",
"addressValidationUnavailableLine3": "Please review and make the required changes.",
"addressValidationContinue": "Continue",
"addressValidationCancel": "Cancel",


//फ़ाइल 6: fr.json

//यहाँ भी "addressValidationHardReason" वाली लाइन के ठीक नीचे ये जोड़िए:


"addressValidationReasonZ": "La combinaison du code postal et de la ville est introuvable dans la base de données de Postes Canada.",
"addressValidationReasonD": "Numéro d'appartement manquant ou introuvable dans la base de données de Postes Canada. Numéro d'appartement valide requis.",
"addressValidationReasonH": "Numéro introuvable sur la rue.",
"addressValidationReasonB": "Renseignements insuffisants ou manquants.",
"addressValidationReasonP": "Série de sacs ou de cases postales introuvable.",
"addressValidationReasonM": "Plusieurs occurrences ont été trouvées.",
"addressValidationReasonR": "Code de mode de livraison introuvable.",
"addressValidationUnavailableTitle": "Le système de gestion du courrier n'est pas disponible à l'heure actuelle.",
"addressValidationUnavailableLine2": "L'adresse ne peut pas être validée.",
"addressValidationUnavailableLine3": "Vérifiez l'adresse auprès du client avant de l'utiliser.",
"addressValidationContinue": "Continuer",
"addressValidationCancel": "Annuler",


//दोनों json में ध्यान रखिए कि हर लाइन के आख़िर में comma हो। बस सबसे आख़िरी key के बाद comma नहीं होना चाहिए, वरना json टूट जाएगा।



//// fr.json changes

"L'adresse entrée n'est pas conforme aux normes de Postes Canada"


Continue के लिए: "CONTINUER"

Cancel के लिए: "ANNULER"

//यही जगह है। लाइन 751 पर, यानी 750 वाले "}" के ठीक बाद और 752 वाले "return of(" से पहले, ये block डालिए:

if (outcome.kind === AddressValidationOutcomeKind.SystemUnavailable) {
  return of(choice === AddressValidationChoice.Continue ? outcome.address : null);
}

