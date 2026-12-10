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



    // spec file accounts-by-address.component.spec.ts


    import { Pipe, type PipeTransform, signal } from '@angular/core';
import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { of } from 'rxjs';

import { AccountFacade } from '../../core/facades/account.facade';
import { AddressFacade } from '../../core/facades/address.facade';
import { type Account } from '../../core/models/account.model';
import {
  ADDRESS_TYPE_BUSINESS,
  ADDRESS_TYPE_HOME,
  ADDRESS_TYPE_MAILING,
  type Address,
} from '../../core/models/address.model';
import { AccountsByAddressComponent } from './accounts-by-address.component';

@Pipe({
  name: 'translate',
  standalone: true,
})
class MockTranslatePipe implements PipeTransform {
  transform(key: string): string {
    return `Mocked: ${key}`;
  }
}

describe('AccountsByAddressComponent', () => {
  let fixture: ComponentFixture<AccountsByAddressComponent>;
  let component: AccountsByAddressComponent;
  let hostEl: HTMLElement;

  const addressesSignal = signal<Address[]>([]);
  const accountsSignal = signal<Account[]>([]);
  let retrieveAccountsSpy: jasmine.Spy | jest.Mock;

  const mockHomeAddress: Address = {
    addressType: ADDRESS_TYPE_HOME,
    streetNumber: '123',
    streetName: 'Main St',
    city: 'Toronto',
    province: 'ON',
    canadianPostalCode: 'M5V 1A1',
    country: 'CA',
    countryName: 'Canada',
  } as Address;

  const mockBusinessAddress: Address = {
    addressType: ADDRESS_TYPE_BUSINESS,
    streetNumber: '456',
    streetName: 'King St W',
    city: 'Toronto',
    province: 'ON',
    canadianPostalCode: 'M5V 2B2',
    country: 'CA',
    countryName: 'Canada',
  } as Address;

  const mockMailingAddress: Address = {
    addressType: ADDRESS_TYPE_MAILING,
    streetNumber: '789',
    streetName: 'Queen St E',
    city: 'Toronto',
    province: 'ON',
    canadianPostalCode: 'M4M 1H6',
    country: 'CA',
    countryName: 'Canada',
  } as Address;

  const mockAddresses: Address[] = [
    mockHomeAddress,
    mockBusinessAddress,
    mockMailingAddress,
  ];

  const mockHomeAccount = {
    id: 'acc-1',
    number: '1001-234',
    type: 'Chequing',
    addresses: [
      {
        streetNumber: '123',
        streetName: 'Main St',
        city: 'Toronto',
        province: 'ON',
        postalCode: 'M5V 1A1',
        country: 'CA',
        isValid: true,
      },
    ],
  } as unknown as Account;

  const mockBusinessAccount = {
    id: 'acc-2',
    number: '2002-567',
    type: 'Savings',
    addresses: [
      {
        streetNumber: '456',
        streetName: 'King St W',
        city: 'Toronto',
        province: 'ON',
        postalCode: 'M5V 2B2',
        country: 'CA',
        isValid: false,
      },
    ],
  } as unknown as Account;

  const mockAccounts: Account[] = [mockHomeAccount, mockBusinessAccount];

  beforeEach(async () => {
    addressesSignal.set(mockAddresses);
    accountsSignal.set(mockAccounts);

    const retrieveFn = () => of(void 0);
    retrieveAccountsSpy =
      typeof jest !== 'undefined'
        ? jest.fn(retrieveFn)
        : jasmine.createSpy('retrieveAccounts').and.callFake(retrieveFn);

    await TestBed.configureTestingModule({
      imports: [AccountsByAddressComponent],
      providers: [
        provideRouter([]),
        {
          provide: AddressFacade,
          useValue: {
            addresses: addressesSignal,
          },
        },
        {
          provide: AccountFacade,
          useValue: {
            accounts: accountsSignal,
            retrieveAccounts: retrieveAccountsSpy,
          },
        },
      ],
    })
      .overrideComponent(AccountsByAddressComponent, {
        remove: { imports: [TranslatePipe] },
        add: { imports: [MockTranslatePipe] },
      })
      .compileComponents();

    fixture = TestBed.createComponent(AccountsByAddressComponent);
    component = fixture.componentInstance;
    hostEl = fixture.nativeElement as HTMLElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('initialization', () => {
    it('ensures accounts are hydrated via AccountFacade on init', () => {
      expect(retrieveAccountsSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('address table', () => {
    it('lists every customer address with its type', () => {
      const rows = Array.from(
        hostEl.querySelectorAll<HTMLTableRowElement>('.address-table tbody tr'),
      );

      expect(rows.length).toBe(mockAddresses.length);
      expect(
        rows.map(row => row.querySelector('td')?.textContent?.trim()),
      ).toEqual(['Home', 'Business', 'Mailing']);
    });

    it('selects the first address by default', () => {
      expect(component.selectedAddressId()).toBe(ADDRESS_TYPE_HOME);
      expect(
        hostEl.querySelectorAll('.address-table tbody tr.selected').length,
      ).toBe(1);
    });

    it('highlights the address row the user clicks', () => {
      const rows = hostEl.querySelectorAll<HTMLTableRowElement>(
        '.address-table tbody tr',
      );
      rows[1].click();
      fixture.detectChanges();

      expect(component.selectedAddressId()).toBe(ADDRESS_TYPE_BUSINESS);
      expect(rows[1].classList.contains('selected')).toBe(true);
      expect(rows[0].classList.contains('selected')).toBe(false);
    });
  });

  describe('selected address view toggle', () => {
    it('is off by default', () => {
      expect(component.selectedAddressView()).toBe(false);
      expect(
        hostEl.querySelector('.toggle-btn')?.getAttribute('aria-checked'),
      ).toBe('false');
    });

    it('shows every account and highlights the associated ones while off', () => {
      component.selectAddress(ADDRESS_TYPE_HOME);
      fixture.detectChanges();

      expect(component.visibleAccounts()).toEqual([
        {
          accountType: 'Chequing',
          accountNumber: '1001-234',
          addressId: ADDRESS_TYPE_HOME,
        },
        {
          accountType: 'Savings',
          accountNumber: '2002-567',
          addressId: '',
        },
      ]);

      const rows = hostEl.querySelectorAll<HTMLTableRowElement>(
        '.accounts-table tbody tr',
      );
      expect(rows.length).toBe(mockAccounts.length);
      expect(rows[0].classList.contains('associated')).toBe(true);
      expect(rows[1].classList.contains('associated')).toBe(false);
    });

    it('filters the accounts table to the selected address when switched on (including invalid-marked account addresses)', () => {
      component.selectAddress(ADDRESS_TYPE_BUSINESS);
      hostEl.querySelector<HTMLButtonElement>('.toggle-btn')?.click();
      fixture.detectChanges();

      expect(component.selectedAddressView()).toBe(true);
      expect(component.visibleAccounts()).toEqual([
        {
          accountType: 'Savings',
          accountNumber: '2002-567',
          addressId: ADDRESS_TYPE_BUSINESS,
        },
      ]);
      expect(
        hostEl.querySelectorAll('.accounts-table tbody tr').length,
      ).toBe(1);
    });

    it('re-filters when a different address is selected while switched on', () => {
      component.toggleSelectedAddressView();
      component.selectAddress(ADDRESS_TYPE_HOME);
      fixture.detectChanges();

      expect(component.visibleAccounts()).toEqual([
        {
          accountType: 'Chequing',
          accountNumber: '1001-234',
          addressId: ADDRESS_TYPE_HOME,
        },
      ]);
    });

    it('shows an empty state when no account uses the selected address', () => {
      component.toggleSelectedAddressView();
      component.selectAddress(ADDRESS_TYPE_MAILING);
      fixture.detectChanges();

      expect(component.visibleAccounts().length).toBe(0);
      expect(hostEl.querySelector('.accounts-table')).toBeNull();
      expect(hostEl.querySelector('.no-accounts')).not.toBeNull();
    });
  });

  describe('navigation', () => {
    it('routes the back button to the accounts tab', () => {
      expect(
        hostEl.querySelector('.navigation-buttons button')?.getAttribute('href'),
      ).toBeNull();
      expect(component.backRoute).toBe('/account');
    });
  });
});