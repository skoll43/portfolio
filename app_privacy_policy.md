# 🔒 Privacy Policy — VoiceSkip

**Effective Date:** February 24, 2026

---

## 1. Overview

VoiceSkip ("the App") is a **local-only utility** that processes audio files — cutting silences and accelerating voice notes. This policy explains how the App handles your data.

> **TL;DR:** Your audio never leaves your device. We don't store, upload, or share it.

---

## 2. Media Access

To function, the App requires access to your media files.

| Permission | Purpose |
|---|---|
| `READ_MEDIA_AUDIO` | Select audio files for editing |
| `READ_MEDIA_VIDEO` | Select video files for editing |
| `READ_MEDIA_VISUAL_USER_SELECTED` | User-initiated file picker access |
| `READ_EXTERNAL_STORAGE` *(Android ≤ 12 only)* | Legacy storage access |

**All processing — silence removal, speed adjustments — happens 100% locally on your device.** No audio or video files are uploaded, stored, or transmitted to external servers.

---

## 3. Background Processing

To ensure the App can complete long audio jobs without being interrupted by the Android OS:

| Permission | Purpose |
|---|---|
| `FOREGROUND_SERVICE` | Run as a visible foreground service |
| `FOREGROUND_SERVICE_MEDIA_PROCESSING` | Required for media work on Android 14+ |
| `WAKE_LOCK` | Keep CPU active during processing |
| `POST_NOTIFICATIONS` | Show processing progress notification |

---

## 4. Advertising (Google AdMob)

The App uses **Google AdMob** to display ads, which requires internet access.

| Permission | Purpose |
|---|---|
| `INTERNET` | Ad delivery |
| `ACCESS_NETWORK_STATE` | Check connectivity before loading ads |

**Data AdMob may collect:**
- IP address
- Device identifiers (e.g. Android Advertising ID)
- Usage and interaction data

AdMob uses this data to serve personalized or non-personalized ads based on your device settings.

🔗 [Google's Privacy & Ads Policy](https://policies.google.com/technologies/ads)

**To opt out or reset your Advertising ID:**
`Settings → Privacy → Ads`

---

## 5. Data Retention & Deletion

Since all media processing is local, **VoiceSkip holds none of your personal files.**

Data collected by third-party ad networks (Google AdMob) is governed by their own retention policies — see the link above.

---

## 6. Changes to This Policy

This policy may be updated periodically. Any changes will be reflected by a new **Effective Date** at the top of this document.

---

## 7. Contact

*[lukas4@hotmail.cl]*

---

<sub>VoiceSkip — built for speed, built for privacy.</sub>
