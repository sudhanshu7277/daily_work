Questions – CCAGILE-21106 (Canada Post error modals)

1) Blocker – What is the party-v2 code for "Unavailable" in the PostalManagementValidationCode table (Foreign is "100002")? Without it, Continue on the 1005/empty-response modal fails with a 500 error.

2) The ticket says Canada only, but the US validation prompt from CCAGILE-20695 is still active. Should US addresses keep the prompt or not?

3) Please confirm the behaviour for these cases:
 a) 1001/1002 with no suggested address – currently saves silently.
 b) X with no suggested address – currently shows the generic 1004 modal.
 c) Account address – does not call Canada Post validation at all. Is it in scope?

4) Should the "Resulting return code" from the ticket table (e.g. InvalidPostalCode) be saved when the user clicks Override? Currently it is not.

5) Please confirm or provide:
 a) French for the 1004 title and for the CONTINUE / CANCEL / ACCEPT buttons (not in the ticket; temporary text used for now).
 b) "disponibleà" in the 1005 French text – we corrected it to "disponible à".
 c) Unavailable modal – we used the first sentence of the message as the title. OK?
 d) Z wording differs from the other subcodes ("review the address" / "corrections"). Should Z keep its own text? Currently all subcodes share one review line.

QA note: until #1 is answered, Continue on the unavailable modal will not save. This is a known dependency.