// FINAL CHANGES

// Perfect—now we can see onSearch(criteria: any): void in legal-hold-shell.component.ts
//  (lines 250–420) in full.   Here is the exact, complete diff across all files so that:
// The complete grid hides and shows the spinner during lazy loading (matching your existing UI).Clicking 
// Page 7 or Page 28 fetches the records and lands directly on Page 7 or Page 28 
// after the spinner finishes.Running a fresh search, clicking Clear, or switching tabs
//  cleanly resets to Page 1.1. legal-hold-shell.component.ts

//Add the 3 page-tracker properties on LegalHoldShellComponent (near customerGridData, entityGridData, legalHoldGridData):

customerCurrentPage = 1;
entityCurrentPage = 1;
holdCurrentPage = 1;


//Inside onClearResults() (around line 143): Add the 3 resets right after this.dataLoading = false;:

this.customerCurrentPage = 1;
this.entityCurrentPage = 1;
this.holdCurrentPage = 1;


//Inside onSearch(criteria: any) (line 254, right after if (!criteria || Object.keys(criteria).length === 0) 
// return;): Add the same 3 resets so a second search without clicking Clear also starts on Page 1:

this.customerCurrentPage = 1;
this.entityCurrentPage = 1;
this.holdCurrentPage = 1;

//Inside onGridPageChange (line 785): Save event.page and support direct page jumps:

this.customerCurrentPage = event.page;
const startIndex = this.customerGridData.length + 1;
const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);


//Inside onEntityGridPageChange (line 818): Save event.page and support direct page jumps:

this.entityCurrentPage = event.page;
const startIndex = this.entityGridData.length + 1;
const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);

//Inside onHoldGridPageChange (line 850): Save event.page and support direct page jumps:

this.holdCurrentPage = event.page;
const startIndex = this.legalHoldGridData.length + 1;
const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);


// 2. legal-hold-shell.component.html
//Keep your original @if conditions and [hidden] structure 100% as-is—just add the [currentPage] input binding to each of the three grid tags:

On <multi-level-customer-grid ...>: add [currentPage]="customerCurrentPage"

On <multi-level-entity-grid ...>: add [currentPage]="entityCurrentPage"

On <multi-level-hold-grid ...>: add [currentPage]="holdCurrentPage

//3. Grid Components (multi-level-hold-grid-component.ts, multi-level-customer-grid-component.ts, multi-level-entity-grid-component.ts)
//Change currentPage = 1; to an @Input() on each grid class:

@Input() currentPage = 1;

//In ngOnChanges: Check prev === undefined (isInitialMount) and isAppend so remounting after dataLoading = false preserves
//  [currentPage]="7" (or "28"), while a fresh data replacement resets to 1:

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

