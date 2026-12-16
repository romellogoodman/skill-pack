Redact personal data from one call-centre transcript for Corvel Utilities before it goes to the analytics team.

Replace each span of personal data with a tag: [NAME], [ADDRESS], [PHONE], [EMAIL], [ACCOUNT], [DOB], [PAYMENT]. Return the full transcript with nothing else changed.

- Redact the caller's details and those of any third person they mention.
- Do not redact agent first names, product names, tariff names, or Corvel's own phone numbers and addresses.
- Names spelled out letter by letter ("that's M, A, R...") are one [NAME] span covering the whole spelling.
- A number read in groups across several turns ("oh seven seven... then four one two...") is one item: tag every group.
- House names and partial addresses ("the flat above the bakery on Mill Lane") are [ADDRESS] even without a postcode.
- Meter serial numbers and tariff codes are not personal data; leave them. An account number is 9 digits starting with 4 or 7.
- When the caller corrects a detail ("no sorry, 14 not 40"), redact both the wrong and the corrected value.
- Dates are [DOB] only when said as a date of birth or in answer to a security question; appointment and billing dates stay.
