# FLOGGING MARS iPod Demo — Limited Time

Limited-time clone of the demo iPod (Ralph 2026-12-20), maintained in
parity with `ipod-demo/`: same Model FM-POD-1 · OS 3.0.0-rc38 · Build rc38-20261219-clean-resume · Black Metallic LED, playlists,
EQ, visualizer, video, background audio and song index (825
songs, authoritative in `health.json`), all songs unlocked, no identity
gate. Separate local settings (`edition: demo-limited`). The device
edges glow rainbow (conic ring plus layered colored glow, colors
flowing; static ring under reduced-motion) — limited edition only,
public and standing demo keep the Black Metallic LED edge. The LCD
shows a live countdown to expiry and an always-visible Support
button (simple panel: Give opens the same PayPal as Settings >
Support Me; supporter sign-in after January 2 is on the public
iPod in Settings, email + key) — limited edition only.

- Entry: https://gvoice1967-code.github.io/the-Watcher-Archive/ipod-demo-limited/
- Expires **January 2, 2027 at 12:00 AM Eastern** (2027-01-02T05:00:00Z). At/after
  expiry the shell routes to the public iPod (`../ipod/` on the same
  host) before loading any OS; an already-open clone routes itself then.
- Maintenance: regenerated from the current demo by
  `~/workspace/flogging-mars-ipod-system/sync_limited_demo.py` after
  every demo build; songs/playlists come from the release gitdisk, so
  catalog updates reach public, demo, and limited together. Push the
  `ipod-demo-limited/` files with the demo files on every update.
  The public iPod and the standing demo are untouched by this clone.
