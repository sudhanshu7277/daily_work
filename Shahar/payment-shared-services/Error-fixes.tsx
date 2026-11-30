//Apply This Exact 1-Line Update Across All 3 Grid Components
// multi-level-customer-grid-component.ts (lines 174–183):

if (changes['multiLevelGridData'] && this.multiLevelGridData) {
  const prev = changes['multiLevelGridData'].previousValue;
  const curr = changes['multiLevelGridData'].currentValue;
  if (curr && curr !== prev) {
    this.currentPage = 1;
    this.isLoading = true;
    this.loadError = false;
    this.handleResponse(this.mapApiResponse(curr));
    this.syncColumns();
  }
}


//multi-level-entity-grid-component.ts (lines 173–182):

if (changes['multiLevelGridData'] && this.multiLevelGridData) {
  const prev = changes['multiLevelGridData'].previousValue;
  const curr = changes['multiLevelGridData'].currentValue;
  if (curr && curr !== prev) {
    this.currentPage = 1;
    this.isLoading = true;
    this.loadError = false;
    this.handleResponse(this.mapApiResponse(curr));
    this.syncColumns();
  }
}


//```[cite: 46]

//3. **`multi-level-hold-grid-component.ts` (lines 173–182):**
``//`ts

if (changes['multiLevelGridData'] && this.multiLevelGridData) {
  const prev = changes['multiLevelGridData'].previousValue;
  const curr = changes['multiLevelGridData'].currentValue;
  if (curr && curr !== prev) {
    this.currentPage = 1;
    this.isLoading = true;
    this.loadError = false;
    this.handleResponse(this.mapApiResponse(curr));
    this.syncColumns();
  }
}


//```[cite: 48]

//### Why Nothing Already Working Is Affected
//* **Pagination & lazy loading stay intact:** When navigating pages (e.g., 
// clicking Page 5 or fetching additional records beyond the initial 100), 
// `preserveGrid` is set to `true` before updating `multiLevelGridData`, so 
// `ngOnChanges` returns early at line 170 without resetting `currentPage`[cite: 32, 46, 48].
//* **Subsequent searches always start at Page 1:** When executing a new search
//  (Individual, Entity, or Legal Hold), `preserveGrid` is `false`, so 
// `this.currentPage = 1;` runs before `handleResponse(...)` slices the first page (`0..pageSize`)[cite: 32, 36, 46, 48].



