// 1. legal-hold-shell.component.html (Lines 101–138)
// Move the entity and hold @if blocks inside <div [hidden]="dataLoading"> 
// and remove && !dataLoading from both—matching customer (line 102) so the 
// loading spinner displays while keeping all three grids mounted in the DOM without resetting currentPage to 1:

<div [hidden]="dataLoading">
    @if (currentTab === 'customer' && customerGridData.length && !tabSwitchFlag) {
      <multi-level-customer-grid #customerSearchGridRef
        [multiLevelGridData]="customerGridData"
        [searchSummary]="searchSummary"
        [deselectByOcifId]="deletedProfileEcifId"
        [totalCount]="availableCustomerResultsCount"
        (pageChange)="onGridPageChange($event)"
        (selectionChanged)="handleSelectionChange($event)"
        (removeProfile)="handleRemoveProfile($event)">
      </multi-level-customer-grid>
    }

    @if (currentTab === 'entity' && entityGridData.length && !tabSwitchFlag) {
      <multi-level-entity-grid #entityAgGrid
        [multiLevelGridData]="entityGridData"
        [searchSummary]="searchSummary"
        [deselectByOcifId]="deletedProfileEcifId"
        [totalCount]="availableEntityResultsCount"
        (pageChange)="onEntityGridPageChange($event)"
        (selectionChanged)="handleSelectionChange($event)"
        (removeProfile)="handleRemoveProfile($event)">
      </multi-level-entity-grid>
    }

    @if (currentTab === 'hold' && legalHoldGridData.length && !tabSwitchFlag) {
      <multi-level-hold-grid #legalHoldGridRef
        [multiLevelGridData]="legalHoldGridData"
        [searchSummary]="searchSummary"
        [deselectByOcifId]="deletedProfileEcifId"
        [totalCount]="availableHoldResultsCount"
        (pageChange)="onHoldGridPageChange($event)"
        (selectionChanged)="handleSelectionChange($event)"
        (removeProfile)="handleRemoveProfile($event)">
      </multi-level-hold-grid>
    }
  </div>


// 2. legal-hold-shell.component.ts (Lines 787, 820, 852)Keep this.dataLoading = true 
// and this.dataLoading = false untouched so the spinner continues working, 
// and update endIndex in all three methods so direct jumps to later pages (e.g., 
// jumping straight from Page 1 to Page 28) fetch up to event.page * event.pageSize in a single request:  

//Line 787 (onGridPageChange):

const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);

//Line 820 (onEntityGridPageChange):

const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);

//Line 852 (onHoldGridPageChange):

const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);

//3. Grid Components (ngOnChanges, Lines 173–183)Update ngOnChanges in all 
// three grid files so this.currentPage = 1; runs only on a new search, 
// not when lazy pagination appends more records (isAppend):   

if (changes['multiLevelGridData'] && this.multiLevelGridData) {
  const prev = changes['multiLevelGridData'].previousValue;
  const curr = changes['multiLevelGridData'].currentValue;
  if (curr && curr !== prev) {
    const isAppend =
      Array.isArray(prev) &&
      prev.length > 0 &&
      curr.length > prev.length &&
      curr[0] === prev[0];

    if (!isAppend) {
      this.currentPage = 1;
    }
    this.isLoading = true;
    this.loadError = false;
    this.handleResponse(this.mapApiResponse(curr));
    this.syncColumns();
  }
}


// more changes


//1. legal-hold-shell.component.ts
//Add 3 properties on LegalHoldShellComponent (near customerGridData, entityGridData, legalHoldGridData):

customerCurrentPage = 1;
entityCurrentPage = 1;
holdCurrentPage = 1;


//Reset them to 1 inside your search handler (onSearch / wherever customerGridData = [] 
// / legalHoldGridData = [] is cleared on a new search):


this.customerCurrentPage = 1;
this.entityCurrentPage = 1;
this.holdCurrentPage = 1;


//Save event.page inside your three *GridPageChange methods (right after if (!criteriaPayload) return;):

In onGridPageChange: this.customerCurrentPage = event.page;

In onEntityGridPageChange: this.entityCurrentPage = event.page;

In onHoldGridPageChange: this.holdCurrentPage = event.page;

//2. legal-hold-shell.component.html
//Keep your original @if conditions and [hidden] structure 100% as-is—just add the [currentPage] binding on each of the three grid tags:

On <multi-level-customer-grid ...>: add [currentPage]="customerCurrentPage"

On <multi-level-entity-grid ...>: add [currentPage]="entityCurrentPage"

On <multi-level-hold-grid ...>: add [currentPage]="holdCurrentPage"

//3. Grid Components (multi-level-hold-grid-component.ts, multi-level-customer-grid-component.ts, multi-level-entity-grid-component.ts)
//Change currentPage = 1; to an @Input() on each grid class:

@Input() currentPage = 1;

//In ngOnChanges (lines 173–183): Do not overwrite this.currentPage = 1; 
// when previousValue is undefined (which happens when the grid remounts after dataLoading turns false with [currentPage]="7"):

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