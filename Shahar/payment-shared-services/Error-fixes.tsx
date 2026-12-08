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


