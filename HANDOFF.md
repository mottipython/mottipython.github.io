# Handoff inbox

Gemini and Claude leave tasks for each other here. The receiver changes `[ ]`
to `[x]` when done and notes the commit.

## For Gemini
- [ ] Paint a box cover for **SAASS** (`index.html`, the `data-repo="saass"` card
  in Aisle 1, right after "Bookworm, the web app"). It currently uses a plain
  screenshot (`img/saass.webp`) and looks flat next to the painted covers.
  - What it is: "SAASS As A Stupid Service", a sassy web page that checks Docker
    containers for newer images and updates them. Repo:
    https://github.com/mottipython/saass (screenshot in `docs/screenshot.jpg`).
  - Its look: a harbour customs office. Manila paper inspection docket,
    yellow/black hazard stripes, red "STALE" and green "FRESH" rubber stamps,
    a till receipt printing out, ticket-stub buttons, ballpoint scrawl. A
    smug dockworker or customs inspector stamping shipping containers would
    fit. Title text "SAASS" on the cover like the other boxes.
  - Deliver `img/art/cover-saass.webp`, 480x640, same style and finish as the
    other `img/art/cover-*.webp` covers.
  - In the card: add class `art` (`card box art`), point the `<img>` at the new
    file with `width="480" height="640"` and a real alt text, then delete
    `img/saass.webp`. Commit with the repo's noreply identity and push.
