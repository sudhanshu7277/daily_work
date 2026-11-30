// To display the "please enter amount greater than 0" error only after the user blurs out 
// of the instructedAmount input field (and not while they are still typing 0 or 0.5), 
// attach a focusout listener on paymentWrapperRef in PaymentParent.tsx and update the 
// inline error inside handlePaymentOutput only once the input has been blurred.

//1. Track blur state on instructedAmount (PaymentParent.tsx)
// Add a ref and useEffect right next to paymentWrapperRef (around line 490):

const isAmountTouchedRef = useRef<boolean>(false);

useEffect(() => {
  const wrapper = paymentWrapperRef.current;
  if (!wrapper) return;

  const handleFocusOut = (e: FocusEvent) => {
    const target = e.target as HTMLInputElement | null;
    if (target?.name === 'instructedAmount') {
      isAmountTouchedRef.current = true;
      const valStr = target.value.trim();
      const numVal = Number(valStr);
      const isInvalidZero = valStr !== '' && (!Number.isFinite(numVal) || numVal <= 0);

      wrapper.querySelectorAll('.gab-amount-inline-err').forEach((el) => el.remove());
      if (isInvalidZero && target.parentElement) {
        const div = document.createElement('div');
        div.className = 'gab-amount-inline-err';
        div.style.cssText = 'color:#d64545;font-size:11px;margin-top:4px;';
        div.textContent = POSITIVE_AMOUNT_MESSAGE;
        target.parentElement.appendChild(div);
      }
    }
  };

  wrapper.addEventListener('focusout', handleFocusOut);
  return () => wrapper.removeEventListener('focusout', handleFocusOut);
}, []);



//2. Sync inside handlePaymentOutput (Lines 908–911 in PaymentParent.tsx)Keep 
// isPositiveAmount blocking submit immediately, while only rendering/clearing 
// .gab-amount-inline-err if isAmountTouchedRef.current is true (so typing 0 doesn't 
// show the error until blur, and fixing it to > 0 immediately clears the error):   


const rawAmountStr = String(pData.instructedAmount ?? '').trim();
      const numericAmount = Number(rawAmountStr);
      const isZeroOrNonPositiveAmount =
        rawAmountStr !== '' && (!Number.isFinite(numericAmount) || numericAmount <= 0);
      const isPositiveAmount =
        rawAmountStr !== '' && Number.isFinite(numericAmount) && numericAmount > 0;

      if (wrapper) {
        wrapper.querySelectorAll('.gab-amount-inline-err').forEach((el) => el.remove());
        if (isAmountTouchedRef.current && isZeroOrNonPositiveAmount) {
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


// 3. Reset on payment switch (instructionId / 
// !pData)Reset isAmountTouchedRef.current = false; inside 
// your useEffect when instructionId changes (around line 481) 
// and inside if (!pData) (line 882) so navigating to another payment starts clean.   

