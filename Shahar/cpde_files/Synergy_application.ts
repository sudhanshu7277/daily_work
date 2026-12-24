// Now we have both en.json (lines 60–81) and fr.json (lines 60–81) alongside the full CCAGILE-21106 AC1 and AC2 tables.

// French Line-by-Line Diff (fr.json, lines 60–81)


// Ready-to-Paste JSON Updates (Existing Keys + New 1004 Title/Fallback Keys)
// en.json


"addressValidationSuggestionTitle": "Verify your address",
"addressValidationSuggestionMessage": "The address you entered doesn't meet Canada Post Standards. Please review the suggested address before continuing.",
"addressValidationSuggested": "Suggested: {{address}}",
"addressValidationSuggestedList": "Suggested: [List of addresses]",
"addressValidationEntered": "You entered: {{address}}",
"addressValidationUseSuggested": "USE SUGGESTED",
"addressValidationUseMyAddress": "USE MY ADDRESS",
"addressValidationHardTitle": "Verify your address",
"addressValidationReasonZTitle": "Verify your postal code",
"addressValidationReasonDTitle": "Verify your apartment number",
"addressValidationReasonHTitle": "Verify your house number",
"addressValidationHardReview": "Please review the suggested address before continuing.",
"addressValidationReasonZ": "We couldn't verify the postal code for your address. Please review the suggested address before continuing.",
"addressValidationReasonZReview": "Please review the suggested address before continuing.",
"addressValidationReasonD": "We couldn't verify the apartment number for your address. Please review the suggested address before continuing.",
"addressValidationReasonH": "We couldn't verify the house number for your address. Please review the suggested address before continuing.",
"addressValidationReasonB": "Additional details are needed to verify your address. Please review the suggested address before continuing.",
"addressValidationReasonP": "We couldn't verify the Lockbox, Bag or PO Box information for your address. Please review the suggested address before continuing.",
"addressValidationReasonM": "We found multiple matches for your address. Please review the suggested address before continuing.",
"addressValidationReasonR": "We couldn't verify the delivery method indicator for your address. Please review the suggested address before continuing.",
"addressValidationReasonX": "The address you entered doesn't meet Canada Post Standards. Please review the suggested address before continuing.",
"addressValidationReasonDefaultTitle": "Verify your address",
"addressValidationReasonDefaultBody": "We couldn't verify the address you entered. Please review the address before continuing.",
"addressValidationUnavailableTitle": "Verify your address",
"addressValidationUnavailableBody": "We're unable to verify your address at this time. Please review the suggested address before continuing.",
"addressValidationUnavailableReview": "Please review the suggested address before continuing.",



// fr.json

"addressValidationSuggestionTitle": "Vérifiez votre adresse",
"addressValidationSuggestionMessage": "L'adresse que vous avez saisie ne répond pas aux normes de Postes Canada. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationSuggested": "Suggestion : {{address}}",
"addressValidationSuggestedList": "Suggestion : [Liste des adresses]",
"addressValidationEntered": "Vous avez entré : {{address}}",
"addressValidationUseSuggested": "UTILISER LA SUGGESTION",
"addressValidationUseMyAddress": "UTILISER MON ADRESSE",
"addressValidationHardTitle": "Vérifiez votre adresse",
"addressValidationReasonZTitle": "Vérifiez votre code postal",
"addressValidationReasonDTitle": "Vérifiez votre numéro d'appartement",
"addressValidationReasonHTitle": "Vérifiez votre numéro municipal",
"addressValidationHardReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonZ": "Nous n'avons pas pu vérifier le code postal de votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonZReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonD": "Nous n'avons pas pu vérifier le numéro d'appartement pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonH": "Nous n'avons pas pu vérifier le numéro municipal pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonB": "Des renseignements supplémentaires sont requis pour vérifier votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonP": "Nous n'avons pas pu vérifier les renseignements sur le service de case postale, le sac ou la case postale pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonM": "Nous avons trouvé plusieurs correspondances pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonR": "Nous n'avons pas pu vérifier l'indicateur de mode de livraison pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonX": "L'adresse que vous avez saisie ne répond pas aux normes de Postes Canada. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonDefaultTitle": "Vérifiez votre adresse",
"addressValidationReasonDefaultBody": "Nous n'avons pas pu vérifier l'adresse que vous avez saisie. Veuillez passer en revue l'adresse avant de poursuivre.",
"addressValidationUnavailableTitle": "Vérifiez votre adresse",
"addressValidationUnavailableBody": "Nous ne sommes pas en mesure de vérifier votre adresse pour le moment. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationUnavailableReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",




// updated verbiages

// Here is the complete, final CCAGILE-21106 verbiage for both en.json and 
// fr.json—covering all existing keys (lines 60–81) plus the new 1004 subcode 
// title and default/unknown placeholder keys.


"addressValidationSuggestionTitle": "Verify your address",
"addressValidationSuggestionMessage": "The address you entered doesn't meet Canada Post Standards. Please review the suggested address before continuing.",
"addressValidationSuggested": "Suggested: {{address}}",
"addressValidationEntered": "You entered: {{address}}",
"addressValidationUseSuggested": "USE SUGGESTED",
"addressValidationUseMyAddress": "USE MY ADDRESS",
"addressValidationHardTitle": "Verify your address",
"addressValidationHardReview": "Please review the suggested address before continuing.",
"addressValidationReasonZ": "We couldn't verify the postal code for your address. Please review the suggested address before continuing.",
"addressValidationReasonZReview": "Please review the suggested address before continuing.",
"addressValidationReasonD": "We couldn't verify the apartment number for your address. Please review the suggested address before continuing.",
"addressValidationReasonH": "We couldn't verify the house number for your address. Please review the suggested address before continuing.",
"addressValidationReasonB": "Additional details are needed to verify your address. Please review the suggested address before continuing.",
"addressValidationReasonP": "We couldn't verify the Lockbox, Bag or PO Box information for your address. Please review the suggested address before continuing.",
"addressValidationReasonM": "We found multiple matches for your address. Please review the suggested address before continuing.",
"addressValidationReasonR": "We couldn't verify the delivery method indicator for your address. Please review the suggested address before continuing.",
"addressValidationUnavailableTitle": "Verify your address",
"addressValidationUnavailableBody": "We're unable to verify your address at this time. Please review the suggested address before continuing.",
"addressValidationUnavailableReview": "Please review the suggested address before continuing.",
"addressValidationReturn": "RETURN",
"addressValidationOverride": "OVERRIDE",
"addressValidationChoiceRequired": "Address verification required",
"addressValidationReasonZTitle": "Verify your postal code",
"addressValidationReasonDTitle": "Verify your apartment number",
"addressValidationReasonHTitle": "Verify your house number",
"addressValidationReasonDefaultTitle": "Verify your address",
"addressValidationReasonDefaultBody": "We couldn't verify the address you entered. Please review the address before continuing.",



// fr.json

"addressValidationSuggestionTitle": "Vérifiez votre adresse",
"addressValidationSuggestionMessage": "L'adresse que vous avez saisie ne répond pas aux normes de Postes Canada. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationSuggested": "Suggestion : {{address}}",
"addressValidationEntered": "Vous avez entré : {{address}}",
"addressValidationUseSuggested": "UTILISER LA SUGGESTION",
"addressValidationUseMyAddress": "UTILISER MON ADRESSE",
"addressValidationHardTitle": "Vérifiez votre adresse",
"addressValidationHardReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonZ": "Nous n'avons pas pu vérifier le code postal de votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonZReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonD": "Nous n'avons pas pu vérifier le numéro d'appartement pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonH": "Nous n'avons pas pu vérifier le numéro municipal pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonB": "Des renseignements supplémentaires sont requis pour vérifier votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonP": "Nous n'avons pas pu vérifier les renseignements sur le service de case postale, le sac ou la case postale pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonM": "Nous avons trouvé plusieurs correspondances pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReasonR": "Nous n'avons pas pu vérifier l'indicateur de mode de livraison pour votre adresse. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationUnavailableTitle": "Vérifiez votre adresse",
"addressValidationUnavailableBody": "Nous ne sommes pas en mesure de vérifier votre adresse pour le moment. Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationUnavailableReview": "Veuillez passer en revue l'adresse suggérée avant de poursuivre.",
"addressValidationReturn": "RETOUR",
"addressValidationOverride": "PASSER OUTRE",
"addressValidationChoiceRequired": "Confirmation de l'adresse requise",
"addressValidationReasonZTitle": "Vérifiez votre code postal",
"addressValidationReasonDTitle": "Vérifiez votre numéro d'appartement",
"addressValidationReasonHTitle": "Vérifiez votre numéro municipal",
"addressValidationReasonDefaultTitle": "Vérifiez votre adresse",
"addressValidationReasonDefaultBody": "Nous n'avons pas pu vérifier l'adresse que vous avez saisie. Veuillez passer en revue l'adresse avant de poursuivre.",
