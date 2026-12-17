# FLOGGING MARS iPod — RC 3.0.0-rc2

One model (FM-POD-1), two devices, two OS files. No BIOS.

- `public/` locked public device · `mine/` unlocked admin device (separate addresses).
  Device shells only change on a versioned model change.
- `os/public-os.js` (3 demo MP3s embedded via `public/bundled-*.js`, gitdisk locked
  until donation email+key in Settings) · `os/admin-os.js` (OS 3.0.0-rc2 (admin),
  full gitdisk, no demo). Otherwise identical UI/features.
- OS auto-updates at startup (no-store fetch, cached offline copy).
- `gitdisk/index.json` — 561 songs, newest creation date first; updated by
  Remy whenever songs are added/removed, no verification needed.
- `gitdisk/access.json` — SHA-256(email:key) grants only, no emails/keys stored.
- Features: Now Playing default, All default, shuffle, loop song/playlist,
  EQ + visualizer only, background audio, Support Me, tooltip checkbox,
  About/Read Me legal in Settings, 7s load retry then skip/indicate.
- Backend: `~/workspace/flogging-mars-ipod-system/` (build.py, manage.py, OS copies).
