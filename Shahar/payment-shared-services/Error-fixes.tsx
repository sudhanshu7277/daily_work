//Exact Changes in legal-hold-shell.component.ts
// 1. Add class properties + helper method (right above onSearch around line 250)

private readonly LAMBDA_LIMIT_ERROR =
    'Search response exceeds the 6 MiB Lambda response limit. Reduce the page size.';
  private customerChunkSize = 50;
  private entityChunkSize = 50;
  private holdChunkSize = 50;

  private isLambdaPayloadLimitError(error: any): boolean {
    const msg = error?.error?.message || error?.message || '';
    return typeof msg === 'string' && msg.includes(this.LAMBDA_LIMIT_ERROR);
  }


//2. Reset chunk sizes at the top of onSearch (lines 256–258)

this.customerCurrentPage = 1;
    this.entityCurrentPage = 1;
    this.holdCurrentPage = 1;
    this.customerChunkSize = 50;
    this.entityChunkSize = 50;
    this.holdChunkSize = 50;


//3. Handle the 6 MiB retry in onSearch for Customer (lines 338–377)
// Extract the customer search call into a small helper executeCustomerSearch(payload: any) 
// called at line 338 so the retry is clean and never loops infinitely:

private executeCustomerSearch(payload: any): void {
  this.actualCustServ
    .getCustomersEntityAndLegalHoldList(payload)
    .subscribe({
      next: (response: any) => {
        if (response.searchResult && response.searchResult.length) {
          this.availableCustomerResultsCount =
            Number(response?.responsePaginationInfo?.availableResultsCount) || 0;
          this.customerGridData = response.searchResult;
          this.dataLoading = false;
          this.tabSwitchFlag = false;
          this.cacheIndividualAndEntityProfiles('individualSearchResult', []);
          this.cacheIndividualAndEntityProfiles(
            'individualSearchResult',
            response.searchResult
          );
          this.customerGridData =
            this.sessionStorageService.getItem<any>('individualSearchResult');
          this.errorsObject.title = '';
          this.errorsObject.message = '';
          this.cdr.detectChanges();
        }

        if (response.searchResult.length === 0) {
          this.tabSwitchFlag = true;
          this.errorsObject.title = '';
          this.errorsObject.message = 'No profiles found matching the exact search criteria.';
          this.cacheIndividualAndEntityProfiles('individualSearchResult', []);
          this.dataLoading = false;
          this.cdr.detectChanges();
        }
        this.cdr.detectChanges();
      },
      error: (error: any) => {
        const currentEnd = Number(payload?.requestPaginationInfo?.pageEndIndex || 50);
        if (this.isLambdaPayloadLimitError(error) && currentEnd > 10) {
          this.customerChunkSize = 10;
          const retryPayload = JSON.parse(JSON.stringify(payload));
          retryPayload.requestPaginationInfo = {
            ...retryPayload.requestPaginationInfo,
            returnAvailableResultCount: 'true',
            pageStartIndex: '1',
            pageEndIndex: '10'
          };
          if (this.lastCustomerCriteria?.customerSearchPayload) {
            this.lastCustomerCriteria.customerSearchPayload.requestPaginationInfo =
              retryPayload.requestPaginationInfo;
          }
          this.executeCustomerSearch(retryPayload);
          return;
        }

        console.error('Error:', error);
        this.tabSwitchFlag = true;
        this.setSearchError(error);
        this.cacheIndividualAndEntityProfiles('individualSearchResult', []);
        this.dataLoading = false;
        this.cdr.detectChanges();
      }
    });
}


//And inside onSearch (lines 338–377), replace the inline .subscribe(...) with:

this.executeCustomerSearch(criteria.customerSearchPayload);


//You can apply the exact same executeEntitySearch / executeHoldSearch retry 
// pattern to the Entity block at line 280 and Legal Hold block at line 391 so all 
// three tabs automatically fall back from 1..50 to 1..10 on the 6 MiB Lambda error.)


//4. Use chunkSize (and fallback to 10) inside fetchPaginatedRecords
// Update fetchPaginatedRecords so it uses chunkSize (50, or 10 if reduced) and also 
// falls back to 10 if a later page hits the 6 MiB limit:


private fetchPaginatedRecords(
  criteriaPayload: any,
  currentData: any[],
  neededCount: number,
  onDataUpdated: (data: any[]) => void,
  errorCacheKey: string,
  chunkSize = 50,
  onChunkSizeReduced?: (newSize: number) => void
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
      const totalAvailable = Number(
        response?.responsePaginationInfo?.availableResultsCount ?? updatedData.length
      );
      onDataUpdated(updatedData);

      if (newRecords.length > 0 && updatedData.length < Math.min(neededCount, totalAvailable)) {
        this.fetchPaginatedRecords(
          criteriaPayload,
          updatedData,
          neededCount,
          onDataUpdated,
          errorCacheKey,
          chunkSize,
          onChunkSizeReduced
        );
      } else {
        this.dataLoading = false;
        this.cdr.detectChanges();
      }
    },
    error: (error: any) => {
      if (this.isLambdaPayloadLimitError(error) && chunkSize > 10) {
        onChunkSizeReduced?.(10);
        this.fetchPaginatedRecords(
          criteriaPayload,
          currentData,
          neededCount,
          onDataUpdated,
          errorCacheKey,
          10,
          onChunkSizeReduced
        );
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


//And pass this.customerChunkSize / (size) => 
// (this.customerChunkSize = size) (and the Entity/Hold equivalents) 
// in onGridPageChange, onEntityGridPageChange, and onHoldGridPageChange.


