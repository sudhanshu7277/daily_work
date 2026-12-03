//Here are the exact updated versions of all three functions in 
// legal-hold-shell.component.ts (lines 783–879) matching your current screenshots:


onGridPageChange(event: { page: number; pageSize: number }): void {
  const criteriaPayload = this.lastCustomerCriteria?.customerSearchPayload;
  if (!criteriaPayload) return;
  const startIndex = this.customerGridData.length + 1;
  const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);
  const payload = JSON.parse(JSON.stringify(criteriaPayload));
  payload.requestPaginationInfo = {
    returnAvailableResultCount: 'true',
    pageStartIndex: String(startIndex),
    pageEndIndex: String(endIndex),
  };

  this.actualCustServ.getCustomersEntityAndLegalHoldList(payload).subscribe({
    next: (response: any) => {
      const newRecords = response?.searchResult || [];
      this.customerGridData = [...this.customerGridData, ...newRecords];
      this.cdr.detectChanges();
    },
    error: (error: any) => {
      console.error('Error:', error);
      this.tabSwitchFlag = true;
      const errorMessage = error && 'Unable to load additional pages. Please refresh the page';
      this.setSearchError(errorMessage);
      this.cacheIndividualAndEntityProfiles('individualSearchResult', []);
      this.cdr.detectChanges();
    },
  });
}

onEntityGridPageChange(event: { page: number; pageSize: number }): void {
  const criteriaPayload = this.lastEntityCriteria?.customerSearchPayload;
  if (!criteriaPayload) return;
  const startIndex = this.entityGridData.length + 1;
  const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);
  const payload = JSON.parse(JSON.stringify(criteriaPayload));
  payload.requestPaginationInfo = {
    returnAvailableResultCount: 'true',
    pageStartIndex: String(startIndex),
    pageEndIndex: String(endIndex),
  };

  this.actualCustServ.getCustomersEntityAndLegalHoldList(payload).subscribe({
    next: (response: any) => {
      const newRecords = response?.searchResult || [];
      this.entityGridData = [...this.entityGridData, ...newRecords];
      this.cdr.detectChanges();
    },
    error: (error: any) => {
      console.error('Error:', error);
      this.tabSwitchFlag = true;
      const errorMessage = error && 'Unable to load additional pages. Please refresh the page';
      this.setSearchError(errorMessage);
      this.cacheIndividualAndEntityProfiles('entitySearchResult', []);
      this.cdr.detectChanges();
    },
  });
}

onHoldGridPageChange(event: { page: number; pageSize: number }): void {
  const criteriaPayload = this.lastHoldCriteria?.legalSearchPayload;
  if (!criteriaPayload) return;
  const startIndex = this.legalHoldGridData.length + 1;
  const endIndex = Math.max(startIndex + 99, event.page * event.pageSize);
  const payload = JSON.parse(JSON.stringify(criteriaPayload));
  payload.requestPaginationInfo = {
    returnAvailableResultCount: 'true',
    pageStartIndex: String(startIndex),
    pageEndIndex: String(endIndex),
  };

  this.actualCustServ.getCustomersEntityAndLegalHoldList(payload).subscribe({
    next: (response: any) => {
      const newRecords = response?.searchResult || [];
      this.legalHoldGridData = [...this.legalHoldGridData, ...newRecords];
      this.cdr.detectChanges();
    },
    error: (error: any) => {
      console.error('Error:', error);
      this.tabSwitchFlag = true;
      const errorMessage = error && 'Unable to load additional pages. Please refresh the page';
      this.setSearchError(errorMessage);
      this.tabSwitchFlag = true;
      this.cacheIndividualAndEntityProfiles('legalHoldSearchResult', []);
      this.cdr.detectChanges();
    },
  });
}

