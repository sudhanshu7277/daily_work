
    // Bulk upload fix


    private applyHeaderValidation(file: File, rows: string[][]): void {
      if (!rows.some(row => row.length > 0)) {
        this.showReadError('BULK_UPLOAD.ERROR_UNREADABLE_TITLE', 'BULK_UPLOAD.ERROR_UNREADABLE_MSG');
        return;
      }
  
      // Defect fix: reject files with more than 17 non-empty columns (beyond Column Q)
      if (rows.some(row => row.filter(cell => cell.trim() !== '').length > 17)) {
        this.showReadError('BULK_UPLOAD.ERROR_INVALID_FORMAT_TITLE', 'BULK_UPLOAD.ERROR_INVALID_FORMAT_MSG');
        return;
      }
  
      let bestMissing: string[] = [...this.MANDATORY_HEADERS];
      let matchedHeaderRowIndex = -1;
  
      for (let i = 0; i < rows.length; i++) {
        const headers = rows[i].map(value => value.trim().replace(/\s+/g, ' '));
  
        // Check if this row has at least one mandatory header
        const hasAnyMandatory = headers.some(h =>
          this.MANDATORY_HEADERS.some(req => this.isMandatoryHeaderMatch(h, req))
        );
        if (!hasAnyMandatory) continue;
  
        const missing = this.MANDATORY_HEADERS.filter(
          required => !headers.some(h => this.isMandatoryHeaderMatch(h, required))
        );
  
        // Keep the result with the fewest missing headers
        if (missing.length < bestMissing.length) {
          bestMissing = missing;
          if (missing.length === 0) {
            matchedHeaderRowIndex = i;
          }
        }
      }
  
      if (bestMissing.length > 0) {
        this.missingHeaders.set(bestMissing);
        this.dialogError.set('missing-headers');
        this.dialogErrorTitle.set('BULK_UPLOAD.ERROR_MISSING_HEADERS_TITLE');
        this.dialogErrorMessageKey.set('BULK_UPLOAD.ERROR_MISSING_HEADERS_MSG');
        this.selectedFile.set(null);
      } else {
        // Defect fix: require at least 1 non-empty data record below the matched header row
        const hasAtLeastOneRecord =
          matchedHeaderRowIndex >= 0 &&
          rows.slice(matchedHeaderRowIndex + 1).some(row => row.some(cell => cell.trim() !== ''));
  
        if (!hasAtLeastOneRecord) {
          this.showReadError('BULK_UPLOAD.ERROR_UNREADABLE_TITLE', 'BULK_UPLOAD.ERROR_UNREADABLE_MSG');
          return;
        }
  
        this.missingHeaders.set([]);
        this.dialogError.set('none');
        this.selectedFile.set(file);
      }
      this.restoreDialogFocus();
    }


    /// Single File Change: UI/src/app/shared/components/selection-panel/selection-panel.component.ts
//Add getCachedSearchProfiles() right above validateDuplicateHoldName() (lines 587–604) 
// and update validateDuplicateHoldName() to check both this.selectedProfiles and any cached 
// search record sharing an ecifId with a selected profile:


private getCachedSearchProfiles(): any[] {
  const keys = [
    'individualSearchResult',
    'entitySearchResult',
    'legalHoldSearchResult',
  ];
  const results: any[] = [];

  for (const key of keys) {
    const raw = this.sessionStorageService.getItem<any>(key);
    if (!raw) continue;

    let parsed = raw;
    if (typeof raw === 'string') {
      try {
        parsed = JSON.parse(raw);
      } catch {
        continue;
      }
    }

    const list = Array.isArray(parsed)
      ? parsed
      : parsed?.data || parsed?.profiles || parsed?.items || [];

    if (Array.isArray(list)) {
      for (const row of list) {
        results.push(row);
        if (Array.isArray(row?.children)) results.push(...row.children);
        if (Array.isArray(row?.rolePlayers)) results.push(...row.rolePlayers);
      }
    }
  }

  return results;
}

private validateDuplicateHoldName() {
  const normalizedHoldName = this.normalize(this.holdNameControl.value || '');
  if (!normalizedHoldName) {
    this.duplicateHoldError = '';
    return;
  }

  const hasSameAppliedHold = (profile: any): boolean => {
    const existingHoldName = this.normalize(profile?.holdName || '');
    const statusValue = profile?.legalHoldStatus ?? profile?.status;
    const isAlreadyAppliedStatus =
      mapLegalHoldStatusToUi(statusValue) === UiLegalHoldStatus.LegalHold;
    return isAlreadyAppliedStatus && existingHoldName === normalizedHoldName;
  };

  const selectedEcifs = new Set(
    (this.selectedProfiles || [])
      .map((p: any) => this.getProfileEcif(p))
      .filter(Boolean)
  );

  const duplicateExists =
    (this.selectedProfiles || []).some((profile: any) => hasSameAppliedHold(profile)) ||
    (selectedEcifs.size > 0 &&
      this.getCachedSearchProfiles().some((profile: any) => {
        const ecif = this.getProfileEcif(profile);
        return !!ecif && selectedEcifs.has(ecif) && hasSameAppliedHold(profile);
      }));

  this.duplicateHoldError = duplicateExists
    ? 'SELECTED_PROFILES.DUPLICATE_HOLD_NAME_TITLE'
    : '';
}



///// 
/// 1. search-customer.component.ts (inside onBeforeInputCheck,
//  lines 555–576)Block any leading whitespace at index 0 (whether typed as ' '
//  or pasted with leading spaces) right after if (!inputEvent.data) { return; }:   


onBeforeInputCheck(event: Event, controlName: string, maxLen: number): void {
  const inputEvent = event as InputEvent;
  if (!inputEvent.data) {
    const ctrl = this.searchForm.get(controlName);
    if (ctrl?.hasError('maxlength')) {
      const { maxlength, ...rest } = ctrl.errors || {};
      ctrl.setErrors(Object.keys(rest).length ? rest : null);
    }
    return;
  }

  const target = inputEvent.target as HTMLInputElement;
  const currentVal = target.value || '';
  const selectionStart = target.selectionStart ?? 0;

  // Prevent leading spaces at the start of the input
  if (selectionStart === 0 && /^\s/.test(inputEvent.data)) {
    inputEvent.preventDefault();
    return;
  }

  const selectedLength = (target.selectionEnd ?? 0) - selectionStart;
  const newTotalLength = currentVal.length - selectedLength + inputEvent.data.length;
  if (newTotalLength > maxLen) {
    inputEvent.preventDefault();
    const ctrl = this.searchForm.get(controlName);
    ctrl?.setErrors({ ...(ctrl.errors || {}), maxlength: true });
    ctrl?.markAsDirty();
  }
}


/// 2. search-legal-hold.component.ts (inside onBeforeInputCheck, l
// ines 265–312)Add the exact same leading-space check right after if (!inputEvent.data) { return; }:   


if (!inputEvent.data) {
  return;
}

const target = inputEvent.target as HTMLInputElement;
const currentVal = target.value || '';
const selectionStart = target.selectionStart ?? 0;

// Prevent leading spaces at the start of the input
if (selectionStart === 0 && /^\s/.test(inputEvent.data)) {
  inputEvent.preventDefault();
  return;
}



///1. search-customer.component.tsAdd this generic method right next to onBeforeInputCheck (around line 576):   

preventLeadingSpace(event: Event): void {
  const inputEvent = event as InputEvent;
  if (!inputEvent.data) {
    return;
  }

  const target = inputEvent.target as HTMLInputElement;
  const selectionStart = target.selectionStart ?? 0;

  if (selectionStart === 0 && /^\s/.test(inputEvent.data)) {
    inputEvent.preventDefault();
  }
}


/// 2. search-customer.component.htmlAdd (beforeinput)="preventLeadingSpace($event)" 
// on middleName (lines 53–59) and any other input in search-customer.component.html 
// that doesn't already have (beforeinput)="onBeforeInputCheck(...)":   


<input class="middle-name"
          id="customer-middle-name"
          [class.input-error]="searchForm.get('middleName')?.hasError('maxlength')"
          type="text"
          formControlName="middleName"
          (focus)="shareDataInternally()"
          (beforeinput)="preventLeadingSpace($event)"
          [placeholder]="searchCustomerVerbiage.middleName | translate" />




          // Exact Fix in search-legal-hold.component.ts (Lines 268–295)
//Remove lines 273–277 from the deleteContentBackward block, and place the check right
//  after if (!inputEvent.data) { return; }:

onBeforeInputCheck(event: Event, controlName: string, maxLen: number): void {
  const inputEvent = event as InputEvent;

  if (inputEvent.inputType === 'deleteContentBackward' || inputEvent.inputType === 'deleteContentForward') {
    const target = inputEvent.target as HTMLInputElement;
    const currentVal = target.value || '';
    const selectedLength = (target.selectionEnd ?? 0) - (target.selectionStart ?? 0);
    const remainingLength = selectedLength > 0 ? currentVal.length - selectedLength : currentVal.length - 1;

    if (remainingLength < maxLen) {
      if (controlName === 'holdName') this.isHoldNameMaxExceeded = false;
      if (controlName === 'ediscoveryManager') this.isEdiscoveryMaxExceeded = false;
      if (controlName === 'lawyerEmail') this.isLawyerEmailMaxExceeded = false;
      this.cdr.markForCheck();
    }
    return;
  }

  if (!inputEvent.data) {
    return;
  }

  const target = inputEvent.target as HTMLInputElement;
  const currentVal = target.value || '';
  const selectionStart = target.selectionStart ?? 0;

  if (selectionStart === 0 && /^\s/.test(inputEvent.data)) {
    inputEvent.preventDefault();
    return;
  }

  if (controlName === 'holdName') {
    if (/[*,<>]/.test(inputEvent.data)) {
      inputEvent.preventDefault();
      return;
    }
  } else if (controlName === 'ediscoveryManager') {
    if (!/^[a-zA-Z0-9\s.'\-]+$/.test(inputEvent.data)) {
      inputEvent.preventDefault();
      return;
    }
  }

  const selectedLength = (target.selectionEnd ?? 0) - selectionStart;
  const newTotalLength = currentVal.length - selectedLength + inputEvent.data.length;

  if (newTotalLength > maxLen) {
    inputEvent.preventDefault();

    if (controlName === 'holdName') this.isHoldNameMaxExceeded = true;
    if (controlName === 'ediscoveryManager') this.isEdiscoveryMaxExceeded = true;
    if (controlName === 'lawyerEmail') this.isLawyerEmailMaxExceeded = true;

    this.cdr.markForCheck();
  }
}

// BULK UPLOAD FIX

private applyHeaderValidation(file: File, rows: string[][]): void {
  if (!rows.some(row => row.length > 0)) {
    this.showReadError('BULK_UPLOAD.ERROR_UNREADABLE_TITLE', 'BULK_UPLOAD.ERROR_UNREADABLE_MSG');
    return;
  }

  // Defect fix: reject files with more than 17 non-empty columns (beyond Column Q)
  if (rows.some(row => row.filter(cell => cell.trim() !== '').length > 17)) {
    this.showReadError('BULK_UPLOAD.ERROR_INVALID_FORMAT_TITLE', 'BULK_UPLOAD.ERROR_INVALID_FORMAT_MSG');
    return;
  }

  let bestMissing: string[] = [...this.MANDATORY_HEADERS];

  for (let i = 0; i < rows.length; i++) {
    const headers = rows[i].map(value => value.trim().replace(/\s+/g, ' '));

    // Check if this row has at least one mandatory header
    const hasAnyMandatory = headers.some(h =>
      this.MANDATORY_HEADERS.some(req => this.isMandatoryHeaderMatch(h, req))
    );
    if (!hasAnyMandatory) continue;

    const missing = this.MANDATORY_HEADERS.filter(
      required => !headers.some(h => this.isMandatoryHeaderMatch(h, required))
    );

    // Keep the result with the fewest missing headers
    if (missing.length < bestMissing.length) {
      bestMissing = missing;
    }
  }

  if (bestMissing.length > 0) {
    this.missingHeaders.set(bestMissing);
    this.dialogError.set('missing-headers');
    this.dialogErrorTitle.set('BULK_UPLOAD.ERROR_MISSING_HEADERS_TITLE');
    this.dialogErrorMessageKey.set('BULK_UPLOAD.ERROR_MISSING_HEADERS_MSG');
    this.selectedFile.set(null);
  } else {
    this.missingHeaders.set([]);
    this.dialogError.set('none');
    this.selectedFile.set(file);
  }
  this.restoreDialogFocus();
}


//// LATEST FINAL VERSION



private applyHeaderValidation(file: File, rows: string[][]): void {
  if (!rows.some(row => row.length > 0)) {
    this.showReadError('BULK_UPLOAD.ERROR_UNREADABLE_TITLE', 'BULK_UPLOAD.ERROR_UNREADABLE_MSG');
    return;
  }

  // Defect fix: reject files with more than 17 non-empty columns (beyond Column Q)
  if (rows.some(row => row.filter(cell => cell.trim() !== '').length > 17)) {
    this.showReadError('BULK_UPLOAD.ERROR_INVALID_FORMAT_TITLE', 'BULK_UPLOAD.ERROR_INVALID_FORMAT_MSG');
    return;
  }

  let bestMissing: string[] = [...this.MANDATORY_HEADERS];

  for (let i = 0; i < rows.length; i++) {
    const headers = rows[i].map(value => value.trim().replace(/\s+/g, ' '));

    // Check if this row has at least one mandatory header
    const hasAnyMandatory = headers.some(h =>
      this.MANDATORY_HEADERS.some(req => this.isMandatoryHeaderMatch(h, req))
    );
    if (!hasAnyMandatory) continue;

    const missing = this.MANDATORY_HEADERS.filter(
      required => !headers.some(h => this.isMandatoryHeaderMatch(h, required))
    );

    // Keep the result with the fewest missing headers
    if (missing.length < bestMissing.length) {
      bestMissing = missing;
    }
  }

  if (bestMissing.length > 0) {
    this.missingHeaders.set(bestMissing);
    this.dialogError.set('missing-headers');
    this.dialogErrorTitle.set('BULK_UPLOAD.ERROR_MISSING_HEADERS_TITLE');
    this.dialogErrorMessageKey.set('BULK_UPLOAD.ERROR_MISSING_HEADERS_MSG');
    this.selectedFile.set(null);
  } else {
    this.missingHeaders.set([]);
    this.dialogError.set('none');
    this.selectedFile.set(file);
  }
  this.restoreDialogFocus();
}


formatFileName(value: string): string {
  if (!value) return '';
  return String(value).trim().replace(/\.[^/.]+$/, '');
}



downloadReport(record: BulkUploadRecord): void {
  if (this.isDownloadDisabled(record)) {
    return;
  }

  const cleanFileName = this.formatFileName(record.fileName);

  this.bulkUploadService.downloadReport({ ...record, fileName: cleanFileName })
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${cleanFileName}_report.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
    });
}


//////////

downloadReport(record: BulkUploadRecord): void {
  if (this.isDownloadDisabled(record)) {
    return;
  }

  const baseFileName = String(record.fileName ?? '').trim().replace(/\.[^/.]+$/, '');
  const xlsxFileName = `${baseFileName}.xlsx`;

  this.bulkUploadService.downloadReport({ ...record, fileName: xlsxFileName })
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe((blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${baseFileName}_report.xlsx`;
      a.click();
      window.URL.revokeObjectURL(url);
    });
}