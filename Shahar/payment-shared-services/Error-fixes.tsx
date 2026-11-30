//1. Fix '....' → '...' in bulk-upload.component.ts (Lines 254, 258, 263, 266)Right now 
// buildPageNumbers() pushes 4 dots ('....'), so bulk-upload.component.html's @if 
// (p === '...') evaluates to false and falls into <button class="cs-pg-num"> 
// (which has cursor: pointer and &:hover { background: #E8F4FD }). Change those 
// 4 occurrences to 3 dots ('...'):   


buildPageNumbers(): (number | string)[] {
  const pages: (number | string)[] = [];
  const total = this.totalPages();
  const current = this.currentPage();
  if (total <= 7) {
    for (let i = 1; i <= total; i++) pages.push(i);
  } else {
    if (current <= 4) {
      for (let i = 1; i <= 5; i++) pages.push(i);
      pages.push('...');
      pages.push(total);
    } else if (current >= total - 3) {
      pages.push(1);
      pages.push('...');
      for (let i = total - 4; i <= total; i++) pages.push(i);
    } else {
      pages.push(1);
      pages.push('...');
      for (let i = current - 1; i <= current + 1; i++) pages.push(i);
      pages.push('...');
      pages.push(total);
    }
  }
  return pages;
}



//2. Match .cs-pg-dots in bulk-upload.component.scss (Lines 708–719)You already added cursor: default;, 
// user-select: none;, and pointer-events: none; to .cs-pg-dots in bulk-upload.component.scss:   


.cs-pg-dots {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 32px;
  font-size: 13px;
  color: #6b7a8a;
  cursor: default;
  user-select: none;
  pointer-events: none;
}


//```[cite: 53]

//Once `buildPageNumbers()` in `bulk-upload.component.ts` pushes `'...'`
//  instead of `'....'`, Angular will render `<span class="cs-pg-dots">...</span>` so 
// `.cs-pg-dots` actually applies—giving you the exact same non-clickable dots, 
// default arrow cursor, and zero hover highlight as the History tab[cite: 49, 53, 58, 59].