//1. src/app/core/utils/related-accounts.util.ts (Add 
// includeInvalid option)Update FindAccountAddressMatchOptions, '
// findAccountsSharingAddress, and findAccountAddressMatches (lines 142–196):   


export interface FindAccountAddressMatchOptions {
  includeInvalid?: boolean;
}

export function findAccountsSharingAddress(
  address: Address | null | undefined,
  accounts: readonly Account[],
  options?: FindAccountAddressMatchOptions,
): Account[] {
  const matches = findAccountAddressMatches(address, accounts, options);
  return accounts.filter(account => matches.some(match => match.account === account));
}

export function findAccountAddressMatches(
  address: Address | null | undefined,
  accounts: readonly Account[],
  options?: FindAccountAddressMatchOptions,
): AccountAddressMatch[] {
  // ... keep lines 160-189 unchanged ...

  for (const { kind, value } of candidates) {
    if (!options?.includeInvalid && isMarkedInvalid(value)) {
      console.log(`[address-match] skip account=${account.id} number=${account.number} kind=${kind} reason=already invalid label="${value.label}"`); // DEBUG
      continue;
    }

    // ... keep lines 196-220 unchanged ...


//2. src/app/pages/accounts-by-address/accounts-by-address.component.ts (Fixes NG8 + passes { includeInvalid: true })

import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

import {
  ADDRESS_TYPE_ACCOUNT,
  ADDRESS_TYPE_BUSINESS,
  ADDRESS_TYPE_HOME,
  ADDRESS_TYPE_LOCAL_OFFICE,
  ADDRESS_TYPE_MAILING,
  ADDRESS_TYPE_PHYSICAL,
  type Address,
  type AddressType,
} from '../../core/models/address.model';
import { AddressFacade } from '../../core/facades/address.facade';
import { AccountFacade } from '../../core/facades/account.facade';
import { type AccountRow, type AddressRow } from '../../core/models/account.model';
import { findAccountsSharingAddress } from '../../core/utils/related-accounts.util';

const ADDRESS_TYPE_LABELS: Record<AddressType, string> = {
  [ADDRESS_TYPE_HOME]: 'Home',
  [ADDRESS_TYPE_BUSINESS]: 'Business',
  [ADDRESS_TYPE_MAILING]: 'Mailing',
  [ADDRESS_TYPE_ACCOUNT]: 'Account',
  [ADDRESS_TYPE_LOCAL_OFFICE]: 'Local Office',
  [ADDRESS_TYPE_PHYSICAL]: 'Physical',
};

function formatAddress(addr: Address): string {
  const parts: string[] = [];

  const street = [addr.streetNumber, addr.streetName]
    .filter(Boolean)
    .join(' ')
    .trim();
  if (street) parts.push(street);

  const cityProv = [addr.city, addr.province || addr.state]
    .filter(Boolean)
    .join(', ');
  if (cityProv) parts.push(cityProv);

  const postal =
    addr.country === 'CA'
      ? addr.canadianPostalCode
      : addr.country === 'US'
        ? addr.usZipCode
        : addr.internationalPostalCode;
  if (postal) parts.push(postal);

  if (addr.country) parts.push(addr.country);

  return parts.join(' ');
}

function toAddressRow(addr: Address): AddressRow {
  return {
    id: addr.addressType,
    type: ADDRESS_TYPE_LABELS[addr.addressType] ?? addr.addressType,
    address: formatAddress(addr),
  };
}

@Component({
  selector: 'app-accounts-by-address',
  imports: [RouterModule, TranslateModule],
  templateUrl: './accounts-by-address.component.html',
  styleUrl: './accounts-by-address.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccountsByAddressComponent implements OnInit {
  private readonly addressFacade = inject(AddressFacade);
  private readonly accountFacade = inject(AccountFacade);

  readonly backRoute = '/account';

  private readonly rawAddresses = computed(() =>
    this.addressFacade.addresses().filter(addr => Boolean(formatAddress(addr))),
  );

  private readonly addressRows = computed<AddressRow[]>(() =>
    this.rawAddresses().map(toAddressRow),
  );

  /** Plain array getter so @for (row of addresses; track row.id) in HTML works without changes. */
  get addresses(): AddressRow[] {
    return this.addressRows();
  }

  private readonly userSelectedAddressId = signal<string | null>(null);

  readonly selectedAddressId = computed<string>(() => {
    const explicit = this.userSelectedAddressId();
    const rows = this.addressRows();
    if (explicit && rows.some(r => r.id === explicit)) {
      return explicit;
    }
    return rows[0]?.id ?? '';
  });

  readonly selectedAddressView = signal<boolean>(false);

  private readonly selectedRawAddress = computed<Address | undefined>(() => {
    const selectedId = this.selectedAddressId();
    return this.rawAddresses().find(addr => addr.addressType === selectedId);
  });

  private readonly associatedAccountIds = computed<Set<string>>(() => {
    const selectedAddr = this.selectedRawAddress();
    if (!selectedAddr) return new Set<string>();

    const matchingAccounts = findAccountsSharingAddress(
      selectedAddr,
      this.accountFacade.accounts(),
      { includeInvalid: true },
    );
    return new Set(matchingAccounts.map(acc => acc.id));
  });

  private readonly accounts = computed<AccountRow[]>(() => {
    const associatedIds = this.associatedAccountIds();
    const selectedId = this.selectedAddressId();

    return this.accountFacade.accounts().map(acc => ({
      accountType: acc.type,
      accountNumber: acc.number,
      addressId: associatedIds.has(acc.id) ? selectedId : '',
    }));
  });

  readonly visibleAccounts = computed<AccountRow[]>(() =>
    this.selectedAddressView()
      ? this.accounts().filter(account => Boolean(account.addressId))
      : this.accounts(),
  );

  ngOnInit(): void {
    this.accountFacade.retrieveAccounts().subscribe();
  }

  selectAddress(addressId: string): void {
    this.userSelectedAddressId.set(addressId);
  }

  toggleSelectedAddressView(): void {
    this.selectedAddressView.update(isOn => !isOn);
  }

  isAssociated(account: AccountRow): boolean {
    return Boolean(account.addressId) && account.addressId === this.selectedAddressId();
  }
}



////// LATEST CHANGES


// Yes, that is the exact and only body change inside findAccountAddressMatches 
// — specifically line 188 in your editor (if (isMarkedInvalid(value)) 
// { becomes if (!options?.includeInvalid && isMarkedInvalid(value)) {).   
// Here is the complete checklist of every line to change in src/app/core/utils/related-accounts.util.ts: 
//   Add the options interface right above findAccountsSharingAddress:   


export interface FindAccountAddressMatchOptions {
  includeInvalid?: boolean;
}


//Update findAccountsSharingAddress signature and call to pass options through:   


export function findAccountsSharingAddress(
  address: Address | null | undefined,
  accounts: readonly Account[],
  options?: FindAccountAddressMatchOptions,
): Account[] {
  const matches = findAccountAddressMatches(address, accounts, options);
  return accounts.filter(account => matches.some(match => match.account === account));
}


//Update findAccountAddressMatches signature to accept options?: FindAccountAddressMatchOptions:   

export function findAccountAddressMatches(
  address: Address | null | undefined,
  accounts: readonly Account[],
  options?: FindAccountAddressMatchOptions,
): AccountAddressMatch[] {


  //Update line 188 inside for (const { kind, value } of candidates):   

  if (!options?.includeInvalid && isMarkedInvalid(value)) {