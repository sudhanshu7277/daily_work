


/// Exact Fix

Revert just address.facade.spec.ts lines 555 and 1337 back to '100004':


// src/app/core/facades/address.facade.spec.ts (lines 555 & 1337)
- { replyCode: '1006', expectedCode: '100014' },
+ { replyCode: '1006', expectedCode: '100004' },



pnpm test -- address.facade.spec.ts
git add src/app/core/facades/address.facade.spec.ts
git commit -m "test(CCAGILE-18645): restore expected 100004 code for reply 1006 in address.facade.spec.ts"
git push




