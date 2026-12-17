# Changelog

All notable releases of **Music Player** are documented here.

## [v1.3.1] - 2026-12-17

### Added & Fixed
- **Android Full-Screen Edge-to-Edge & Display Cutout (`android/MainActivity.kt`)**: Enabled transparent status/navigation bars and `LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES` with live `WindowInsets` injection into `--safe-top` / `--safe-bottom`, eliminating the dark cutout strip behind punch-hole cameras and keeping bottom controls clear of Android gesture bars.
- **Sedang Diputar · Mobile & Mode Hemat Baterai (`src/pages/player.rs`, `assets/main.css`)**: Anchored the brand logo right above the album cover, aligned cover width edge-to-edge with title and seek bar, added clean right-edge fade & ellipsis for long titles, replaced ambiguous standalone checkmark with clear `Offline` pill indicator, made top eyebrow dynamic, and fixed Lite battery-saver mode (removed stray dark `.player-card` box and added lightweight `--dominant` radial backdrop tint).
- **Beranda Mobile & All-Tablet Desktop Mode (`src/pages/home.rs`, `src/state/insights.rs`, `assets/js/perf_mode.js`)**: Synced real-time device hour for accurate time greetings, matched Quick Grid Mix cover to the latest played track, added clear Lite-mode Mini Player separation, and extended full Desktop layout to all tablets (`>= 600px` wide / `>= 1000px` 3-column, including Lenovo Legion Tab Y700 Gen 4 portrait & landscape).
- **Build**: Standalone signed Android `arm64-v8a` APK (`versionCode=1030101`, `9.3 MB`, `v1+v2+v3` signed).

## [v1.3.0] - 2026-12-17

### Added & Redesigned
- **Full Onyx Monochrome 1:1 UI Overhaul (Mobile, Tablet 11"–13", & Web)**:
  - Pure monochrome white-on-Onyx design language (`0%` green accent), full-length wavy seek bar (`0% → 100%`) across all players, flat rigid Spotify-style bottom navbar (`Home | Eksplore | Library | Pengaturan`), transparent Mini Player sides, and `30px` lifted `PlayerBar` on Tablets.
  - Preserved signature **Avatar + Dynamic Time Greeting + Username** & **Wrapped** banner at the top of Home alongside the pure white 5-bar brand logo, custom Obsidian Liked Songs cover, and branded Daily Mix / Top Mixes covers.
  - Clean user-only **Koleksi Kamu** (`Playlist | Album | Podcast | Unduhan`) without random artists or auto-mix clutter, bottom **Penyimpanan Offline** card with *Mode Offline Saja (hemat kuota)*, **Onyx Editorial Recap** card, compact menu **Pengaturan** (`Audio & Suara → Equalizer ›`, `Aplikasi → Tentang Aplikasi ›`), dedicated **Tentang Aplikasi** page, and Pop-up Banner Update.
- **Full Podcast Directory & Isolated Playback (`android/MainActivity.kt`, `src/services/podcast.rs`, `src/pages/podcast.rs`)**:
  - Browse Indonesian & global podcasts across 8 categories (**Populer ID, Horor & Alur Cerita, Komedi, Obrolan & Cerita, Pengembangan Diri, Edukasi & Bisnis, Kriminal & Misteri, Global Populer**) + instant Show & Episode search and direct RSS `.mp3/.m4a` streaming.
  - Dedicated `-15 dtk / +30 dtk` skip, native `1.0×–2.0×` playback speed (`MediaPlayer.playbackParams`), auto-resume per episode, and 100% isolation (`pod:` prefix) so podcasts never mix into Music Smart Radio, Autoplay, Daily Mix, or Recap Top Songs.
- **HD Anti-Blur IG Story & WhatsApp Status Share Cards (`assets/js/share_card.js`, `android/UiExtras.kt`, `src/components/share_sheet.rs`)**:
  - Real pixel color sampling from actual album cover art (monochrome covers stay sleek charcoal-ash `#232326`), auto-upgrade cover art to `1200px`, 1.5× supersampling downsampled to exact native `1080×1920` JPEG 95% with anti-banding dither (prevents Instagram/WhatsApp quality crushing), direct Instagram Story & WhatsApp sharing in a sleek 2-row dock (`Kotak` / `Polos`), plus `2K` (`1440×2560`) lossless PNG save to Gallery.

### Fixed
- **Auto Download OFF Storage Leak**: Defaulted auto-offline to `false`, switched non-auto streaming to ephemeral `cacheDir/stream_tmp` (max 2 files, auto-pruned, 0 MB permanent storage), and skipped background preloads when Auto Download is disabled.
- **Mid-Song Skips, Random Playback Stops & Airplane Mode → Data Restart**: Added `loadAudioWithDuration` / `mpExpectedDurMs` guard against premature EOF/crossfade on growing streams, fixed `.part → .m4a` rename race, added 5× retry + 11s buffer stall watchdog, replaced WebView `online` reload with native `ConnectivityManager.NetworkCallback` that never interrupts offline playback, and added automatic WebView cache + legacy auto-cache cleanup on APK upgrade (`schema_version = 130`).

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=1030001`, `9.2 MB`, `v1+v2+v3` signed, 94/94 Rust unit tests passing).

## [v1.2.3] - 2026-12-02

### Added & Upgraded
- **Spotify-Style Artist Monthly Listeners & Real Popular Tracks (`android/MainActivity.kt`, `tools/ytm_server.py`, `src/pages/artist.rs`, `src/components/song_row.rs`, `src/state/catalog_rank.rs`, `src/services/source.rs`)**:
  - Fetches live YouTube Music **monthly audience / listeners** (`monthlyListenerCount`, with subscriber fallback) and renders formatted Indonesian counts right below the artist name (`16,1 jt pendengar bulanan`).
  - Extracts real artist **Top Songs** (up to 25 ranked tracks via InnerTube `browse` + expanded playlist endpoint) with live play counts (`344M plays` → `344 jt diputar`), ranking the Popular section by true popularity & play count instead of overriding mega-hits with quiet new singles.
  - Supports artist name lookup fallback (`?name=...`) so built-in catalog artists and slug artist IDs also display live monthly listeners and play counts.
- **Redesigned Android Home Screen Widgets (`2×2`, `3×2`, `4×2`) (`android/UiExtras.kt`, `android/res/layout/widget_*.xml`, `android/res/font/`, `android/res/drawable/`)**:
  - Upgraded widget aesthetic to sleek Onyx (`#161618`) with subtle radial album-tint corner glow, custom bundled `Plus Jakarta Sans` widget typography (`jakarta_semibold` / `jakarta_extrabold`), refreshed `ic_widget_logo`, and sleek thin progress bar (`widget_progress_thin`).
- **Lyrics Share Card "Kotak" vs "Tanpa Kotak" Style & Share/Recap Polish (`src/components/share_sheet.rs`, `assets/js/share_card.js`, `src/pages/recap.rs`)**:
  - Added live toggle between **Kotak** (framed card) and **Tanpa kotak** (frameless full-bleed) styles for Lyrics share cards, along with refined share card & Recap visual polish.

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=1020301`, `9.1 MB`, `v1+v2+v3` signed, 89/89 Rust unit tests passing).

## [v1.2.2] - 2026-12-01

### Added & Upgraded
- **Redesigned Share Sheet Layout & 5 Story Card Themes (`android/UiExtras.kt`, `android/AndroidManifest.xml`, `assets/js/share_card.js`, `src/components/share_sheet.rs`, `assets/main.css`)**:
  - Unified the Share Sheet around one clean accent-colored **Bagikan** button (Android share sheet for Instagram Story, WhatsApp, Telegram, X, etc.), **Simpan gambar**, and 5 live-previewed 9:16 Story card themes (**Album**, **Onyx**, **Limau**, **Kobalt**, **Kertas**), plus fixed same-version APK update cache keying (`release_key()` in `src/components/update_notice.rs`).
- **Share Song Directly from Player (`src/pages/player.rs`)**:
  - Added 1-tap Share buttons right on the Mobile Player header (replacing the placeholder Cast button) and Desktop/Tablet `PlayerPage` header, plus quick text/link sharing and copy.
- **Visible Share Button & 5-Line Quote Picker on Lyrics (`src/pages/lyrics.rs`, `src/components/lyrics/lyrics_view.rs`)**:
  - Added a dedicated Share button in the Lyrics header (for both synced and static lyrics) that immediately enters selection mode with the active lines pre-selected, supports up to 5 lyric lines with dynamic font auto-scaling, and shares directly to IG Story or copies formatted quotes.
- **Shareable & Importable Playlists + 2×2 Collage IG Story Cards (`src/pages/collection.rs`, `src/services/share.rs`, `src/services/source.rs`, `src/components/import_playlist_sheet.rs`)**:
  - Upgraded Playlist/Album/Mix Story cards with automatic 2×2 album cover collages and a 5-track preview (`Title — Artist`) using live online-enriched track lists.
  - Added **Bagikan Playlist** & **Salin Kode** (`MPPL1:<base64url>` embedded inside a readable tracklist message) and native support in **Library → Import playlist** to paste and instantly recreate shared Music Player playlists.

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=1020202`, `9.0 MB`, `v1+v2+v3` signed, 87/87 Rust unit tests passing).

## [v1.2.1] - 2026-12-01

### Fixed & Added
- **Instagram Story Share Cards (`src/components/share_sheet.rs`, `src/services/share.rs`, `assets/js/share_card.js`, `android/UiExtras.kt`)**:
  - Added shareable visual IG Story cards (9:16 high-res canvas export) for Songs, selected Lyrics quotes, Playlists/Albums, Recap slides, and Wrapped posters, backed by native Android `ShareBridge` (`FileProvider` direct IG Story intent, system share sheet, and Save to Gallery).
- **Verified Offline Download Engine & Non-Blocking Playlist Downloads (`android/MainActivity.kt`, `src/services/source.rs`, `src/pages/collection.rs`, `src/components/smart_radio.rs`, `src/components/song_row.rs`)**:
  - Added strict disk-file verification (`verifyCachedAudioFile`: full `Content-Length` match, min 32 KB, MP4 `ftyp`/WebM `EBML` magic-byte check, atomic `index.json` writes) so truncated/corrupted downloads are never marked complete or given fake green checkmarks.
  - Indexed `songIds`, normalized title, and normalized artist in `DiskCacheEntry` (`findCompletedCache`) and persisted resolved `yt:<videoId>` back to the catalog so Spotify-imported tracks play 100% offline in Airplane Mode without turning `"Unavailable"`.
  - Added startup cache reconciliation (`reconcile_downloaded_ids`) against real disk contents, eliminated contradictory `"Unavailable"` + `"Semua lagu tersimpan offline"` banners, enabled retrying failed tracks, and separated high-priority playback (`playDlPool`) from yielding background downloads (`bgDlPool`) so songs play immediately even while large playlists are downloading.
- **Full-Color Spotify Wrapped-Style Recap (9 Slides) & Daily History (`/history`)**:
  - Upgraded Recap Story to 9 vibrant full-color slides (opening, total minutes + MoM, #1 song with tilted artwork & Play CTA, Top 5 songs, #1 artist + 2–5, listener persona, favorite hour, new artists, shareable poster) paired with color-matched Dashboard hero cards and Wrapped seasonal banner (Dec 1 – Jan 15).
  - Added per-day listening history (`MonthBucket.daily_songs`, retained ~4 months) and `/history` screen grouped by date & album, accessible from Library and Recap Dashboard.
- **3 Dedicated Android Home Screen Widgets (`2×2`, `3×2`, `4×2`)**:
  - Separate `2×2` (cover + prev/play/next on blurred album background), `3×2` (with live `Chronometer` progress & elapsed time), and `4×2` (with `"SEDANG DIPUTAR"`, duration, and Like toggle) widgets.
- **Auto Update Popup, Toggle Contrast & Floating Window Playback Fix**:
  - Automatically presents the redesigned Update popup once per new release (`mp.update_prompted`), fixed toggle thumb/track visibility in dark theme, and added missing `configChanges` (`smallestScreenSize`, etc.) in `AndroidManifest.xml` so expanding from Android floating/pop-up window to full screen no longer restarts the active song.

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=1020102`, `9.0 MB`, `v1+v2+v3` signed, 85/85 Rust unit tests passing).

## [v1.2.0] - 2026-11-30

### Added & Overhauled
- **Smart Taste Engine & Authentic Genre Classifier (`src/state/taste.rs`)**: Analyzes weighted daily listening stats (`ListenLog`), likes, custom playlists, recents, and onboarding picks to build a live user taste profile. Accurately classifies online tracks into real musical clusters (**Religi & Sholawat**, **Indie & Senja**, **Pop**, **Rock & Alt**, **R&B & Soul**, **Acoustic & Folk**, **Chill & Lo-fi**, **Hip-Hop**, **K-Pop**, **J-Pop & Anime**, **Dangdut & Koplo**, **Electronic**) instead of defaulting everything to `"pop"`, and strips leaked dates (`Feb 21, 2024, Sabyan` → `Sabyan`) from YouTube Music artist names.
- **Personalized Daily Mix 1–4, True Artist Mixes, Daylist & Online-Enriched Mixes/Genres**:
  - New **Daily Mix untuk kamu** (`dailymix.<genre>`) cards on Home grouped cleanly by real taste clusters with strict cluster compatibility guards (Sholawat Mix can never mix in NIKI or Maliq & D'Essentials!).
  - **Mix buat kamu** (`MixCard`) now opens a genuine Artist Mix (`mix.artist.<id>`) combining that artist's songs with online related artists instead of a plain Artist page.
  - **Mix Pilihan**, **Daylist**, and **Explore → Jelajahi semua** (expanded to 12 genres including Religi & Sholawat, K-Pop, J-Pop, Dangdut) now dynamically enrich with online `/api/related` & `/api/search` tracks, eliminating empty genres (`Acoustic` = 0) and fixing `diversify_by_artist`'s `rotate_left` bug that previously pushed top matches to the back.
- **Spotify Sound Capsule-Style Stats Dashboard + Upgraded Story Recap (`/recap`)**:
  - Redesigned Recap into an interactive scrollable Stats Dashboard with month/all-time selector, 4 KPI cards (Listening Time + MoM `%`, Total Plays + unique songs/artists, Longest Streak, Daily Average + listener persona), multi-color **DNA Musik Kamu** genre breakdown, **Aktivitas Harian** & **Jam Favorit 24 Jam** charts, clickable **Top 10 Songs** (with 1-tap **Simpan playlist**) & **Top 10 Artists**, plus full-screen **Story Recap** mode (now with Pause button, keyboard navigation, and proper timer reset on month switch).
  - Fixed `ListenTracker` first-run `bootstrap()` bug that previously swallowed new users' first sessions into `legacy`, persisted top 150 `user.stats` tracks into `cached_songs` so online favorites never disappear from Recap/Wrapped, and fixed fabricated January/20:00 fallbacks in `Wrapped`.
- **Full-Stack P0/P1 Bug Sweep**:
  - Debounced `localStorage` persistence (`3s` + `visibilitychange`/`pagehide` flush) and excluded embedded `featured_catalog.json` entries from `localStorage` to eliminate 1-second playback stutter and quota loss.
  - Fixed Smart Radio **Previous** button queue wipe, removed the `player_state` vs `SmartRadio` `/api/related` fetch race, switched skip detection (`<30s`) to actual playback position, fixed fake Download buttons on Mobile & Desktop Player screens (`pin_offline_track` + lyrics), fixed `Repeat One` play count, `Repeat All + Shuffle`, stream-error auto-skip, `NativeTrackChanged` ghost artists, Wi-Fi-only auto-offline retry, reactive `ArtistPage`/`CollectionPage` navigation, Library sorting/search, Settings `Autoplay` sync & 2-tap cache clear confirmation, Onboarding Back/return & artist dedup, cleaned `featured_catalog.json` duplicates/moods, and added `/api/related` to desktop `tools/ytm_server.py`.

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=1020001`, `8.9 MB`, `v1+v2+v3` signed, 76/76 Rust unit tests passing).

## [v1.1.7] - 2026-11-30

### Added & Fixed
- **Dynamic Mix & Match Radio (Always Varied, Always On-Vibe)**: Switched loose-play radio (`SmartConfig::dynamic_mix()`) from long 10–12 same-artist streaks to instant similar-artist mixing (1–2 tracks per artist) with a fresh random `rng_seed` per search/play, 2-hop similar-band expansion, cross-session anti-boredom memory (`radio_recent_ids`), and expanded short-title Spanish drift blocking (e.g., *"El Anillo"*).
- **3-Layer Official Music vs Cover Guard**: Keeps Search free to find YouTube covers, while Radio / Mix & Match & Smart Shuffle strictly reject cover/acoustic-cover/live-session/unplugged uploads (unless the seed itself is a cover) AND enforce a cross-artist same-title guard (`seen_title_owners`) so unlabeled covers (e.g., another channel's *"Happy"* after *"Happy — skinnyfabs"*) never sneak into queues.
- **Cleaner Playlist Rows & Responsive Phone Action Bar**: Removed the `×` delete button from normal playlist song rows (deletion lives cleanly inside the Spotify-style **Edit** sheet and the `⋮` song menu's *"Hapus dari playlist"*), replaced the floating `+ Buat playlist` sidebar button and bulky Home card with compact `+` icons, and stacked `.collection-hero__actions` into two balanced centered rows on phones (`Play · Shuffle · Offline` over `+ Tambah lagu · Edit`) so buttons never clip off narrow screens.
- **Lyrics Timing Fix & Per-Song Sync Tuner (`±0.5d`)**: Added standard LRC `[offset:±ms]` header & multi-timestamp line support in `parse_lrc`, passed live resolved stream duration (`player.duration_ms`) into LRCLIB lookups with tighter exact-duration scoring, and added a sleek per-song `Sync` offset tuner (`−0.5d` / `Reset` / `+0.5d`, persisted per song in `localStorage`) wired live at 60fps across `lyrics_sync.js`, `lyrics_sync_classic.js`, and `lyric_pill.js`.
- **Build-Number Update Detection (`APP_BUILD`) & Instant Multi-Source Updater**: Added monotonic `APP_BUILD` (`1010702`) to the app, `latest.json`, and Android `versionCode` so small hotfix rebuilds on the same semver tag trigger in-app update notifications and install cleanly in-place, prioritizing GitHub Pages `latest.json` and falling through stale CDN caches to GitHub Releases API when needed.

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=1010702`, `8.8 MB`, `v1+v2+v3` signed, 74/74 Rust unit tests passing).

## [v1.1.6] - 2026-11-30

### Added & Fixed
- **Auto-Offline on First Play & Auto-Offline Whole Playlist**: Every song played automatically caches both full M4A audio and matched lyrics locally with an inline green Offline badge on song rows; playing any playlist automatically downloads its remaining tracks gently in the background, alongside a 1-tap Offline Download button with live progress (`X/Y`) on playlists & albums.
- **Offline Storage Manager in Settings**: Added configurable auto-offline storage cap (`500 MB`, `1 GB` default, `2 GB`, or `Unlimited`), Wi-Fi-only playlist download option (`AndroidMedia.isOnWifi()`), live MB & track readout, and 1-tap cache cleanup.
- **Strict LRCLIB Lyrics Matching & Offline Lyrics Cache**: Fixed mismatched/random lyrics by cleaning title suffixes (`(Official Video)`, `[Remastered]`, `(feat.)`), querying LRCLIB exact `/api/get` with song duration first, strictly scoring `/api/search` results on artist, title, and duration tolerance (returning unavailable instead of wrong-artist lyrics), and caching matched lyrics to `filesDir/lyrics_cache`.
- **Tablet Bottom Gesture Safe Zone**: Lifted `.player-bar` into a sleek floating dock above the Android bottom swipe-up gesture strip on touch tablets (`@media (min-width: 900px) and (pointer: coarse)`) and added vertical-swipe & bottom-edge touch guards in `player_bridge.js` so swiping up to close/minimize the app never triggers the seek bar or opens the player.

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=10106`, `8.8 MB`, `v1+v2+v3` signed, 70/70 Rust unit tests passing).

## [v1.1.5] - 2026-11-30

### Fixed & Improved
- **Playlist Playback Lock & Session Persistence**: Fixed playlists (including imported YouTube/Spotify/Apple Music playlists) unexpectedly shuffling into unknown tracks or exiting the playlist when closing the app or locking the screen. `SmartRadio` now strictly stays out of active playlists/albums, native Android queue sync expanded from 20 to 200 tracks, and full active playlist session (`source_name`, `source_ids`, `played`) is persisted and restored on restart.
- **Spotify-Style Drag-and-Drop Playlist Editor & Refreshed Remove (`×`) Button**: Redesigned the **Edit** playlist sheet to mirror Spotify (`Batal | Edit playlist | Simpan` sticky top bar, centered cover + *"Ubah gambar"*, circular minus `⊖` delete on the left, and smooth 60fps Pointer Events touch drag-and-drop `≡` handle on the right with live sibling shifting, auto-scroll, and haptic feedback — no manual up/down arrows), alongside a refreshed quick `×` button on playlist rows.
- **Upgraded Android Home Screen Widget & Automatic Dynamic Bar / Dynamic Island Support**: Redesigned the 4×2 & 4×1 `NowPlayingWidget` with dynamic album-tinted rounded gradient cards, pre-rounded artwork (clean corners on Infinix XOS / MIUI / OneUI), live progress bar + `MM:SS` timers, and a glass pill control bar. Upgraded `PlaybackService` with `AudioFocusRequest`, `CATEGORY_TRANSPORT`, colorized `MediaStyle`, full `MediaMetadataCompat` (`ART`/`ALBUM_ART`/`DISPLAY_ICON`), `elapsedRealtime` `PlaybackState`, `MEDIA_BUTTON` registration, crisp white notification vectors, and Android 16 Promoted Ongoing reflection so Infinix Dynamic Bar, Tecno Dynamic Port, Realme Mini Capsule, Xiaomi HyperIsland, and Samsung Now Bar activate automatically.
- **Accurate Smart Shuffle & Mix & Match**: Replaced local-only Smart Shuffle with online playlist-consensus curation (`rank_smart_shuffle_candidates`) interleaving 1 matched track every 3 playlist songs; hardened Mix & Match (`SmartRadio` + native Android) against DJ/koplo/dangdut/remix/karaoke/1-hour compilations, short skits, language drift, and fallback races.
- **Expanded Home Albums, Trending & Revamped Pop Hits Mix**: Expanded built-in catalog from 12 to 39 verified Indo + Global albums and 32 artists, added a dedicated **Daftar Album Pilihan** shelf and always-fresh **Rilis Baru** on Home, and launched vibrant 2×2 collage **Mix Pilihan** cards (**Pop Hits Mix**, **Indie & Senja Mix**, **Rock & Alt Mix**, **R&B & Late Night**) with artist-diversified tracks.

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=10105`, `8.7 MB`, `v1+v2+v3` signed, 69/69 Rust unit tests passing).

## [v1.1.4] - 2026-11-28

### Fixed & Improved
- **Per-Track Album Art on Playlist Import**: Fixed Spotify & Apple Music playlist imports using the playlist's cover photo on every track — now matches up to 120 tracks in parallel (8 workers) and sets each song's own real album artwork from YouTube Music.
- **Reliable & Fast In-App Update Notifications**: Switched update checks to static CDN `docs/latest.json` (eliminating GitHub API 60/hr IP/CGNAT rate limits) with GitHub API fallback, lowered cache TTL from 6 hours to 10 minutes, and added `visibilitychange` + `online` auto-recheck in `UpdateChecker` so devices keeping the app alive in background always get update alerts.

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=10104`, `v1+v2+v3` signed).

## [v1.1.3] - 2026-11-28

### Added & Fixed
- **Public Playlist Import (YouTube, Spotify, Apple Music)**: Paste any public YouTube/YouTube Music, Spotify, or Apple Music playlist link in Library (`Import playlist`) to fetch full tracklists (including YouTube continuation pages) and save them directly as a playable playlist.
- **YouTube Cover Versions in Search**: Searches both official songs and YouTube music videos in parallel so cover, acoustic, and live YouTube versions show up and play full-length; removed global cover blocking from `smart_queue`.
- **Apple Music-Style Seamless Crossfade**: Added pre-buffered standby `MediaPlayer` deck in `PlaybackService` (pre-prepared 12 seconds before track end) with 40 Hz raised-cosine equal-power S-curve transitions for 0ms-gap overlaps.
- **Genre-Locked Mix & Match (Smart Radio)**: Anchored radio sessions to the original seed track, eliminated the fallback queue race condition, added language/genre drift guard (`is_language_mismatch`), and expanded similar-band enrichment to top 5 bands so both direct plays and Start Radio stay true to genre.
- **Simpler Update Notification**: Replaced download/star icons with a clean notification bell, removed `-` bullet dashes, and tightened wording while keeping the existing layout intact.

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=10103`, `v1+v2+v3` signed).

## [v1.1.2] - 2026-11-26

### Added & Fixed
- **Smarter Universal Radio & Native Android Queue Sync**:
  - Syncs cleaned `upcoming` Smart Radio queues directly to Android `PlaybackService` (`player.sync_to_android_service()`) so background/lock-screen playback follows the curated radio mix instead of stale Search/loose lists.
  - Added `is_radio_misfit` filtering in `smart_queue.rs` to drop unrelated title-echo tracks from random artists as well as karaoke, cover, instrumental, 8D, sped up, slowed, and nightcore versions.
  - Expanded loose-source detection to cover `Rekomendasi` and `Autoplay • …`, with a `related → recommend` fallback so the queue never runs empty.
- **Tablet & Wide-Screen Full Player Backdrop**: Unified blurred cover art backdrop (`player-screen__bg`) on tablet/PC full-screen player to match the phone experience.

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=10102`, `v1+v2+v3` signed).

## [v1.1.1] - 2026-11-26

### Fixed & Improved
- **APK Install & Upgrade Reliability (Monotonic `versionCode` + `v1+v2+v3` Signing)**:
  - Automatically derives monotonic `versionCode` from `Cargo.toml` (`10101` for `v1.1.1`, up from hardcoded `1` on earlier builds) so upgrading over older installs never triggers Android PackageInstaller conflicts.
  - Signs release APKs with APK Signature Schemes `v1 + v2 + v3` and adds Android 11+ `<queries>` for `application/vnd.android.package-archive`.
- **In-App Auto-Updater Fix (No More Hang After Granting Permission)**:
  - Persists downloaded APK in `filesDir/updates/` with ZIP + `PackageManager` integrity verification and exact `Content-Length` check; never deletes and re-downloads an already-downloaded APK.
  - Added `MainActivity.onResume()` & `onActivityResult()` hooks to automatically launch Android PackageInstaller right after returning from *"Install unknown apps"* settings, using foreground `Activity` context, `ClipData`, and explicit `grantUriPermission` (fixing MIUI / ColorOS / OneUI / Android 10–15 hangs), plus a 1-tap *"Unduh lewat Browser"* fallback.
- **v1.0.8 Clean UI + v1.1.0 Performance & Audio Polish**:
  - Restored compact `Settings → Tampilan` dropdown + Save (`Maksimal` / `Seimbang` / `Hemat baterai`), hardened `Hemat baterai` mode without zeroing UI transitions or adding `content-visibility` glitches, kept smooth 60 fps playback progress with low-overhead pause polling, and refined `shuffle_start_order` so every track stays queued.
  - Upgraded 15-band `NativeEq` to stereo 2-channel `DynamicsProcessing` with 13s delayed release of the previous session's audio FX so crossfade stays seamless, paired with the curve EQ + `DbSlider` (Preamp / Bass / Treble).

### Build
- Standalone signed Android `arm64-v8a` APK (`versionCode=10101`, `v1+v2+v3` signed, 62/62 Rust unit tests passing).

## [v1.1.0] - 2026-11-26

### Added & Improved
- **Game-Style Graphics Presets (`Low / Medium / High / Auto`) & Low-End Android Performance**:
  - Replaced continuous 60 fps `requestAnimationFrame` + `querySelectorAll` loop in `player_bridge.js` with an idle-stopping, DOM-cached, tier-throttled progress scheduler (`60 Hz` High, `10 Hz` Medium, `4 Hz` Low; `0%` when paused/backgrounded).
  - Hardened `Low (Hemat Ekstrem)` mode (`data-quality="lite"`) to eliminate all `backdrop-filter`, `filter: blur`, `box-shadow`, full-screen glows, heavy animations/transitions, and `BlurArt` canvas work + added `content-visibility: auto` across list rows for smooth FPS on older Android 9 devices.
- **Poweramp-Inspired 15-Band Equalizer Pro (Real DSP Audio Output)**:
  - Expanded from 10 to **15 bands (`31 Hz–16 kHz`)** with vertical Poweramp-style faders + interactive curve view, **Preamp (`-12..+12 dB`)**, quick **Tone Bass & Treble**, **Limiter**, 10 presets, and seamless migration from old 10-band settings.
  - Upgraded Android `NativeEq` to **`android.media.audiofx.DynamicsProcessing`** on Android 9+ (API 28+) for genuine 15-band DSP post-EQ + input gain + limiter (with automatic `Equalizer + BassBoost` fallback on Android 7–8).
- **True Random Shuffle from Track #1**: Fixed Shuffle in `CollectionPage` and `ArtistPage` using SplitMix64 `pick_random_index` so Shuffle starts on a genuinely random song instead of always playing track #1 first.
- **Spotify-Style Playlist Recommendations + Refresh**: Added a relevant recommendations section beneath playlists with one-tap `+` adding and a **Refresh** button that rotates seeds and avoids repeating shown tracks.
- **Upgraded Artist Page & Discography**: Added Play / Shuffle / Radio hero actions, **Lagu Terbaik** ranked by priority (Latest releases → Popular/viral → All-time), and **Diskografi** sorted newest → oldest by release year.
- **Optimized Search Pagination & Artist Relevance**: Ranked artists by query relevance, capped All-tab artist preview to top 4 with "Lihat semua", and added lazy "Muat lebih banyak" pagination for Artists (8/page), Songs (15/page), and Albums (12/page).

### Build
- Standalone signed Android `arm64-v8a` release APK (59/59 Rust unit tests passing).

## [v1.0.8] - 2026-11-25

### Added & Fixed
- **Zero-Lag Typing & Fast Search/Filter (`fast_input.js`, `SearchCache`, `use_memo`)**: Moved SearchBar debouncing (`~350ms` + instant `Enter` + instant DOM clear button) completely into WebView JS with IME composition protection, eliminated per-keystroke re-renders across `Explore`, `AddSongsSheet`, `Library`, `PlaylistForm`, and `Settings`, added an in-memory 24-entry LRU search cache, minimum 2-character online search gate, and memoized merged results so filter chips (`Semua / Lagu / Artis / Album`) switch in `0ms`.
- **True Native Android & Web Crossfade**: Implemented overlapping dual-`MediaPlayer` equal-power (`sin`/`cos`) crossfade in Android `PlaybackService` (works even with screen off!), fixed Web `<audio>` fade-in timing to trigger on `playing`, and persisted crossfade/normalize settings on app launch.
- **In-App Update Notifications & Auto-Installer (U2)**: Automatic GitHub Releases semver checker (`v1.0.8` → detects `v1.0.9+`), Home Bell 🔔 indicator dot + dismissible update banner + `Settings → Pembaruan aplikasi`, with native in-app APK downloader, real-time progress bar, and automatic Android Install dialog (`FileProvider`).

### Build
- Standalone signed Android `arm64-v8a` release APK (54/54 Rust unit tests passing).

## [v1.0.7] - 2026-11-25

### Added & Improved
- **Native 10-Band Equalizer (Android)**: Interactive 10-point frequency curve (`31 Hz–16 kHz`, `±12 dB`) with presets backed by Android's native `android.media.audiofx.Equalizer` attached to `MediaPlayer`.
- **Orbit 3D Cover Transitions**: Replaces Book mode with a smooth GPU-only 3D ring carousel (`Slide` / `Orbit` / `Off`) that follows touch drag naturally.
- **Universal Smart Radio**: Automatically kicks in for loose tracks (Search, Charts, Recently Played), preserves Album/Playlist order before seamlessly continuing with radio, learns from early skips (`< 30s`), avoids recent repeats, and favors liked songs.
- **Friendlier Playlists & Unified Disukai**: Multi-playlist picker sheet with live checkmarks, quick `+` button on Player/PlayerBar/Now Playing panel, in-playlist *Add songs* search & suggestions, and merged **Disukai** collection.
- **Honest Monthly Recap & Yearly Wrapped**: Pure per-month listening log (`mp.listen_log`), interactive Recap stories (minutes, top 5 tracks, top artist, favorite hour, active days, month-over-month comparison), and annual `/wrapped` view without dummy sample data.
- **Clean Onboarding**: Added **Lewati** button and removed dummy Blend/sample history cards.

### Build
- Standalone signed Android `arm64-v8a` release APK (47/47 Rust unit tests passing).

## [v1.0.5] - 2026-11-24

### Added & Improved
- **Refined Custom Icons & UI Polish**: Added dedicated icons (`gauge`, `scale`, `battery-low`, `audio-lines`, `users`) across Quality Picker, Home, Explore, Up Next queue, and Player controls with matching CSS refinements.
- **Full Classic 60 fps Lyrics Animation on `Maksimal` Quality**: Selecting **Maksimal** in `Settings → Tampilan` uses the full GPU cascade lyrics engine (`lyrics_sync_classic.js`) with continuous 60 fps word-by-word sweep and no idle throttling, while **Seimbang** and **Hemat baterai** retain power-saving lyrics rendering.

### Build
- Standalone signed Android `arm64-v8a` release APK (after `llvm-strip` + R8 shrinking).

## [v1.0.3] - 2026-11-24

### Added & Improved
- **Adaptive Display Quality Mode (`Settings → Tampilan`)**: Auto-detects device hardware and frame pacing to choose between `Maksimal`, `Seimbang`, and `Hemat baterai` (plus manual override via `QualityPicker` and GPU-friendly pre-blurred cover artwork).
- **Live Lyric Pill on Player**: Real-time synced lyric preview pill directly on the Player screen alongside smoother `lyrics_sync` updates.
- **Responsive Tablet Landscape 3-Column Layout**: Dedicated left `Sidebar`, bottom `PlayerBar`, and right `NowPlayingPanel` for tablets and wide screens.
- **Home & Player Polish**: New `ContinueCard`, smoother cover drag gestures, and refined Android `UiExtras` polish.

### Build
- Standalone signed Android `arm64-v8a` release APK (after `llvm-strip` + R8 shrinking).

## [v1.0.2] - 2026-11-24

### Added & Fixed
- **Native Android Back Button / Gesture Navigation**: Closes open bottom sheets first, navigates back step-by-step (`Player / Lyrics / Playlist / Artist → Search` with preserved query & results), returns to `Home` from top-level tabs, and minimizes cleanly without stopping playback.
- **Cleaner Player UI**: Removed provider badge beneath album artwork during normal playback and simplified artist labels.
- **Smart Radio Queue Engine**: 10–12 song seed artist streak, 2–3 song blocks per similar band, ±6 song seed interleave, strict deduplication, and proactive ±8 track lookahead.
