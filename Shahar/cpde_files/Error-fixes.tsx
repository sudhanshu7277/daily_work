//Here is the exact plan across legal-hold-shell.component.ts so every edit
//  is minimal and self-contained:Step 1: Add the Error Constant, 
// Chunk-Size Trackers, and Helper MethodRight above onSearch(criteria: any): 
// void (around line 250 in legal-hold-shell.component.ts), add these few lines:   


private readonly LAMBDA_LIMIT_ERROR =
    'Search response exceeds the 6 MiB Lambda response limit. Reduce the page size.';
  private customerChunkSize = 50;
  private entityChunkSize = 50;
  private holdChunkSize = 50;

  private isLambdaPayloadLimitError(error: any): boolean {
    const msg = error?.error?.message || error?.message || '';
    return typeof msg === 'string' && msg.includes(this.LAMBDA_LIMIT_ERROR);
  }


  //Step 2: Reset the Chunk Sizes at the Start of onSearch
//Inside onSearch right after lines 256–258 (this.holdCurrentPage = 1;), add 3 lines:

this.customerChunkSize = 50;
    this.entityChunkSize = 50;
    this.holdChunkSize = 50;


//Step 3: Add the 1..10 Retry Inside the Existing error: Callbacks in onSearch
//Instead of extracting new methods or refactoring your working next: handlers, we only add an if block at the very top of the existing error: (error: any) => { callback in each of the 3 search blocks:

 // Entity block (error: around line 306):
 // Add at the top of error: (error: any) => { (before console.error):   
 // media-7F1436BE-ADD0-4AD1-A600-0E87B2EA1983.jpg


 const currentEnd = Number(criteria.entityPayload?.requestPaginationInfo?.pageEndIndex || 50);
     if (this.isLambdaPayloadLimitError(error) && currentEnd > 10) {
       this.entityChunkSize = 10;
       criteria.entityPayload.requestPaginationInfo = {
         ...criteria.entityPayload.requestPaginationInfo,
         returnAvailableResultCount: 'true',
         pageStartIndex: '1',
         pageEndIndex: '10'
       };
       this.onSearch(criteria);
       return;
     }

// Customer block (error: around line 369):
// Add at the top of error: (error: any) => { (before console.error):   


const currentEnd = Number(criteria.customerSearchPayload?.requestPaginationInfo?.pageEndIndex || 50);
     if (this.isLambdaPayloadLimitError(error) && currentEnd > 10) {
       this.customerChunkSize = 10;
       criteria.customerSearchPayload.requestPaginationInfo = {
         ...criteria.customerSearchPayload.requestPaginationInfo,
         returnAvailableResultCount: 'true',
         pageStartIndex: '1',
         pageEndIndex: '10'
       };
       this.onSearch(criteria);
       return;
     }

// Legal Hold block (error: around line 418):
// Add at the top of error: (error: any) => { (before console.error):

const currentEnd = Number(criteria.legalSearchPayload?.requestPaginationInfo?.pageEndIndex || 50);
     if (this.isLambdaPayloadLimitError(error) && currentEnd > 10) {
       this.holdChunkSize = 10;
       criteria.legalSearchPayload.requestPaginationInfo = {
         ...criteria.legalSearchPayload.requestPaginationInfo,
         returnAvailableResultCount: 'true',
         pageStartIndex: '1',
         pageEndIndex: '10'
       };
       this.onSearch(criteria);
       return;
     }

// Place that block right inside onSearch(criteria: any): 
// void directly after line 258 (this.holdCurrentPage = 1;) and 
// before line 260 (this.lastSearchCriteria = ...) in legal-hold-shell.component.ts:   
// media-E80409CF-5695-4351-AE3A-A0D80EFE3969.jpg

this.customerCurrentPage = 1;
    this.entityCurrentPage = 1;
    this.holdCurrentPage = 1;
    if (criteria?.customerSearchPayload?.requestPaginationInfo?.pageEndIndex !== '10') {
      this.customerChunkSize = 50;
    }
    if (criteria?.entityPayload?.requestPaginationInfo?.pageEndIndex !== '10') {
      this.entityChunkSize = 50;
    }
    if (criteria?.legalSearchPayload?.requestPaginationInfo?.pageEndIndex !== '10') {
      this.holdChunkSize = 50;
    }


// fix date picker issue in search-customer.component.ts
////search-customer.component.ts — Lines 489–500 (activateDatePicker)


activateDatePicker(inputElement: HTMLInputElement): void {
  this.isDatePickerActive = true;
  const existingDisplay = this.formattedDateDisplay;
  setTimeout(() => {
    if (existingDisplay && existingDisplay.includes('/')) {
      const [month, day, year] = existingDisplay.split('/');
      if (year && month && day) {
        inputElement.value = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
      }
    }
    try {
      if (typeof inputElement.showPicker === 'function') {
        inputElement.showPicker();
      }
    } catch (error) {
      console.warn('Native picker popup fallback handled:', error);
    }
  }, 1);
}


/////search-customer.component.ts — Lines 518–521 (handleDateSelection else block)
/// Add this.isDatePickerActive = false; right after line 520:

  } else {
    this.formattedDateDisplay = '';
    this.searchForm.get('dateOfBirth')?.setValue('', { emitEvent: false });
    this.isDatePickerActive = false;
  }


===================================================================================================================

  /// There is the exact culprit in actual-customer-search.service.ts on line 17: 
  // retry({ count: 3, delay: 1000 }) retries every error 3 times (4 total calls with 50)
  //  before letting legal-hold-shell.component.ts


  // Fix 1: Stop Extra 50 Retries Immediately (actual-customer-search.service.ts)
//Replace lines 3 and 16–18 in actual-customer-search.service.ts so retry immediately 
// rethrows on a 413 or the 6 MB Lambda message while still retrying genuine transient network errors:


import { Observable, retry, throwError } from 'rxjs';


getCustomersEntityAndLegalHoldList(payload: any): Observable<any> {
  const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  return this.http.post(`${this.apiURL}/api/customers/searchCustomers`, payload, { headers }).pipe(
    retry({
      count: 3,
      delay: (error) => {
        const msg = error?.error?.message || error?.message || '';
        if (error?.status === 413 || (typeof msg === 'string' && msg.includes('Search response exceeds the 6 MB Lambda response limit'))) {
          return throwError(() => error);
        }
        return new Observable((subscriber) => {
          const id = setTimeout(() => {
            subscriber.next(true);
            subscriber.complete();
          }, 1000);
          return () => clearTimeout(id);
        });
      }
    })
  );
}


//Here is the exact surgical replacement for lines 852–934 in legal-hold-shell.component.ts


private fetchPaginatedRecords(
  criteriaPayload: any,
  currentData: any[],
  neededCount: number,
  onDataUpdated: (data: any[]) => void,
  errorCacheKey: string,
  chunkSize: number = 50
): void {
  const startIndex = currentData.length + 1;
  const endIndex = startIndex + chunkSize - 1;
  const payload = JSON.parse(JSON.stringify(criteriaPayload));
  payload.requestPaginationInfo = {
    returnAvailableResultCount: 'true',
    pageStartIndex: String(startIndex),
    pageEndIndex: String(endIndex)
  };

  this.dataLoading = true;
  this.cdr.detectChanges();

  this.actualCustServ.getCustomersEntityAndLegalHoldList(payload).subscribe({
    next: (response: any) => {
      const newRecords = response?.searchResult || [];
      const updatedData = [...currentData, ...newRecords];
      const totalAvailable = Number(response?.responsePaginationInfo?.availableResultsCount ?? updatedData.length);
      onDataUpdated(updatedData);

      if (newRecords.length > 0 && updatedData.length < Math.min(neededCount, totalAvailable)) {
        this.fetchPaginatedRecords(criteriaPayload, updatedData, neededCount, onDataUpdated, errorCacheKey, chunkSize);
      } else {
        this.dataLoading = false;
        this.cdr.detectChanges();
      }
    },
    error: (error: any) => {
      if (this.isLambdaPayloadLimitError(error) && chunkSize > 10) {
        if (errorCacheKey === 'individualSearchResult') {
          this.customerChunkSize = 10;
        } else if (errorCacheKey === 'entitySearchResult') {
          this.entityChunkSize = 10;
        } else if (errorCacheKey === 'legalHoldSearchResult') {
          this.holdChunkSize = 10;
        }
        this.fetchPaginatedRecords(criteriaPayload, currentData, neededCount, onDataUpdated, errorCacheKey, 10);
        return;
      }

      console.error('Error:', error);
      this.tabSwitchFlag = true;
      const errorMessage = error && 'Unable to load additional pages. Please refresh the page';
      this.setSearchError(errorMessage);
      this.dataLoading = false;
      this.cacheIndividualAndEntityProfiles(errorCacheKey, []);
      this.cdr.detectChanges();
    }
  });
}

onGridPageChange(event: { page: number; pageSize: number }): void {
  const criteriaPayload = this.lastCustomerCriteria?.customerSearchPayload;
  if (!criteriaPayload) return;
  this.customerCurrentPage = event.page;
  this.fetchPaginatedRecords(
    criteriaPayload,
    this.customerGridData,
    event.page * event.pageSize,
    (updated) => (this.customerGridData = updated),
    'individualSearchResult',
    this.customerChunkSize
  );
}

onEntityGridPageChange(event: { page: number; pageSize: number }): void {
  const criteriaPayload = this.lastEntityCriteria?.entityPayload || this.lastEntityCriteria?.customerSearchPayload;
  if (!criteriaPayload) return;
  this.entityCurrentPage = event.page;
  this.fetchPaginatedRecords(
    criteriaPayload,
    this.entityGridData,
    event.page * event.pageSize,
    (updated) => (this.entityGridData = updated),
    'entitySearchResult',
    this.entityChunkSize
  );
}

onHoldGridPageChange(event: { page: number; pageSize: number }): void {
  const criteriaPayload = this.lastHoldCriteria?.legalSearchPayload;
  if (!criteriaPayload) return;
  this.holdCurrentPage = event.page;
  this.fetchPaginatedRecords(
    criteriaPayload,
    this.legalHoldGridData,
    event.page * event.pageSize,
    (updated) => (this.legalHoldGridData = updated),
    'legalHoldSearchResult',
    this.holdChunkSize
  );
}




//// That block replaces the existing error: (error: any) => {
//  ... } handler inside fetchPaginatedRecords in legal-hold-shell.component.ts 
// (around lines 885–908, right after the next: (response: any) => { ... } block). 
//   Specifically, replace only the if (this.isLambdaPayloadLimitError(error) && chunkSize >
//  10) section inside fetchPaginatedRecords's error: callback with the updated chunkSize > 1 
// version (keeping the rest of fetchPaginatedRecords untouched):


error: (error: any) => {
  if (this.isLambdaPayloadLimitError(error) && chunkSize > 1) {
    const nextChunkSize = chunkSize > 10 ? 10 : Math.max(1, Math.floor(chunkSize / 2));
    if (errorCacheKey === 'individualSearchResult') {
      this.customerChunkSize = nextChunkSize;
    } else if (errorCacheKey === 'entitySearchResult') {
      this.entityChunkSize = nextChunkSize;
    } else if (errorCacheKey === 'legalHoldSearchResult') {
      this.holdChunkSize = nextChunkSize;
    }
    this.fetchPaginatedRecords(criteriaPayload, currentData, neededCount, onDataUpdated, errorCacheKey, nextChunkSize);
    return;
  }

  console.error('Error:', error);
  this.tabSwitchFlag = true;
  const errorMessage = error && 'Unable to load additional pages. Please refresh the page';
  this.setSearchError(errorMessage);
  this.dataLoading = false;
  this.cacheIndividualAndEntityProfiles(errorCacheKey, []);
  this.cdr.detectChanges();



  // 620 - 637

  const handleFocusOut = (e: FocusEvent) => {
    const target = e.target as HTMLInputElement | null;
    if (target?.name === 'instructedAmount') {
      isAmountTouchedRef.current = true;
      const valStr = target.value.trim();
      const numVal = Number(valStr);
      const isEmpty = valStr === '';
      const isInvalidZero = !isEmpty && (!Number.isFinite(numVal) || numVal <= 0);
      const errMessage = isEmpty
        ? 'Transaction Amount is required'
        : isInvalidZero
          ? POSITIVE_AMOUNT_MESSAGE
          : '';

      wrapper.querySelectorAll('.gab-amount-inline-err').forEach((el) => el.remove());
      const hasNativeErr = Boolean(
        target.parentElement?.querySelector('[class*="error"], [role="alert"]')
      );

      if (errMessage && target.parentElement && !hasNativeErr) {
        target.style.borderColor = '#d64545';
        const div = document.createElement('div');
        div.className = 'gab-amount-inline-err';
        div.style.cssText = 'color:#d64545;font-size:11px;margin-top:4px;';
        div.textContent = errMessage;
        target.parentElement.appendChild(div);
      } else {
        target.style.borderColor = '';
      }
    }
  };
}



// 2. Sync the same check inside handlePaymentOutput (around lines 908–925)
// In handlePaymentOutput, where .gab-amount-inline-err is updated when
//  isAmountTouchedRef.current is true, replace the isZeroOrNonPositiveAmount 
// check with the same isEmpty / isInvalidZero logic so typing a valid amount 
// clears both the red message and red border immediately, and clearing the input 
// after touching it restores "Transaction Amount is required":


const rawAmountStr = String(pData.instructedAmount ?? '').trim();
      const numericAmount = Number(rawAmountStr);
      const isEmptyAmount = rawAmountStr === '';
      const isZeroOrNonPositiveAmount =
        !isEmptyAmount && (!Number.isFinite(numericAmount) || numericAmount <= 0);
      const isPositiveAmount =
        !isEmptyAmount && Number.isFinite(numericAmount) && numericAmount > 0;

      if (wrapper) {
        wrapper.querySelectorAll('.gab-amount-inline-err').forEach((el) => el.remove());
        const amountInput = wrapper.querySelector<HTMLInputElement>(
          'input[name="instructedAmount"]'
        );
        const amountParent = amountInput?.parentElement;
        const errMessage = isEmptyAmount
          ? 'Transaction Amount is required'
          : isZeroOrNonPositiveAmount
            ? POSITIVE_AMOUNT_MESSAGE
            : '';
        const hasNativeErr = Boolean(
          amountParent?.querySelector('[class*="error"], [role="alert"]')
        );

        if (isAmountTouchedRef.current && errMessage && amountParent && !hasNativeErr) {
          if (amountInput) amountInput.style.borderColor = '#d64545';
          const div = document.createElement('div');
          div.className = 'gab-amount-inline-err';
          div.style.cssText = 'color:#d64545;font-size:11px;margin-top:4px;';
          div.textContent = errMessage;
          amountParent.appendChild(div);
        } else if (amountInput) {
          amountInput.style.borderColor = '';
        }
      }