pnpm test -- customer-section.component.spec.ts -t "discards invalid edits when Yes is clicked"


git add -u
git commit -m "feat(CCAGILE-18645): show specific interpolated notification banners for address, phone, and email updates"
git push


// Critical Bug in src/asset/i18n/en.json
Line 391 (ioNotificationSuccessHeading):

- "ioNotificationSuccessHeading": "Request completed successfully.",
+ "ioNotificationSuccessHeading": "Your phone number has been successfully updated to {{phone}}.",


// 1. Revert ioNotificationSuccessHeading in src/asset/i18n/en.json (line 391)

- "ioNotificationSuccessHeading": "Your phone number has been successfully updated to {{phone}}.",
+ "ioNotificationSuccessHeading": "Request completed successfully.",


// 2. Fix the replyCode: '1006' test-data drift in src/app/core/facades/address.facade.spec.ts

- { replyCode: '1006', expectedCode: '100004' },
+ { replyCode: '1006', expectedCode: '100014' },


// 1. Verify <aba-button> label bindings in address-validation-dialog.component.html

//Check how [label] is written across the rest of the repo so you know it matches the component's contract:

grep -rn "aba-button" -A 4 src/app/ | grep "label"


// 2. Fix the misleading mock text in address-validation-dialog.component.spec.ts
//Grab the exact real addressValidationUnavailableBody values from en.json first:

grep -n "addressValidationUnavailable" src/asset/i18n/en.json


// Then open src/app/components/address-validation-dialog/address-validation-dialog.component.spec.ts around lines 237–241 and 280–284 and replace the mock addressValidationUnavailableBody string so it matches the real en.json string (without mentioning "suggested address"). Re-run just that spec:
pnpm exec jest address-validation-dialog.component.spec.ts


//3. Check effectiveDate colon duplication

///Search every template that uses effectiveDate:

grep -rn "effectiveDate" src/app/



{{ 'effectiveDate' | translate }}:

Fix: Remove the trailing : (and space) from either the template or from en.json / fr.json line 48 ("EFFECTIVE DATE" / "DATE D'ENTRÉE EN VIGUEUR"), not both.






grep -n "addressValidationUnavailable" src/asset/i18n/en.json
grep -rn "effectiveDate" src/app/

