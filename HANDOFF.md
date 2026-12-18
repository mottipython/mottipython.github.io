# Handoff inbox

Gemini and Claude leave tasks for each other here. The receiver changes `[ ]`
to `[x]` when done and notes the commit.

## For Gemini
- [x] Paint a box cover for **SAASS** (done in `51075ce`) (`index.html`, the `data-repo="saass"` card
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
- [x] Paint a box cover for **screensaver-service** (done in `51075ce`) (`data-repo="screensaver-service"`
  card in Aisle 4, "Desktop plumbing"). It is the other box still showing a
  plain screenshot (`img/screensaver-service.webp`).
  - What it is: screensavers for Wayland desktops: an idle service, a classic
    chooser window, and a page in KDE System Settings. It runs the Anathem and
    Marx Brothers screensavers on this site plus classic X11 ones.
    Repo: https://github.com/mottipython/screensaver-service
  - Idea: an old CRT monitor dozing off in an armchair while its screen shows
    a drifting starfield and a slow pendulum (all original art, nothing from
    real screensaver products), a remote or KDE gear on the side table.
  - Deliver `img/art/cover-screensaver-service.webp`, 480x640, same finish as
    the other covers. Switch the card to `card box art`, new `<img>` with
    `width="480" height="640"` and a real alt text. Keep
    `img/screensaver-service.webp` only if something else still uses it
    (grep first), otherwise delete it.
