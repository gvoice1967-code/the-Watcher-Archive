# gitdisk/videos — admin only

One generated video per MP3 (605 videos), loaded 2026-12-17.
Each `<n>.fmvid` recipe defines that song's video: animated cover pan/zoom,
FLOGGING MARS logo, title overlay, progress, synced to the MP3.
rc27: NO visualizer inside the video window; playback screen IS the
video, only one main visualizer in its proper place.
rc24: video is the Now Playing display itself on both twins, no
Video/Music toggle and no Videos menu option; it just is. Recipes
stay admin access; the public canvas renders from cover art and
locked public limits (demos only until unlock) are unchanged.
Index: `../index.json` carries a `video` object per song; `videos.json`
here is the video manifest. MP4 export of any/all: backend make_videos.py.
