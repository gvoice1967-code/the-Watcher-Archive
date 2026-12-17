# gitdisk/playlists — default playlists

Stored on git 2026-12-17 (Ralph): the iPod default playlists.
- `christmas.json` — Christmas, 181 songs
- `not-christmas.json` — Not Christmas, 380 songs
- `playlists.json` — manifest the OS reads at startup

Newest creation date first; each entry carries the permanent iPod song
number, title, date and duration. Regenerated on every build from the
Christmas k/m review flags, so adding/removing/swapping songs updates
the playlists and the index together. Both OS editions use them; the
locked public device only sees its demo songs until unlocked.
