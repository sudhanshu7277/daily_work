//Update PaymentParent.tsx (Right Around Lines 911–917)
//In handlePaymentOutput, right after isPositiveAmount is computed:

const rawAmountStr = String(pData.instructedAmount ?? '').trim();
const numericAmount = Number(rawAmountStr);
const isZeroOrNonPositiveAmount =
  rawAmountStr !== '' && (!Number.isFinite(numericAmount) || numericAmount <= 0);
const isPositiveAmount =
  rawAmountStr !== '' && Number.isFinite(numericAmount) && numericAmount > 0;

if (wrapper) {
  wrapper.querySelectorAll('.gab-amount-inline-err').forEach((el) => el.remove());
  if (isZeroOrNonPositiveAmount) {
    const amountParent = wrapper.querySelector<HTMLInputElement>(
      'input[name="instructedAmount"]'
    )?.parentElement;
    if (amountParent) {
      const div = document.createElement('div');
      div.className = 'gab-amount-inline-err';
      div.style.cssText = 'color:#d64545;font-size:11px;margin-top:4px;';
      div.textContent = POSITIVE_AMOUNT_MESSAGE;
      amountParent.appendChild(div);
    }
  }
}

//In PaymentParent.tsx, locate lines 912–915 inside handlePaymentOutput 
// (immediately following the if (wrapper) { ... } block that handles 
// .gab-bic-inline-err):   
// 
// Current lines (lines 912–915):

const rawAmountStr = String(pData.instructedAmount ?? '').trim();
      const numericAmount = Number(rawAmountStr);
      const isPositiveAmount =
        rawAmountStr !== '' && Number.isFinite(numericAmount) && numericAmount > 0;


//Replace those 4 lines with:

const rawAmountStr = String(pData.instructedAmount ?? '').trim();
      const numericAmount = Number(rawAmountStr);
      const isZeroOrNonPositiveAmount =
        rawAmountStr !== '' && (!Number.isFinite(numericAmount) || numericAmount <= 0);
      const isPositiveAmount =
        rawAmountStr !== '' && Number.isFinite(numericAmount) && numericAmount > 0;

      if (wrapper) {
        wrapper.querySelectorAll('.gab-amount-inline-err').forEach((el) => el.remove());
        if (isZeroOrNonPositiveAmount) {
          const amountParent = wrapper.querySelector<HTMLInputElement>(
            'input[name="instructedAmount"]'
          )?.parentElement;
          if (amountParent) {
            const div = document.createElement('div');
            div.className = 'gab-amount-inline-err';
            div.style.cssText = 'color:#d64545;font-size:11px;margin-top:4px;';
            div.textContent = POSITIVE_AMOUNT_MESSAGE;
            amountParent.appendChild(div);
          }
        }
      }


// Also clear .gab-amount-inline-err inside the early if (!pData) guard around line
//  883 right next to .gab-bic-inline-err (if you clear inline errors there) 
// so switching payments never leaves a stale error behind.


