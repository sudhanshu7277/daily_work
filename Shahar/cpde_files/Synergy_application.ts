// Here are the exact changes for account-section.component.ts (keeping account-section.component.html 
// as you already updated it with [ariaLabelClose]="'close' | translate" on all 5 <aba-modal> tags).

// 1. Add the helper method at the bottom of AccountSectionComponent (after phoneNumberAreaCodePrefix, ~line 956)

private syncModalCloseTitle(modal?: ModalComponent): void {
  queueMicrotask(() => {
    const closeBtn =
      modal?.modalContainerEl?.nativeElement.querySelector<HTMLElement>(
        'button[aria-label], .modal-close, [class*="close"]',
      );
    if (closeBtn) {
      closeBtn.title = this.translate.instant('close');
    }
  });
}



// 2. Call this.syncModalCloseTitle(...) in each of the 5 .open() methods

// openPendingChanges (lines 370–373):

openPendingChanges(acc: AccountViewModel): void {
  this.pendingChangesAccount = acc;
  this.pendingChangesModal?.open();
  this.syncModalCloseTitle(this.pendingChangesModal);
}



// openAddressValidityModal (lines 628–637):

openAddressValidityModal(acc: AccountViewModel, column: AccountAddressColumn): void {
  const target = this.validityTarget(acc, column);
  this.closeAddressMenu();
  if (!target) {
    return;
  }

  this.pendingValidity = { acc, ...target, invalid: target.address.isValid };
  this.addressValidityModal?.open();
  this.syncModalCloseTitle(this.addressValidityModal);
}


// openDeleteMailingAddressModal (lines 819–822):

openDeleteMailingAddressModal(acc: AccountViewModel): void {
  this.mailingAddressToDelete = acc;
  this.deleteMailingAddressModal?.open();
  this.syncModalCloseTitle(this.deleteMailingAddressModal);
}


// openDeleteAccountAddressModal (lines 861–864):

openDeleteAccountAddressModal(acc: AccountViewModel): void {
  this.accountAddressToDelete = acc;
  this.deleteAccountAddressModal?.open();
  this.syncModalCloseTitle(this.deleteAccountAddressModal);
}


// openDeletePhoneModal (lines 897–900):

openDeletePhoneModal(acc: AccountViewModel): void {
  this.phoneToDelete = acc;
  this.deletePhoneModal?.open();
  this.syncModalCloseTitle(this.deletePhoneModal);
}



// Both .open() call sites are right there in address-cards.component.ts—openValidityModal() at line 255 and openDeleteModal() at line 280.

// Exact Changes for address-cards.component.ts
// Import syncModalCloseTitle (near the top of the file alongside your other imports):

import { syncModalCloseTitle } from '../../core/utils/modal-close-title.util';



//Update openValidityModal() (lines 249–256):

openValidityModal(): void {
  this.closeMenu();
  if (this.isMarkingInvalid) {
    this.validityModalOpened.emit();
  }
  this.validityModal?.open();
  syncModalCloseTitle(this.validityModal, this.translate);
}


// Update openDeleteModal() (lines 279–282):

openDeleteModal(): void {
  this.deleteModal?.open();
  syncModalCloseTitle(this.deleteModal, this.translate);
}


// address-page-base.component

// Exact Changes for address-page-base.component.ts
// Inject TranslateService and import syncModalCloseTitle:

import { Component, EventEmitter, Input, Output, ViewChild, inject } from '@angular/core';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { syncModalCloseTitle } from '../../core/utils/modal-close-title.util';



// Sync the close title inside unsavedChangesModalRef (lines 49–54):

private readonly translate = inject(TranslateService);

@ViewChild('unsavedChangesModal')
set unsavedChangesModalRef(modal: ModalComponent | undefined) {
  if (modal) {
    syncModalCloseTitle(modal, this.translate);
    this.unsavedModalReady.emit(modal);
  }
}


// Create src/app/core/utils/modal-close-title.util.ts (if you haven't already):

import { TranslateService } from '@ngx-translate/core';
import type { ModalComponent } from '@abacus/ng';

export function syncModalCloseTitle(
  modal: ModalComponent | null | undefined,
  translate: TranslateService,
  key = 'close',
): void {
  queueMicrotask(() => {
    const closeBtn =
      modal?.modalContainerEl?.nativeElement.querySelector<HTMLElement>(
        'button[aria-label], .modal-close, [class*="close"]',
      );
    if (closeBtn) {
      closeBtn.title = translate.instant(key);
    }
  });
}



// Exact Changes for country-radio-group.component.ts
// Add TranslateService and syncModalCloseTitle imports:

import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { syncModalCloseTitle } from '../../core/utils/modal-close-title.util';


// Inject TranslateService inside CountryRadioGroupComponent:

private readonly translate = inject(TranslateService);


//Sync the close title right after .open() in holdCountrySwitch (lines 75–78):

this.pendingCountryRadio = radio;
this.isCountrySwitchModalOpen.set(true);
this.countrySwitchModal?.open();
syncModalCloseTitle(this.countrySwitchModal, this.translate);


// customer-section.component


Exact Wrap-Up for customer-section.component.ts
Imports: Add TranslateService from @ngx-translate/core and syncModalCloseTitle from ../../core/utils/modal-close-title.util.
Injection: Add private readonly translate = inject(TranslateService); inside CustomerSectionComponent.
Call site (onPhoneTabChange): Call syncModalCloseTitle(this.unsavedChangesModal, this.translate); right after this.unsavedChangesModal?.open().


// Cleanest Way to Cover Both in CustomerSectionComponent
// Keep the onPhoneTabChange call for #unsavedChangesModal:

this.unsavedChangesModal?.open();
syncModalCloseTitle(this.unsavedChangesModal, this.translate);



// Check customer-section.component.html for the second <aba-modal>'s template reference variable 
// (for example, #caslModal or whatever name it uses—and make sure it also has [ariaLabelClose]="'close' | translate").
// Add the matching @ViewChild inside CustomerSectionComponent (if it actually has a template ref):

@ViewChild('caslModal') caslModal?: ModalComponent;


// If you keep the effect(), guard the call with optional chaining 
// (this.caslModal) and pass the injector if needed when running outside a 
// reactive context (inside constructor() it already has one):


effect(() => {
  if (this.caslEmails().length > 0) {
    syncModalCloseTitle(this.caslModal, this.translate);
  }
});



// Here are the exact TypeScript changes for phone-section.component.ts:

/// 1. Import TranslateService and syncModalCloseTitle

// Add TranslateService to the @ngx-translate/core import (line 92 currently only imports TranslateModule) 
// and import syncModalCloseTitle:


import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { syncModalCloseTitle } from '../../core/utils/modal-close-title.util';



// 2. Inject TranslateService inside PhoneSectionComponent

/// Place it alongside addressService (around line 123):


private readonly translate = inject(TranslateService);


// 3. Sync both modals right after .open()
// removePhone (lines 416–420 — #deletePhoneModal):


removePhone(index: number) {
  this.deletePhoneIndex = index;
  this.openMenuIndex = null;
  this.deletePhoneModal.open();
  syncModalCloseTitle(this.deletePhoneModal, this.translate);
}



// markInvalid (lines 479–485 — #markInvalidModal):

markInvalid(index: number) {
  const isInvalid = !!this.activePhones.controls[index]?.get('isInvalid')?.value;
  this.markInvalidMode = isInvalid ? 'markValid' : 'markInvalid';
  this.markInvalidIndex = index;
  this.openMenuIndex = null;
  this.markInvalidModal.open();
  syncModalCloseTitle(this.markInvalidModal, this.translate);
}



// account-phone-number.component.html already has [ariaLabelClose]="'close' |
//  translate" properly bound on #unsavedChangesModal (line 209).


/// 1. Import TranslateService and syncModalCloseTitle
// Update your @ngx-translate/core import to include TranslateService, and import the shared utility:


import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { syncModalCloseTitle } from '../../core/utils/modal-close-title.util';


// 2. Inject TranslateService inside AccountPhoneNumberComponent
// Place it alongside your other inject(...) calls (lines 133–139):

private readonly translate = inject(TranslateService);


// 3. Sync #unsavedChangesModal in canDeactivate() (lines 311–317)
//Add the call right after this.unsavedChangesModal.open():


canDeactivate(): boolean | Observable<boolean> {
  if (!this.hasUnsavedChanges()) return true;
  if (!this.unsavedChangesModal) return true; // modal not mounted - allow navigation
  this.deactivateSubject = new Subject<boolean>();
  this.unsavedChangesModal.open();
  syncModalCloseTitle(this.unsavedChangesModal, this.translate);
  return this.deactivateSubject.asObservable();
}




//  contact-info.component.html

// 1. Import TranslateService and syncModalCloseTitle
// Add TranslateService to the @ngx-translate/core import and import the shared utility:


import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { syncModalCloseTitle } from '../../core/utils/modal-close-title.util';


// 2. Inject TranslateService inside ContactInfoComponent
// Place it alongside hostBridge (around line 17):


private readonly translate = inject(TranslateService);



// 3. Sync #classicViewModal in openClassicViewConfirmation() (lines 23–25)
//Call syncModalCloseTitle right after this.classicViewModal?.open():

openClassicViewConfirmation(): void {
  if (!this.classicView()) {
    this.classicViewModal?.open();
    syncModalCloseTitle(this.classicViewModal, this.translate);
  }
}




// These screenshots confirm the exact .open() call sites in home-address.component.ts for both 
// modals (in addition to the [showModal] signals you showed earlier).


// Exact Changes for home-address.component.ts
//  Imports (add TranslateService to @ngx-translate/core, and import syncModalCloseTitle):


import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { syncModalCloseTitle } from '../../core/utils/modal-close-title.util';



// Inject TranslateService (alongside addressFacade / addressStore):

private readonly translate = inject(TranslateService);



// Call syncModalCloseTitle after .open() at all 3 sites:
// onPrimaryAction (lines 254–257 — #nonPhysicalAddressModal):

if (this.hasNextForm) {
  this.isNonPhysicalAddressModalOpen.set(true);
  this.nonPhysicalAddressModal?.open();
  syncModalCloseTitle(this.nonPhysicalAddressModal, this.translate);
  return;
}


// openDeletePhysicalAddressModal (lines 335–338 — #deletePhysicalAddressModal):

private openDeletePhysicalAddressModal(): void {
  this.isDeletePhysicalAddressModalOpen.set(true);
  this.deletePhysicalAddressModal?.open();
  syncModalCloseTitle(this.deletePhysicalAddressModal, this.translate);
}


// setUnsavedChangesModal (lines 172–174) (if you keep the inherited modal setter helper):

setUnsavedChangesModal(modal: ModalComponent): void {
  this.unsavedChangesModal = modal;
  syncModalCloseTitle(modal, this.translate);
}







////  Drop-In Fix for src/app/core/utils/modal-close-title.util.ts
// Broaden the lookup from modalContainerEl to the modal's host/document fallback (including shadow roots),
//  re-check after a frame if needed, and update both title and aria-label when present:


import type { ModalComponent } from '@abacus/ng';
import type { TranslateService } from '@ngx-translate/core';

const CLOSE_SELECTOR =
  'button[aria-label*="close" i], button[aria-label*="fermer" i], button[title], .modal-close, [class*="close"]';

function isElement(value: unknown): value is HTMLElement {
  return typeof HTMLElement !== 'undefined' && value instanceof HTMLElement;
}

function getNativeElement(ref: unknown): HTMLElement | null {
  if (!ref || typeof ref !== 'object') return null;
  const nativeElement = (ref as { nativeElement?: unknown }).nativeElement;
  return isElement(nativeElement) ? nativeElement : null;
}

function findCloseElement(root: ParentNode | null | undefined): HTMLElement | null {
  if (!root) return null;

  const direct = root.querySelector<HTMLElement>(CLOSE_SELECTOR);
  if (direct) return direct;

  for (const el of root.querySelectorAll<HTMLElement>('*')) {
    if (el.shadowRoot) {
      const nested = findCloseElement(el.shadowRoot);
      if (nested) return nested;
    }
  }

  return null;
}

function getModalRoots(modal: ModalComponent | null | undefined): HTMLElement[] {
  const roots: HTMLElement[] = [];
  const pushUnique = (el: HTMLElement | null | undefined): void => {
    if (el && !roots.includes(el)) {
      roots.push(el);
    }
  };

  pushUnique(getNativeElement(modal?.modalContainerEl));

  if (modal && typeof modal === 'object') {
    const record = modal as unknown as Record<string, unknown>;
    pushUnique(getNativeElement(record['elementRef']));
    pushUnique(isElement(record['hostElement']) ? record['hostElement'] : null);
  }

  if (typeof document !== 'undefined') {
    const modalId =
      modal && typeof modal === 'object'
        ? (modal as unknown as Record<string, unknown>)['id']
        : undefined;

    if (typeof modalId === 'string' && modalId.length > 0) {
      const byId = document.getElementById(modalId);
      pushUnique(byId?.closest<HTMLElement>('aba-modal, [role="dialog"], .modal') ?? byId);
    }

    pushUnique(
      document.querySelector<HTMLElement>(
        'aba-modal.open, aba-modal[open], [role="dialog"][aria-modal="true"], .modal.show',
      ),
    );
  }

  return roots;
}

function applyTitleToRoot(root: ParentNode, label: string): boolean {
  const closeBtn = findCloseElement(root);
  if (!closeBtn) return false;

  closeBtn.setAttribute('title', label);

  const titledDescendants = closeBtn.querySelectorAll<HTMLElement>('[title], svg, span');
  for (const child of titledDescendants) {
    if (child.hasAttribute('title') || child.tagName === 'SVG') {
      child.setAttribute('title', label);
    }
  }

  return true;
}

export function syncModalCloseTitle(
  modal: ModalComponent | null | undefined,
  translate: TranslateService,
  key = 'close',
): void {
  const translated = translate.instant(key);
  const label = translated && translated !== key ? translated : 'Fermer';

  const run = (): boolean => {
    for (const root of getModalRoots(modal)) {
      if (applyTitleToRoot(root, label)) {
        return true;
      }
    }
    return false;
  };

  queueMicrotask(() => {
    if (run()) return;

    requestAnimationFrame(() => {
      if (run()) return;

      setTimeout(() => {
        run();
      }, 0);
    });
  });
}



////// check all modals


(() => {
  const hit = (root) => {
    const out = [];
    const walk = (node) => {
      if (!node || node.nodeType !== 1) return;
      const el = node;
      const t = el.getAttribute('title');
      const a = el.getAttribute('aria-label');
      if ((t && /close/i.test(t)) || (a && /close|fermer/i.test(a))) {
        out.push({
          tag: el.tagName,
          id: el.id,
          cls: el.className,
          title: t,
          ariaLabel: a,
          root: el.getRootNode() === document ? 'document' : 'shadow',
        });
      }
      el.childNodes.forEach(walk);
      if (el.shadowRoot) el.shadowRoot.childNodes.forEach(walk);
    };
    walk(root);
    return out;
  };
  console.table(hit(document.body));
})();



//// LETS C


import type { ModalComponent } from '@abacus/ng';
import type { TranslateService } from '@ngx-translate/core';

const CLOSE_BUTTON_SELECTOR =
  'button.modal-close, button[id$="-modal-close-button"], button[aria-label*="close" i], button[aria-label*="fermer" i], button[title], button[aria-label]';

const CLOSE_CHILD_SELECTOR = '.icon.close, [class*="close"], [title], svg';

const activeObservers = new WeakMap<HTMLElement, MutationObserver>();

function isHtmlElement(value: unknown): value is HTMLElement {
  return typeof HTMLElement !== 'undefined' && value instanceof HTMLElement;
}

function getNativeElement(ref: unknown): HTMLElement | null {
  if (!ref || typeof ref !== 'object') return null;
  const nativeElement = (ref as { nativeElement?: unknown }).nativeElement;
  return isHtmlElement(nativeElement) ? nativeElement : null;
}

function getModalId(modal: ModalComponent | null | undefined): string | undefined {
  if (!modal || typeof modal !== 'object') return undefined;
  const id = (modal as unknown as Record<string, unknown>)['id'];
  return typeof id === 'string' && id.length > 0 ? id : undefined;
}

function findCloseButton(root: ParentNode | null | undefined, modalId?: string): HTMLElement | null {
  if (!root) return null;

  if (modalId) {
    const exactId = `${modalId}-modal-close-button`;
    if ('getElementById' in root && typeof root.getElementById === 'function') {
      const byId = (root as Document).getElementById(exactId);
      if (isHtmlElement(byId)) return byId;
    }

    const byAttrId = root.querySelector<HTMLElement>(`[id="${exactId}"]`);
    if (byAttrId) return byAttrId;
  }

  const direct = root.querySelector<HTMLElement>(CLOSE_BUTTON_SELECTOR);
  if (direct) return direct;

  for (const el of root.querySelectorAll<HTMLElement>('*')) {
    if (el.shadowRoot) {
      const nested = findCloseButton(el.shadowRoot, modalId);
      if (nested) return nested;
    }
  }

  return null;
}

export function applyCloseTitle(root: ParentNode, label: string, modalId?: string): boolean {
  const closeBtn = findCloseButton(root, modalId);
  if (!closeBtn) return false;

  closeBtn.setAttribute('title', label);
  closeBtn
    .querySelectorAll<HTMLElement>(CLOSE_CHILD_SELECTOR)
    .forEach((el) => {
      if (el.hasAttribute('title') || el.classList.contains('close') || el.tagName === 'SVG') {
        el.setAttribute('title', label);
      }
    });

  return true;
}

function getModalRoots(modal: ModalComponent | null | undefined): HTMLElement[] {
  const roots: HTMLElement[] = [];
  const pushUnique = (el: HTMLElement | null | undefined): void => {
    if (el && !roots.includes(el)) {
      roots.push(el);
    }
  };

  pushUnique(getNativeElement(modal?.modalContainerEl));

  if (modal && typeof modal === 'object') {
    const record = modal as unknown as Record<string, unknown>;
    pushUnique(getNativeElement(record['elementRef']));
    pushUnique(isHtmlElement(record['hostElement']) ? record['hostElement'] : null);
  }

  if (typeof document !== 'undefined') {
    const modalId = getModalId(modal);
    if (modalId) {
      const byId = document.getElementById(modalId);
      pushUnique(byId?.closest<HTMLElement>('aba-modal, [role="dialog"], .modal') ?? byId);

      const closeBtnById = document.getElementById(`${modalId}-modal-close-button`);
      pushUnique(
        closeBtnById?.closest<HTMLElement>('aba-modal, [role="dialog"], .modal') ?? closeBtnById,
      );
    }

    pushUnique(
      document.querySelector<HTMLElement>(
        'aba-modal.open, aba-modal[open], [role="dialog"][aria-modal="true"], .modal.show',
      ),
    );
  }

  return roots;
}

function guardCloseButtonTitle(root: ParentNode, label: string, modalId?: string): boolean {
  const applied = applyCloseTitle(root, label, modalId);
  const closeBtn = findCloseButton(root, modalId);
  if (!applied || !closeBtn || typeof MutationObserver === 'undefined') {
    return applied;
  }

  activeObservers.get(closeBtn)?.disconnect();

  const observer = new MutationObserver(() => {
    observer.disconnect();
    applyCloseTitle(closeBtn.parentNode ?? root, label, modalId);
    observer.observe(closeBtn, {
      attributes: true,
      subtree: true,
      attributeFilter: ['title'],
    });
  });

  observer.observe(closeBtn, {
    attributes: true,
    subtree: true,
    attributeFilter: ['title'],
  });

  activeObservers.set(closeBtn, observer);

  window.setTimeout(() => {
    observer.disconnect();
    if (activeObservers.get(closeBtn) === observer) {
      activeObservers.delete(closeBtn);
    }
  }, 5000);

  return true;
}

function resolveCloseLabel(translate: TranslateService, key: string): string {
  const currentLang = translate.currentLang || translate.getDefaultLang?.() || '';
  const instant = translate.instant(key);

  if (instant && instant !== key && instant.toLowerCase() !== 'close') {
    return instant;
  }

  if (currentLang.toLowerCase().startsWith('fr')) {
    return 'Fermer';
  }

  return instant || 'Fermer';
}

export function syncModalCloseTitle(
  modal: ModalComponent | null | undefined,
  translate: TranslateService,
  key = 'close',
): void {
  const label = resolveCloseLabel(translate, key);
  const modalId = getModalId(modal);

  const run = (): boolean => {
    for (const root of getModalRoots(modal)) {
      if (guardCloseButtonTitle(root, label, modalId)) {
        return true;
      }
    }

    if (typeof document !== 'undefined' && guardCloseButtonTitle(document, label, modalId)) {
      return true;
    }

    return false;
  };

  queueMicrotask(() => {
    if (run()) return;

    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => {
        if (run()) return;
        window.setTimeout(() => {
          run();
        }, 0);
      });
    } else {
      window.setTimeout(() => {
        run();
      }, 0);
    }
  });
}



///// MOSTLY FINAL


import type { ModalComponent } from '@abacus/ng';
import type { TranslateService } from '@ngx-translate/core';

export function syncModalCloseTitle(
  modal: ModalComponent | null | undefined,
  translate: TranslateService,
  key = 'close',
): void {
  const translated = translate.instant(key);
  const label = translated && translated !== key ? translated : 'Fermer';
  const id = (modal as unknown as { id?: string } | null | undefined)?.id;

  const apply = (): boolean => {
    const btn =
      (id ? document.getElementById(`${id}-modal-close-button`) : null) ??
      document.querySelector<HTMLElement>('button.modal-close');
    if (!btn) return false;

    btn.setAttribute('title', label);
    btn.querySelectorAll<HTMLElement>('.icon.close, [title]').forEach((el) => {
      el.setAttribute('title', label);
    });
    return true;
  };

  queueMicrotask(() => {
    if (!apply()) requestAnimationFrame(() => apply());
  });
}










/// Check if syncModalCloseTitle even executed on /homeAddress/edit, and grab the exact button reference:

const btn = document.querySelector('button.modal-close, [id$="-modal-close-button"]');
console.log({
  id: btn?.id,
  title: btn?.getAttribute('title'),
  ariaLabel: btn?.getAttribute('aria-label'),
  iconTitle: btn?.querySelector('.icon.close')?.getAttribute('title'),
});



// Catch whatever is writing "Close" back (Angular binding, @abacus/ng, or a directive):

const target = document.querySelector('button.modal-close, [id$="-modal-close-button"]');
new MutationObserver((mutations) => {
  for (const m of mutations) {
    console.log('MUTATION', m.target, m.attributeName, m.target.getAttribute('title'));
  }
}).observe(target, { attributes: true, subtree: true, attributeFilter: ['title'] });


///////////



new MutationObserver((mutations) => {
  for (const m of mutations) {
    const el = m.target;
    if (el instanceof HTMLElement && el.matches('button.modal-close, [id$="-modal-close-button"], .icon.close')) {
      console.log('MUTATION', el.id || el.className, m.attributeName, el.getAttribute('title'));
    }
  }
}).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['title'] });



/// Smallest Fix in address-page-base.component.ts
//Keep a reference to the modal instance and re-sync on onStayClick() / onLeaveClick() 
// (or expose a helper method for the host page to call right after .open()):


private unsavedModal?: ModalComponent;

@ViewChild('unsavedChangesModal')
set unsavedChangesModalRef(modal: ModalComponent | undefined) {
  this.unsavedModal = modal;
  if (modal) {
    syncModalCloseTitle(modal, this.translate);
    this.unsavedModalReady.emit(modal);
  }
}

syncUnsavedModalCloseTitle(): void {
  syncModalCloseTitle(this.unsavedModal, this.translate);
}



////

// modal-close-title.util.ts

import type { ModalComponent } from '@abacus/ng';
import type { TranslateService } from '@ngx-translate/core';

export function syncModalCloseTitle(
  modal: ModalComponent | null | undefined,
  translate: TranslateService,
  key = 'close',
): void {
  if (!modal) return;
  const translated = translate.instant(key);
  const label = translated && translated !== key ? translated : 'Fermer';

  if (modal.closeIcon && typeof modal.closeIcon === 'object') {
    modal.closeIcon = { ...modal.closeIcon, title: label };
  }

  queueMicrotask(() => {
    const id = modal.id;
    const btn =
      (id ? document.getElementById(`${id}-modal-close-button`) : null) ??
      document.querySelector<HTMLElement>('button.modal-close');
    if (!btn) return;

    btn.setAttribute('title', label);
    btn.querySelectorAll<HTMLElement>('.icon.close, [title]').forEach((el) => {
      el.setAttribute('title', label);
    });
  });
}



////


<aba-modal
  #unsavedChangesModal
  id="unsaved-changes-modal"
  [ariaLabelClose]="'close' | translate"
  [closeIcon]="{ name: 'close', title: ('close' | translate), color: 'granite', size: 'medium' }"
  [modalTitle]="unsavedChangesTitleKey | translate"
>



///////




import type { ModalComponent } from '@abacus/ng';
import type { TranslateService } from '@ngx-translate/core';

type CloseIconConfig = {
  name?: string;
  title?: string;
  color?: string;
  size?: string;
};

export function syncModalCloseTitle(
  modal: ModalComponent | null | undefined,
  translate: TranslateService,
  key = 'close',
): void {
  if (!modal) return;

  const translated = translate.instant(key);
  const label = translated && translated !== key ? translated : 'Fermer';

  const modalWithIcon = modal as unknown as {
    id?: string;
    closeIcon?: CloseIconConfig;
  };

  if (modalWithIcon.closeIcon && typeof modalWithIcon.closeIcon === 'object') {
    modalWithIcon.closeIcon = { ...modalWithIcon.closeIcon, title: label };
  }

  const applyDom = (): boolean => {
    const id = modalWithIcon.id;
    const btn =
      (id ? document.getElementById(`${id}-modal-close-button`) : null) ??
      document.querySelector<HTMLElement>('button.modal-close');
    if (!btn) return false;

    btn.setAttribute('title', label);
    btn.querySelectorAll<HTMLElement>('.icon.close, [title]').forEach((el) => {
      el.setAttribute('title', label);
    });
    return true;
  };

  queueMicrotask(() => {
    if (!applyDom()) {
      requestAnimationFrame(() => applyDom());
    }
  });
}



// 

if (status === 500 || status === 0) {
  const isHistoryTab =
    typeof window !== 'undefined' &&
    window.location.pathname.toLowerCase().includes('/history');

  return isHistoryTab
    ? 'Confirmation cannot be displayed, please try again.'
    : 'A system error occurred. Please try again later.';
}


//Here are the exact lines to modify in api-error-mapper.service.ts:

// 1. Line 1 — Add 'historyAcknowledge' to ApiOperation

// Replace:

type ApiOperation = 'search' | 'applyRelease' | 'history' | 'bulkUpload' | 'bulkUploadPagination';

// With:

type ApiOperation = 'search' | 'applyRelease' | 'historyAcknowledge' | 'history' | 'bulkUpload' | 'bulkUploadPagination';


// 2. Line 61 — Include 'historyAcknowledge' in the shared block

//Replace:

if (operation === 'applyRelease') {


// With:

if (operation === 'applyRelease' || operation === 'historyAcknowledge') {


// 3. Lines 82–90 — Replace the window.location check with operation === 'historyAcknowledge'

// Replace:


if (status === 500 || status === 0) {
  const isHistoryTab =
    typeof window !== 'undefined' &&
    window.location.pathname.toLowerCase().includes('/history');

  return isHistoryTab
    ? 'Confirmation cannot be displayed, please try again.'
    : 'A system error occurred. Please try again later.';
}



// With:

if (status === 500 || status === 0) {
  return operation === 'historyAcknowledge'
    ? 'Confirmation cannot be displayed, please try again.'
    : 'A system error occurred. Please try again later.';
}


// Here are the exact two lines to update in history.component.ts inside acknowledgeRecord:

// Line 461

// Replace:

this.apiErrorMessage.set(ApiErrorMapper.toUserMessage('applyRelease', response));



// With:

this.apiErrorMessage.set(ApiErrorMapper.toUserMessage('historyAcknowledge', response));


// Line 466

// Replace:


const historyConfirmationError = ApiErrorMapper.toUserMessage('applyRelease', error);


// With:

const historyConfirmationError = ApiErrorMapper.toUserMessage('historyAcknowledge', error);
