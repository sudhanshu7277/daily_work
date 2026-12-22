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


