# Changelog

All notable changes to Flint Browser. Versions follow [Semantic Versioning](https://semver.org/).

## [1.1.0] - 2026-12-28

This is the first release since 1.0.0, so it also carries everything listed under 1.0.1 below, which was prepared but not published.

### Added

- YouTube video ads are blocked, using uBlock Origin's filters and scriptlets.
- Packages for Fedora, openSUSE and Arch, and a Flatpak bundle.
- The shield button opens a panel with the blocked counts, a switch for the site, and "Clear cookies & site data".
- Tabs can be dragged to reorder and muted; the toolbar shows page-load progress and the zoom level.

### Changed

- Updated Electron from 43 to 45.8.2 (Chromium 156).
- Tabs restored from the last session load when they are first opened, so a large session starts faster.
- Flint Plus asks before adding a torrent that a page supplied.

### Fixed

- The reload and stop icons no longer show at the same time.

## [1.0.1] - 2026-10-16 (not published)

### Added

- Linux arm64 and Windows arm64 builds of both editions: `.deb`, `.AppImage` and `.tar.gz` for Linux arm64, and an installer for Windows on Arm. Every package is built on a native arm64 runner, and CI checks that each binary inside is arm64 and runs the in-app smoke suite on it.
- Snap packaging for the standard edition (`flint-browser`, core24, strict confinement) for amd64 and arm64.
- Microsoft Store package (MSIX) for the standard edition, for x64 and arm64.
- A privacy policy ([PRIVACY.md](PRIVACY.md)).

### Changed

- The standard edition no longer ships the dependencies only the BitTorrent stack uses, and skips the native module rebuild it does not need, so its packages are smaller and build faster.
- Every installer in a release ships the same adblock filter snapshot: it is built once per run and shared by all jobs.

### Fixed

- The user agent now carries the platform's own token (Windows or macOS) instead of always claiming Linux, so sites no longer serve Linux content to Windows and macOS users.
- Settings, Default browser: in the Microsoft Store package this opens Windows' Default apps page instead of reporting a success that changed nothing.
- The secure DNS wording in the README and privacy policy now matches the labels in Settings.

## [1.0.0] - 2026-07-23

Initial release: ad and tracker blocking, secure DNS, turbo downloads, reader mode and private windows; the standard and Plus (BitTorrent client and media grabber) editions; Linux x64 (`.deb`, `.AppImage`, `.tar.gz`) and Windows x64 installers.
