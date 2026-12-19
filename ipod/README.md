# FLOGGING MARS iPod — RC 3.0.0-rc36

One model (FM-POD-1, Black Metallic LED design), ONE device, ONE link. No BIOS.

- Canonical entry: `ipod/` (GitHub prime; house Mac mirror same path).
- Cloned demo device: `ipod-demo/` parallels this release in every way
  except all songs are unlocked with no identity gate (Ralph 2026-12-18):
  https://gvoice1967-code.github.io/the-Watcher-Archive/ipod-demo/
  No separate admin/public links. Old paths (`public/`, `mine/`, `admin/`,
  `black/`) serve the same single device for backward compatibility only.
- `os/device-os.js` — public identity (rc33, Ralph 2026-12-18): NO
  admin on the public release — no local-net admin, no admin login,
  no passkey. Supporter unlocked with donation email+key; otherwise
  Locked demos (3 demo MP3s embedded via `public/bundled-*.js`).
  Settings shows the identity state with supporter sign-in/sign-out.
  The cloned demo needs no admin either: all songs unlocked.
  Security note: this is a client-side gate on static hosting, not
  server-enforced access control.
- OS auto-updates at startup (cache-bust build rc36-20261219-touch-perf: versioned ?v= OS/index/playlist URLs, no-store fetch, no-cache shell metas, old localStorage OS keys cleared; cached offline copy only under the new build key).
- `gitdisk/index.json` — 614 songs, newest creation date first; updated by
  Remy whenever songs are added/removed, no verification needed.
- `gitdisk/access.json` — SHA-256(email:key) grants only, no emails/keys stored.
- `gitdisk/playlists/` — default playlists stored on git: `newest-10.json`
  (10), `christmas.json` (190),
  `not-christmas.json` (424), `playlists.json` manifest;
  both OS editions load them at startup (Newest 10 / Christmas / Not
  Christmas in Menu > Playlists).
- rc36 (Ralph 2026-12-19): touch-lag fix — wheel rect cached per drag (no layout read per pointermove), wheel-step list renders coalesced to one per frame, sorted list cached (no 612-song re-sort per step), video/visualizer/pulse capped ~30fps with reused analyser buffers and quantized glow updates, cached logo/title truncation. Audio rc35, design, identity, counts (612 incl. held-post take) otherwise untouched.
- rc35 (Ralph 2026-12-18): audio resume fix — never hand back to the WebAudio graph deck until AudioContext is proven running after app switch (iOS 'interrupted' graph = silence/static while play() resolves); stay on the direct deck otherwise, explicit Play falls back direct, late play() no longer pauses the current deck. Design/app-switch/counts untouched (604).
- rc34 (Ralph 2026-12-18): design-parity cache bump (public and demo
  share the identical Black Metallic LED template; only identity CFG
  differs — public locked/supporter, demo all-unlocked) plus
  app-switch freeze fix: time-boxed audio handoff play() with
  generation guard, visibility/pageshow/focus/online/resume
  reconciliation, stuck wheel/pointer/drag state reset, stale
  Loading/boot/rAF recovery, deck-aware video/visualizer/pulse,
  time-boxed data fetches. Songs/counts/playlists/design untouched
  (604).
- rc33 (Ralph 2026-12-18): admin removed from the public release
  (above); demo kept all-unlocked. Songs, playlists (incl. Newest 10
  and My Playlists), background audio, EQ, visualizer and counts
  untouched.
- rc32 (Ralph 2026-12-18): built-in Newest 10 playlist on all OS
  editions (release + cloned demo; house mirror via prime OS / mirror
  copy). Dynamic: computed live from the loaded index every render,
  creation date desc with song-number desc tiebreak, first 10, so the
  recent newest songs roll in automatically as songs are added; the
  gitdisk `newest-10.json` snapshot regenerates every build. Locked
  release resolves only demo songs until unlock, identity unchanged;
  everything else untouched. Counts unchanged.
- rc31 (Ralph 2026-12-18): My Playlists, like a real iPod. Menu >
  Playlists: create and name your own playlists, add songs (search +
  tap to add/remove, order added is play order), remove and reorder
  (Edit: select, Move Up/Down, Remove), rename, delete; Now Playing
  "+ Playlist" adds the current song. Stored only on the device
  (localStorage, separate for release and demo), resolving song
  numbers against the live index; default Christmas / Not Christmas
  playlists and everything else untouched. Counts unchanged.
- rc30 (Ralph 2026-12-18): background audio fix + passkey. iOS suspends
  the WebAudio EQ/visualizer graph on lock/background (music showed
  playing, went silent); foreground keeps au through the graph, hidden
  with Background on hands the same song/position to a direct media
  element (no graph) with lock-screen Media Session controls, and
  returning hands back with EQ/visualizer/pulse restored. Passkey:
  one-time Face ID registration + silent stay-logged-in session check
  against the Mac listener (Tailscale Funnel); passkeys are bound to
  the listener domain, so prime github.io keeps existing
  local-net/login/supporter identity as fallback until the final
  domain is chosen and Ralph re-registers once there. Counts unchanged.
- rc27 (Ralph): "Don't put visualizer in a smaller video window;
  playback screen is the video; no duplication of main visualizer,
  only one" — visualizer rendering removed from inside the video
  canvas entirely (animated cover/logo/title/progress only); the single
  main visualizer remains below Now Playing with its styles/settings.
- rc26 (Ralph): "Pulse the edge glow to the music" — the thin source-color
  edge glow (purple GitHub / green house / red all-down / yellow loading,
  color meaning unchanged) breathes with the playing music via the shared
  WebAudio analyser (level+bass envelope, fast attack/slow release, subtle
  swell, never strobe). Settings toggle "Pulse glow to music", default on;
  prefers-reduced-motion holds it still; paused/no audio/hidden rests at
  the thin edge; no autoplay. If the analyser is unavailable/silent (CORS),
  a gentle breathing fallback runs only while playing. EQ, visualizer and
  background audio share the same graph and are unchanged.
- rc25 (Ralph): one device/one link (above); video is the Now Playing display itself
  (animated cover pan/zoom, FLOGGING MARS logo, title, progress;
  synced to the MP3). No Video/Music toggle, no Videos menu option;
  it just is. Full button remains. Visualizer settings remain.
  Locked limits: demos only until admin/supporter identity, canvas
  renders from cover art, gitdisk video recipes stay admin access.
- rc23 glow (Ralph): YELLOW while loading a song / waiting on network
  (source test, index fetch, buffering/retry; status pill Loading),
  transient back to source color; cool thin edge glow only (no halo) purple on GitHub primary,
  green on house mirror (LAN/Tailscale), RED when all down (Offline);
  updates with status-bar pill on re-test/failover.
- rc23 sort (Ralph): clean sort pill on All/Christmas/Not Christmas/
  Videos lists (header right): Newest first (default, creation date),
  Oldest first, Title A-Z, Title Z-A; persists globally in local
  storage, tap/click + wheel friendly, playing queue untouched.
- rc23 (Ralph): little status bar indicates the live server (GitHub /
  House / House TS / Cache pill, updates on re-test/failover; Settings
  source line retained). Desktop accommodation: viewport >=900px with
  hover+fine pointer gives song/video lists real scroll (scrollbar,
  mouse wheel, drag; full list rendered, selection kept visible);
  phone behavior unchanged (wheel-driven window, Now Playing never
  scrolls). Default All/Christmas/Not Christmas/Videos newest first
  by song creation date (index sorted desc; OS re-sorts defensively).
- Dual-source (rc22, Ralph): GitHub is PRIMARY, Ralph's house Mac site
  (Apache :8081) is the MIRROR. Shell and OS test GitHub first (2.5s
  health-file timeout), fall to the house mirror when GitHub does not
  respond, re-test on startup and every 5 minutes, and return to GitHub
  when it answers; Settings shows the live source. Index/playlists/
  access/demo chunks follow the chosen source; MP3 URLs are absolute.
  Limit: an HTTPS GitHub shell cannot fetch the HTTP house mirror
  (mixed content) until DDNS+HTTPS; locally served shells test GitHub
  fine; cached OS covers both-down.
- Unbreak (rc21): shell fetches the current OS with a timestamp query (a
  cached shell no longer pins its own old build forever, which left the
  white/old iPod in place); wheel volume is visible in Now Playing
  (Vol %) and a stored 0 no longer silently mutes future sessions;
  rotation no longer builds the audio graph before a tap; play/pause
  updates only the Play button label (no full re-render flicker); any
  tap on the device dismisses the boot screen; a late index load no
  longer resets a song already started; public demo chunks load direct.
  Nothing else changed: design, playlists, EQ, visualizer, wheel lists.
- QC fix (rc20): visualizer/video animation loops no longer pile up;
  song end / lock-screen Next no longer yank you out of browsing; 7s retry
  covers stalled loads, broken queues stop after one pass, Pause cancels
  retry; lock-screen play/pause/next/prev correct; progress no longer
  resets to 0:00 on button presses; shuffle never repeats back-to-back and
  Prev retraces shuffle history; wheel rotation on Now Playing is volume
  (persisted); public Settings fits short phones, unlock draft preserved,
  wrong-key failure shown, key masked; tooltip no longer blocks buttons.
- EQ fix (rc19): EQ graph connects inside the tap before the song loads
  (was after play, and any transient play error killed EQ/visualizer for
  the session); 5 bands 60/230/910/3.6k/14k, lowshelf+peaking+highshelf,
  ±15 dB with dB readouts, manual slider drag, gains applied live.
- List fit (rc18): song/video lists measure the LCD and render exactly the
  rows that fit (9 on iPhone 375x812, was a fixed 11 with the bottom 2 rows
  cut off and the last songs selectable below the visible screen); selection
  always visible, wheel still scrolls. Now Playing buttons are an equal
  3-column grid at 12.5px so every label fits; cover grows to 156px;
  red LED wheel dot orbits the actual wheel width.
- Buttons fit + readable, BOTH devices (rc16): Now Playing controls wrap
  3-across over two rows with full labels (Shuffle / Loop off|song|playlist /
  Play|Pause / Spectrum|Neon Wave|Orbit|Fireworks / Video|Music / Full), 13px
  bright text, no truncation, no cut-off at the LCD bottom: cover capped 156px
  and flexes down, visualizer capped 54px, tighter spacing, error line is an overlay pill
  reserving no height, wheel 208px. Now Playing never scrolls.
- Interface fit (rc14): every non-list screen (Now Playing, Menu, Settings,
  About) is sized to fit the LCD exactly — no scrolling; content compacted
  (cover/viz/toggles, 2x2 settings grid, 4-across viz styles, side-by-side
  unlock inputs, compact legal; rc12 Now Playing fit retained). Lists (All/Christmas/Not Christmas/Videos)
  are the only scrolling screens and scroll with the click wheel (selection
  window, header fixed).
- Design (rc10 polish): true-black brushed metal, OLED-black LCD, refined red
  LED accents, SVG wheel/lock icons, hairline dividers, flat modern controls.
- Boot display (rc17): liked startup static — prominent animated TV static
  behind/around the FLOGGING MARS logo, swaying Remy and random Bible verse;
  holds 7 seconds or a tap/click (whichever first), static thins over the
  full hold, then fades to Now Playing. Boot content flex-fits the LCD at
  any height (logo/Remy shrink, verse/meta/hint never cut off, no scroll).
- LCD scrolls only from the click wheel / device controls, like a real iPod:
  no LCD swipe, mouse-wheel, scrollbar or browser-page scrolling.
- Scroll wheel (rc11/rc12): rotating the wheel scrolls the display --
  selection + list on Menu/All/Christmas/Not Christmas/Videos, screen scroll
  on Settings/About. Now Playing NEVER scrolls: fixed fit-to-LCD column,
  flexible artwork/video, clamped title, readable two-row button grid (rc16, full labels, no truncation, no cut-off, both devices). Active-pointer tracking (no pointer capture stealing
  button clicks), touch-action none on wheel buttons/center, touch fallback,
  red LED dot orbits the ring as you turn.
- Features: Now Playing default, All default, shuffle, loop song/playlist,
  EQ + 4-style color visualizer (Spectrum, Neon Wave, Orbit, Fireworks; tap
  visualizer or Viz button to cycle, choice saved), background audio, Support Me, tooltip checkbox,
  About/Read Me legal in Settings, 7s load retry then skip/indicate.
- `gitdisk/videos/` — one generated video per MP3 (`.fmvid` recipes + manifest),
  admin access only; rc25 one-device Now Playing display is the video.
- Backend: `~/workspace/flogging-mars-ipod-system/` (build.py, manage.py, make_videos.py, OS copies).
