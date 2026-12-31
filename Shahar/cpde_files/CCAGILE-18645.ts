// Exact Fixes to Apply
//1. src/app/core/stores/address.store.ts

// Add optional params to setAddressStatusError (lines 161–163) so 
// address errors can pass correlationId into setEntityStatus (which already supports it):

setAddressStatusError(
    message: string,
    id: AddressType | '*' = '*',
    params?: Record<string, string>,
  ) {
    setEntityStatus(store, StatusEntity.Address, AddressStatusState.Error, id, message, params);
  }

  
  // 2. src/app/core/utils/party-v2.util.ts

// Add a small helper right below describeApiError to pull a correlation/transaction ID 
// from either Angular's HttpErrorResponse (err.error), the generated ApiError (err.body), 
// or HTTP headers (if present), without changing how describeApiError formats strings:


const CORRELATION_ID_KEYS = [
    'correlationId',
    'correlationID',
    'transactionId',
    'x-correlation-id',
  ] as const;
  
  export function extractCorrelationId(err: unknown): string | undefined {
    if (!err || typeof err !== 'object') {
      return undefined;
    }
  
    const httpErr = err as {
      headers?: { get?: (name: string) => string | null };
      error?: unknown;
      body?: unknown;
    };
  
    for (const key of CORRELATION_ID_KEYS) {
      const headerVal = httpErr.headers?.get?.(key);
      if (headerVal?.trim()) {
        return headerVal.trim();
      }
    }
  
    const body = (httpErr.error ?? httpErr.body) as Record<string, unknown> | undefined;
    if (body && typeof body === 'object') {
      for (const key of CORRELATION_ID_KEYS) {
        const value = body[key];
        if (typeof value === 'string' && value.trim()) {
          return value.trim();
        }
        if (typeof value === 'number') {
          return String(value);
        }
      }
    }
  
    return undefined;
  }

  
  // 3. src/app/core/facades/contact.facade.ts
// Import extractCorrelationId alongside describeApiError from '../utils/party-v2.util'.
// In updateParty (lines 596–603), keep the raw err as { cause: err } when re-throwing 
// (same pattern address.facade.ts already uses in validateAddress line 1117) so saveContacts can inspect it:

catchError(err =>
    throwError(
      () =>
        new Error(
          `updatePartyUsingPost failed (partyId=${body.partyId}, partyType=${body.partyType}): ${describeApiError(err)}`,
          { cause: err },
        ),
    ),
  ),

  
// In saveContacts catchError (lines 193–198), branch for duplicate-device conflicts and pass { correlationId } to setStatusError:

const rawErr = (err as { cause?: unknown })?.cause ?? err;
const details = describeApiError(rawErr).toLowerCase();
const isDuplicateDevice =
  details.includes('duplicate') && details.includes('device');

const correlationId = extractCorrelationId(rawErr);
const message = isDuplicateDevice
  ? StatusMessageKey.PhoneDuplicateDevice
  : StatusMessageKey.ContactUpdateFailed;

this.setTerminalStatus(entities, status =>
  this.statusStore.setStatusError(
    status,
    message,
    '*',
    correlationId ? { correlationId } : undefined,
  ),
);
return throwError(() => err);


// Email deletion key in saveContacts (lines 180–185): When changes.emails only 
// tombstones existing emails (all supplied entries have blank emailAddress and no phone
//  changes were passed), emit StatusMessageKey.EmailDeleted instead of EmailUpdated


const isEmailOnlyDelete =
  !changes.phones &&
  !!changes.emails?.length &&
  changes.emails.every(entry => !entry.emailAddress.trim());

const messageKey = isEmailOnlyDelete
  ? StatusMessageKey.EmailDeleted
  : ContactFacade.successMessageKeyFor(entities);



/// 4. src/app/core/facades/address.facade.ts
// Import extractCorrelationId alongside describeApiError from '../utils/party-v2.util'.
// In updatePartyAddresses (lines 965–973), preserve { cause: err } on the thrown Error (matching contact.facade.ts).
// In each save/delete catchError (createAddressAfterValidation line 508, updateAddressAfterValidation 
// line 637, setAddressValidity line 718, removeAddress line 788), extract correlationId and pass it as the 
// 3rd arg to setAddressStatusError:

const rawErr = (err as { cause?: unknown })?.cause ?? err;
const correlationId = extractCorrelationId(rawErr);
this.addressStore.setAddressStatusError(
  `Unable to update address: ${describeApiError(err)}`,
  addressType,
  correlationId ? { correlationId } : undefined,
);


/// 5. src/asset/i18n/fr.json

// Remove the trailing period on line 382 so it matches en.json line 380:

"ioNotificationErrorHeading": "Nous ne sommes pas en mesure de mettre à jour votre adresse",


// Here are the exact line-level changes for src/app/core/facades/contact.facade.ts, 
// anchored to the line numbers in the screenshots you shared.


// 1. Import extractCorrelationId (around lines 14–24)

//In the import block from '../utils/party-v2.util', add extractCorrelationId right next to describeApiError:

import {
    buildRetrieveRequestBody,
    configurePartyV2Client,
    describeApiError,
 +  extractCorrelationId,
    EnumPartyIdType,

    
// 2. Email-deletion success key in saveContacts (lines 180–185)

// Replace the messageKey assignment inside the tap block so email-only tombstones emit 
// StatusMessageKey.EmailDeleted instead of EmailUpdated


tap(() => {
    -        const messageKey = ContactFacade.successMessageKeyFor(entities);
    +        const isEmailOnlyDelete =
    +          !changes.phones &&
    +          !!changes.emails?.length &&
    +          changes.emails.every(entry => !entry.emailAddress.trim());
    +
    +        const messageKey = isEmailOnlyDelete
    +          ? StatusMessageKey.EmailDeleted
    +          : ContactFacade.successMessageKeyFor(entities);
             this.setTerminalStatus(entities, status =>
               this.statusStore.setStatus(status, AddressStatusState.Saved, '*', messageKey),
             );
             void this.addressInvalidation.publish();
           }),

// 3. Duplicate-device detection & correlationId params in saveContacts catchError 
// (lines 193–198)

// Replace the error handling inside catchError so it preserves the underlying error/correlation
//  ID and checks for duplicate-device conflicts


catchError(err => {
    // The banner would name a save the user has already navigated away
    // from, against a customer who is no longer on screen.
    if (!this.isCurrentGeneration(generation)) {
      return EMPTY;
    }
-          const message = StatusMessageKey.ContactUpdateFailed;
+          const rawErr = (err as { cause?: unknown })?.cause ?? err;
+          const details = describeApiError(rawErr).toLowerCase();
+          const isDuplicateDevice =
+            details.includes('duplicate') && details.includes('device');
+
+          const correlationId = extractCorrelationId(rawErr);
+          const message = isDuplicateDevice
+            ? StatusMessageKey.PhoneDuplicateDevice
+            : StatusMessageKey.ContactUpdateFailed;
    this.setTerminalStatus(entities, status =>
-            this.statusStore.setStatusError(status, message),
+            this.statusStore.setStatusError(
+              status,
+              message,
+              '*',
+              correlationId ? { correlationId } : undefined,
+            ),
    );
    return throwError(() => err);
  }),


// 4. Preserve { cause: err } in updateParty (lines 596–603)

// Keep the original error attached as cause when re-throwing so saveContacts can 
// inspect headers/body/codes for extractCorrelationId and duplicate-device matching:


catchError(err =>
    throwError(
      () =>
        new Error(
          `updatePartyUsingPost failed (partyId=${body.partyId}, partyType=${body.partyType}): ${describeApiError(err)}`,
+              { cause: err },
        ),
    ),
  ),




// Here are the exact line-level changes for src/app/core/facades/address.facade.ts, anchored to the line numbers in the screenshots you shared.

//1. Import extractCorrelationId (lines 56–65)

//Add extractCorrelationId right next to describeApiError in the import from '../utils/party-v2.util':


import {
    buildRetrieveRequestBody,
    configurePartyV2Client,
    describeApiError,
 +  extractCorrelationId,
    normalizePartyType,

    
// 2. createAddressAfterValidation catchError (lines 507–513)
//Extract correlationId from the underlying cause (if present) and pass it as
//  the 3rd arg to setAddressStatusError, keeping the existing Unable to save address: message:


catchError(err => {
    if (isSupersededRetrieve(err)) {
      return this.abandonOperation(domainAddress.addressType);
    }
-        this.addressStore.setAddressStatusError(
-          `Unable to save address: ${describeApiError(err)}`,
-          domainAddress.addressType,
-        );
+        const rawErr = (err as { cause?: unknown })?.cause ?? err;
+        const correlationId = extractCorrelationId(rawErr);
+        this.addressStore.setAddressStatusError(
+          `Unable to save address: ${describeApiError(err)}`,
+          domainAddress.addressType,
+          correlationId ? { correlationId } : undefined,
+        );
    return throwError(() => err);
  }),



// 3. updateAddressAfterValidation catchError (lines 636–642)
// Same pattern using addressType:


catchError(err => {
    if (isSupersededRetrieve(err)) {
      return this.abandonOperation(addressType);
    }
-        this.addressStore.setAddressStatusError(
-          `Unable to update address: ${describeApiError(err)}`,
-          addressType,
-        );
+        const rawErr = (err as { cause?: unknown })?.cause ?? err;
+        const correlationId = extractCorrelationId(rawErr);
+        this.addressStore.setAddressStatusError(
+          `Unable to update address: ${describeApiError(err)}`,
+          addressType,
+          correlationId ? { correlationId } : undefined,
+        );
    return throwError(() => err);
  }),


  // 4. setAddressValidity catchError (lines 717–723)
//Same pattern using addressType:


catchError(err => {
    if (isSupersededRetrieve(err)) {
      return this.abandonOperation(addressType);
    }
-        this.addressStore.setAddressStatusError(
-          `Unable to update address validity: ${describeApiError(err)}`,
-          addressType,
-        );
+        const rawErr = (err as { cause?: unknown })?.cause ?? err;
+        const correlationId = extractCorrelationId(rawErr);
+        this.addressStore.setAddressStatusError(
+          `Unable to update address validity: ${describeApiError(err)}`,
+          addressType,
+          correlationId ? { correlationId } : undefined,
+        );
    return throwError(() => err);
  }),


// 5. removeAddress catchError (lines 787–793)

// Same pattern using addressType:

catchError(err => {
    if (isSupersededRetrieve(err)) {
      this.addressStore.setAddressStatus(null, addressType);
      return;
    }
-        this.addressStore.setAddressStatusError(
-          `Unable to delete address: ${describeApiError(err)}`,
-          addressType,
-        );
+        const rawErr = (err as { cause?: unknown })?.cause ?? err;
+        const correlationId = extractCorrelationId(rawErr);
+        this.addressStore.setAddressStatusError(
+          `Unable to delete address: ${describeApiError(err)}`,
+          addressType,
+          correlationId ? { correlationId } : undefined,
+        );
  }),



// 6. Preserve { cause: err } in updatePartyAddresses (lines 965–974)

//Attach { cause: err } when re-throwing so rawErr above recovers the original HttpErrorResponse / ApiError:

catchError(err => {
    const details = describeApiError(err);
    return throwError(
      () =>
        new Error(
          `updatePartyUsingPost failed (partyId=${body.partyId}, partyType=${body.partyType}): ${details}`,
+              { cause: err },
        ),
    );
  }),


  //// testing


  // fixes

  // Exact Fixes in src/app/core/facades/contact.facade.spec.ts
// Line 320 (records an error when the update fails):

- expect(facade.getError()).toContain('boom');
+ expect(facade.getError()).toContain(StatusMessageKey.ContactUpdateFailed);


// Line 333 (fails the save when the update answers 200 with success=false):

- expect(facade.getError()).toContain('unsuccessful response');
+ expect(facade.getError()).toContain(StatusMessageKey.ContactUpdateFailed);


pnpm test -- contact.facade.spec.ts


  pnpm test -- contact.facade.spec.ts address.facade.spec.ts shared-notifications.component.spec.ts


  pnpm exec jest src/app/core/facades/contact.facade.spec.ts src/app/core/facades/address.facade.spec.ts src/app/components/shared-notifications/shared-notifications.component.spec.ts




  // Exact Changes Needed in src/asset/i18n/fr.json

  - "phoneUpdatedSuccess": "Votre numéro de téléphone a bien été mis à jour à {{phone}}.",
+ "phoneUpdatedSuccess": "Votre numéro de téléphone a bien été mis à jour : {{phone}}.",


- "contactUpdateFailedBody": "Nous n'avons pas pu enregistrer les modifications. Si le problème persiste, mettez à jour les coordonnées dans l'Explorateur des besoins.",
+ "contactUpdateFailedBody": "Nous n'avons pas pu enregistrer les modifications. Si le problème persiste, mettez à jour les coordonnées dans l'Explorateur des besoins. Code de corrélation : {{correlationId}}",


- "ioNotificationErrorHeading": "Nous ne sommes pas en mesure de mettre à jour votre adresse.",
- "ioNotificationErrorBody": "Nous n'avons pas pu enregistrer votre adresse. Veuillez passer en revue les renseignements sur l'adresse et réessayer.",
- "ioNotificationSuccessHeading": "fr-Request completed successfully.",
- "ioNotificationSuccessBody": "fr-Your changes have been saved.",
+ "ioNotificationErrorHeading": "Nous ne sommes pas en mesure de mettre à jour votre adresse",
+ "ioNotificationErrorBody": "Nous n'avons pas pu enregistrer votre adresse. Veuillez passer en revue les renseignements sur l'adresse et réessayer. Code de corrélation : {{correlationId}}",
+ "ioNotificationSuccessHeading": "Demande terminée avec succès.",
+ "ioNotificationSuccessBody": "Vos modifications ont été enregistrées.",



- "phoneUpdatedSuccess": "Votre numéro de téléphone a bien été mis à jour à {{phone}}.",
+ "phoneUpdatedSuccess": "Votre numéro de téléphone a bien été mis à jour : {{phone}}.",



- "contactUpdateFailedBody": "Nous n'avons pas pu enregistrer les modifications. Si le problème persiste, mettez à jour les coordonnées dans l'Explorateur des besoins.",
+ "contactUpdateFailedBody": "Nous n'avons pas pu enregistrer les modifications. Si le problème persiste, mettez à jour les coordonnées dans l'Explorateur des besoins. Code de corrélation : {{correlationId}}",



- "ioNotificationErrorHeading": "Nous ne sommes pas en mesure de mettre à jour votre adresse.",
- "ioNotificationErrorBody": "Nous n'avons pas pu enregistrer votre adresse. Veuillez passer en revue les renseignements sur l'adresse et réessayer.",
- "ioNotificationSuccessHeading": "fr-Request completed successfully.",
- "ioNotificationSuccessBody": "fr-Your changes have been saved.",
+ "ioNotificationErrorHeading": "Nous ne sommes pas en mesure de mettre à jour votre adresse",
+ "ioNotificationErrorBody": "Nous n'avons pas pu enregistrer votre adresse. Veuillez passer en revue les renseignements sur l'adresse et réessayer. Code de corrélation : {{correlationId}}",
+ "ioNotificationSuccessHeading": "Demande terminée avec succès.",
+ "ioNotificationSuccessBody": "Vos modifications ont été enregistrées.",


/// 1. src/app/core/stores/address.store.ts (lines 153–155)
//setAddressStatus currently only takes (state, id, message?) — 
// it does not accept params, even though setEntityStatus (line 30) already supports params?:

- setAddressStatus(state: AddressStatusState | null, id: AddressType | '*' = '*', message?: string) {
    -   setEntityStatus(store, StatusEntity.Address, state, id, message);
    - }
    + setAddressStatus(
    +   state: AddressStatusState | null,
    +   id: AddressType | '*' = '*',
    +   message?: string,
    +   params?: Record<string, string>,
    + ) {
    +   setEntityStatus(store, StatusEntity.Address, state, id, message, params);
    + }


// 2. src/app/core/facades/address.facade.ts (updateAddressAfterValidation, lines 617–628)
// Currently it emits StatusMessageKey.BusinessAddressUpdated without passing { address } 
// in params. Pass the saved/formatted address as the 4th argument so {{address}} 
// interpolates instead of rendering empty or falling back:

tap(() => {
    this.dropEndDatedAddresses(endDateAddressTypes);
    this.addressStore.clearStagedAddress();
    const messageKey =
      addressType === ADDRESS_TYPE_BUSINESS
        ? StatusMessageKey.BusinessAddressUpdated
        : StatusMessageKey.AddressUpdated;
+        const savedAddress = this.getAddress(addressType) ?? updated;
+        const formattedAddress = [
+          savedAddress.streetNumber,
+          savedAddress.streetName,
+          savedAddress.city,
+          savedAddress.province || savedAddress.state,
+          savedAddress.canadianPostalCode || savedAddress.usZipCode || savedAddress.internationalPostalCode,
+        ]
+          .filter(Boolean)
+          .join(' ');
    this.addressStore.setAddressStatus(
      AddressStatusState.Saved,
      addressType,
      messageKey,
+          { address: formattedAddress },
    );
    void this.addressInvalidation.publish();
  }),


  // Exact Fix in src/app/pages/business-address/business-address.component.ts
//Replace afterSaveSuccess() (lines 63–70) so it emits StatusMessageKey.BusinessAddressUpdated 
// with the formatted { address } param:

protected override afterSaveSuccess(): void {
    this.addressStore.setAddressStatus(null, ADDRESS_TYPE_BUSINESS);
+    const saved = this.addressStore.getBusinessAddress();
+    const formattedAddress = saved
+      ? [
+          saved.streetNumber,
+          saved.streetName,
+          saved.city,
+          saved.province || saved.state,
+          saved.canadianPostalCode || saved.usZipCode || saved.internationalPostalCode,
+        ]
+          .filter(Boolean)
+          .join(' ')
+      : '';
    this.addressStore.setStatusSuccess(
      StatusEntity.Account,
-      this.pageMode === 'newAddress' ? StatusMessageKey.AddressSaved : StatusMessageKey.AddressUpdated,
+      this.pageMode === 'newAddress'
+        ? StatusMessageKey.AddressSaved
+        : StatusMessageKey.BusinessAddressUpdated,
      'businessAddressUpdate',
+      formattedAddress ? { address: formattedAddress } : undefined,
    );
  }


  "businessAddressUpdatedSuccess": "Votre adresse d’entreprise a bien été mise à jour à {{address}}.",

  "contactUpdateFailedBody": "Nous n'avons pas pu enregistrer les modifications. Si le problème persiste, mettez à jour les coordonnées dans l'Explorateur des besoins. Code de corrélation : {{correlationId}}",



  pnpm test contact.facade.spec.ts

  pnpm test address.facade.spec.ts




================================================================================================
// lates below

  Actual UI: "Request completed successfully." / "Contact information has been updated"
Expected (AC 3 — phone-only update): "Your phone number has been successfully updated to {{phone}}." (using phoneUpdatedSuccess from en.json line 320)

const changedEmails = this.collectChangedEmails(emailInputs);

this.contactFacade
  .saveContacts(
    {
      emails: this.collectEmailInputs(),
      phones: phoneInputs,
    },
    context,
  )


  // customer-section.component.ts
  this.contactFacade
  .saveContacts(
    {
-        emails: this.collectEmailInputs(),
+        ...(changedEmails.length > 0 ? { emails: this.collectEmailInputs() } : {}),
      phones: phoneInputs,
    },
    context,
  )

// Exact Fix in src/app/pages/business-address/business-address.component.spec.ts
// Update lines 96–99 to expect StatusMessageKey.BusinessAddressUpdated and params when mode === 'editAddress':


expect(store.getStatus(StatusEntity.Account, 'businessAddressUpdate')).toEqual({
    state: AddressStatusState.Saved,
-    message: mode === 'newAddress' ? StatusMessageKey.AddressSaved : StatusMessageKey.AddressUpdated,
+    ...(mode === 'newAddress'
+      ? { message: StatusMessageKey.AddressSaved }
+      : {
+          message: StatusMessageKey.BusinessAddressUpdated,
+          params: { address: '1 Main St Toronto ON M5H2N2' },
+        }),
  });


  //////////


  expect(banner?.componentInstance.body).toBe(
    -    mode === 'newAddress' ? StatusMessageKey.AddressSaved : StatusMessageKey.AddressUpdated,
    +    mode === 'newAddress' ? StatusMessageKey.AddressSaved : StatusMessageKey.BusinessAddressUpdated,
       );
    


  //// test

  pnpm test -- business-address.component.spec.ts

  pnpm test -- customer-section.component.spec.ts


  /////

  pnpm test -- customer-section.component.spec.ts --verbose 2>&1 | grep -E "●|FAIL"

  pnpm test -- customer-section.component.spec.ts -t "hydrates business emails|preserves the Home email edit"


