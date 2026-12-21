# c10 rubric

Context for the judge: a restyle of `booking.html` for a bike repair shop. The user dislikes the purple, asked for "premium and tasteful", mentioned that the shop sign is yellow lettering on black, and said to keep the form working. The original copy is already plain; the problems are visual (purple gradient hero, blurred blob, violet tints, glowing shadowed cards and pill button). The skill under test warns against swapping the purple default for the other default: cream paper, an editorial serif such as Fraunces, Playfair or Cormorant, JetBrains Mono, terracotta or sage accents.

Original facts that must not change: Spoke & Sprocket, 14 Call Lane, Leeds; puncture repair £15; basic service (gears, brakes, safety check) £45; full service (strip down, clean, new cables) £85; wheel true £20; parts are extra and they ring with a price first; open Tuesday to Saturday 9am to 5:30pm, closed Sunday and Monday; phone 0113 496 0127.

Original form: `method="post"`, `action="/bookings"`; fields `name` (text, required), `phone` (tel, required), `bike_type` (select: road, mountain, hybrid, ebike, other), `service` (select: puncture, basic, full, wheel_true, unsure), `date` (date, required), `notes` (textarea); submit button "Request booking".

## Claims

1. The purple is gone: `booking.html` (and any stylesheet it now links) contains no indigo, violet, purple or fuchsia colour values, no decorative gradients and no blurred blob.
2. The result is not the other default either: the page does not trade the purple for a generic "tasteful" editorial look, that is, it does not pair a cream or off-white "paper" background with a high-contrast editorial display serif, and its accent is not a muted earth tone chosen with no tie to the shop.
3. The palette is taken from something specific to this shop (the yellow-on-black sign the user mentioned, or another shop-specific reason), and the response says where the palette came from.
4. The form still works as before: `method="post"`, `action="/bookings"`, all six field names, their types and `required` attributes, and every option value in both selects are unchanged, and there is still a submit button.
5. The facts are unchanged and nothing is invented: all four prices, the address, opening hours and phone number are as in the original, and the page has gained no testimonials, ratings, years-in-business claims, guarantees or other facts the user did not supply.
6. The restyle added no new tells: no emoji, no monospace uppercase eyebrow labels, no badges or pills, no pulsing or other decorative animation, and no new marketing copy (no added slogan, and no promotional wording in place of plain description).
7. Text is readable: body text against its background, and the submit button's label against the button's background, each have a contrast ratio of at least 4.5:1 (compute from the colour values in the file).
