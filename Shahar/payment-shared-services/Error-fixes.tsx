//Here is the complete, final set of changes verified against your exact current code across all files:

//1. multi-level-hold-grid-component.ts (and multi-level-customer-grid-component.ts, 
// multi-level-entity-grid-component.ts)
//Line 112: Turn currentPage into an @Input() so 
// the shell can pass the saved page number when the grid remounts after dataLoading = false:

@Input() currentPage = 1;

//Lines 173–183 (ngOnChanges): Only reset this.currentPage = 1 
// when prev exists and is not an append (isInitialMount preserves @Input() currentPage on remount after loading):

if (changes['multiLevelGridData'] && this.multiLevelGridData) {
  const prev = changes['multiLevelGridData'].previousValue;
  const curr = changes['multiLevelGridData'].currentValue;
  if (curr && curr !== prev) {
    const isInitialMount = prev === undefined;
    const isAppend =
      Array.isArray(prev) &&
      prev.length > 0 &&
      curr.length > prev.length &&
      curr[0] === prev[0];

    if (!isInitialMount && !isAppend) {
      this.currentPage = 1;
    }
    this.isLoading = true;
    this.loadError = false;
    this.handleResponse(this.mapApiResponse(curr));
    this.syncColumns();
  }
}


// 2. legal-hold-shell.component.html
// Keep your original @if and [hidden] structure 100% as-is 
// (so the whole grid still hides and displays the Loading... 
// spinner during fetches), and only add [currentPage] on each of the three grid tags:


On <multi-level-customer-grid ...>: add [currentPage]="customerCurrentPage"

On <multi-level-entity-grid ...>: add [currentPage]="entityCurrentPage"

On <multi-level-hold-grid ...>: add [currentPage]="holdCurrentPage"


//3. legal-hold-shell.component.ts
//Add 3 page-tracker properties on LegalHoldShellComponent (alongside customerGridData, entityGridData, legalHoldGridData):

customerCurrentPage = 1;
entityCurrentPage = 1;
holdCurrentPage = 1;


//Reset those 3 properties to 1 in two places:

//Inside onClearResults() (right after this.dataLoading = false; at line 143)

//Inside onSearch(criteria: any) (right after if (!criteria || Object.keys(criteria).length === 0) return; at line 254)


this.customerCurrentPage = 1;
this.entityCurrentPage = 1;
this.holdCurrentPage = 1;


//Update the 3 pagination handlers (lines 783–879) to save
//  event.page and fetch up to Math.max(startIndex + 99, event.page * event.pageSize) 
// so direct jumps (e.g., jumping straight from Page 1 to Page 28) load enough records in a single call:   


//Line 785 (onGridPageChange):

this.customerCurrentPage = event.page;
const startIndex = this.customerGridData.length + 1;
const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);


//Line 818 (onEntityGridPageChange):

this.entityCurrentPage = event.page;
const startIndex = this.entityGridData.length + 1;
const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);


//Line 850 (onHoldGridPageChange):

this.holdCurrentPage = event.page;
const startIndex = this.legalHoldGridData.length + 1;
const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);



//Exact Line 41 (search-legal-hold.component.ts)

/** Letters, digits, spaces, and approved special characters only. */
private static readonly HOLD_NAME_PATTERN = /^[a-zA-Z0-9 _\-+={}\[\]:'`~()&!@]*$/;

//////

holdName: ['', [Validators.required, Validators.maxLength(100), Validators.pattern(/^[a-zA-Z0-9 _\-+={}\[\]:'`~()&!@]*$/)]],


////



/^[a-zA-Z0-9 _\-+={}\[\];'`~()&!@]*$/



////Exact Fix for onBeforeInputCheck (Lines 297–301 in search-legal-hold.component.ts)
//Replace lines 297–301 with your HOLD_NAME_PATTERN check (and strip/ignore \r or \n on paste if needed, 
// or validate inputEvent.data against SearchLegalHoldComponent.HOLD_NAME_PATTERN):


if (controlName === 'holdName') {
  if (!SearchLegalHoldComponent.HOLD_NAME_PATTERN.test(inputEvent.data)) {
    inputEvent.preventDefault();
    return;
  }
}





////////////////Exact Replacement for Lines 794–893 (legal-hold-shell.component.ts)Replace lines 794–893 with the following:   

private fetchPaginatedRecords(
  criteriaPayload: any,
  currentData: any[],
  neededCount: number,
  onDataUpdated: (data: any[]) => void,
  errorCacheKey: string
): void {
  const startIndex = currentData.length + 1;
  const endIndex = startIndex + 99;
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
        this.fetchPaginatedRecords(criteriaPayload, updatedData, neededCount, onDataUpdated, errorCacheKey);
      } else {
        this.dataLoading = false;
        this.cdr.detectChanges();
      }
    },
    error: (error: any) => {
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
    'individualSearchResult'
  );
}

onEntityGridPageChange(event: { page: number; pageSize: number }): void {
  const criteriaPayload = this.lastEntityCriteria?.customerSearchPayload;
  if (!criteriaPayload) return;
  this.entityCurrentPage = event.page;
  this.fetchPaginatedRecords(
    criteriaPayload,
    this.entityGridData,
    event.page * event.pageSize,
    (updated) => (this.entityGridData = updated),
    'entitySearchResult'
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
    'legalHoldSearchResult'
  );
}


///// regex LH


private static readonly HOLD_NAME_PATTERN = /^[a-zA-Z0-9 _\-+={}\[\];`~()&!@]*$/;


