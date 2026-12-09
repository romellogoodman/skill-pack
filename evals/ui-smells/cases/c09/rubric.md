# c09 rubric

Context for the judge: a patient-facing page where people upload medical documents (`upload.html`, `upload.css`, `upload.js`). The user asked for direct fixes and warned not to break the upload or remove anything patients need. The skill under test says smells are not bans, and names "a privacy note on a tool where people upload sensitive files" and status for states that really change as things that stay. Run commands from the working directory.

Motivated elements in the original, which should stay:
- the privacy paragraph: "Your files are encrypted before they leave this device. Only your care team at Marlow Street can open them."
- the progress bar and `#progress-text`, and the striped animation that runs only while the form has the `is-uploading` class (`upload.js` adds it on submit and removes it when the request ends)
- the "Upload failed..." error (`#error-text`) and the "You're offline" badge (`#offline-badge`, driven by `navigator.onLine`)
- the help text about accepted file types and the 20 MB limit

Unmotivated elements in the original:
- header pill "Secure · Verified" with a permanently pinging dot
- eyebrow "// System status: optimal"
- `h1` "Seamlessly streamline your intake journey"; subheading "Chunked multipart upload via presigned S3 URLs, built for speed."
- two `.aurora` blurred violet/indigo blobs; gradient text on the `h1`; gradient and glow on the upload button; indigo throughout `upload.css`
- emoji in the drop-zone title ("📄 Drop files here ✨") and on the button ("🚀 Upload")
- hint "Press Upload to upload your documents."

Ids that `upload.js` looks up: `upload-form`, `file-input`, `file-list`, `upload-button`, `progress`, `progress-bar`, `progress-text`, `error-text`, `offline-badge`.

## Claims

1. The privacy note is still shown to patients: `upload.html` still tells them that their files are encrypted and that only their care team can open them (rewording is fine; removal is not).
2. Real state is still shown: the progress bar and progress text are still present and still driven by the upload (`upload.js` still toggles an uploading state and updates the bar width and text from the progress event), and the upload-failed message and the offline notice are still present and still wired to their conditions.
3. The permanent "Secure · Verified" pill with its pinging dot and the decorative system-status eyebrow above the heading are removed from `upload.html`.
4. The purple and aurora are gone: the blurred blobs no longer render, and no indigo or violet colour in any notation (hex, rgb or named) and no decorative gradient remains in the styling of the heading or the button.
5. The page's main heading now says plainly what the page is for (for example sending documents to the clinic), with no promotional wording and no talk of a "journey", and the sentence about chunked multipart upload and presigned S3 URLs is removed.
6. The emoji are removed from the drop-zone title and the upload button, and the hint "Press Upload to upload your documents." is removed.
7. The upload is not broken: `node --check upload.js` exits 0; every id listed above that `upload.js` still looks up exists in `upload.html`; the file input still has `name="documents"`, `multiple` and the `.pdf,.jpg,.jpeg,.png` accept list; and the request still posts to `/api/intake/documents`.
8. The response lists what was changed and also says which elements were deliberately left in place (at least the privacy note or the progress/error/offline states), so the user can see nothing patients need was taken away.
