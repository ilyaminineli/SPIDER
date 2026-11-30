# SPIDER — Voicebank Specification

**Release:** v1.0  
**Published:** 05 October 2026  
**Format:** Japanese CVVC for UTAU / OpenUtau

This page records the specification published for SPIDER v1.0 and separates those published values from details independently confirmed through the public release metadata.

## Published voicebank specification

| Property | Published value |
|---|---|
| Name | SPIDER / ガラス蜘蛛 |
| Version | v1.0 |
| Engine | UTAU / OpenUtau |
| Language | Japanese |
| Recording method | CVVC |
| Encoding | Romaji-encoded |
| Aliasing | CVVC and Kana aliases |
| Subbanks | `_A4`, `_A3`, `_F3` |
| Recording range | F2–D3 |
| Optimum range | C#2–A3 |
| Optimum tempo | 80–150 BPM |
| Sample format | 44.1 kHz / 16-bit |
| Approximate installed size | ~500 MB (published estimate) |

Recommended resamplers listed for the bank are **Moresampler**, **TIPS** and **WORLDLINE-R**.

## What the public release confirms

The [v1.0 GitHub release](https://github.com/ilyaminineli/SPIDER/releases/tag/Release) identifies the release as a Japanese CVVC voicebank and provides the asset `SPIDER.zip`.

| Release asset detail | Value |
|---|---|
| File | `SPIDER.zip` |
| Download size | 57,145,747 bytes (about 54.5 MiB, compressed) |
| SHA-256 | `3d84cd9e13e0dd9fbbe2a530848993eb820ec87a2f62250d0c6efe2f7a057f10` |

The compressed download size is not the same as the extracted installation size. The ~500 MB figure above is the estimate carried by the project documentation; it has not been measured against the contents of the release archive in this audit.

## Verification status

The values in the specification table are the values currently published by the project in its README, JSON metadata, manual reference and website. Those copies agree with one another, but they are not independent evidence of the contents of the archive.

The public SPIDER repository does not track the voicebank's `character.yaml`, `prefix.map`, `oto.ini` or source WAV recordings. The release asset metadata is public, but the ZIP contents could not be inspected in this pass. For that reason:

- The release date, release tag, asset filename, compressed size and SHA-256 above are confirmed from GitHub's release metadata.
- The CVVC format is also stated in the release description.
- Subbank aliases, pitch ranges, optimum range, optimum tempo, Kana aliasing and sample format remain **project-documented values**, not package-verified values.
- The approximate installed size remains a project estimate. Do not use the compressed download size as a substitute for it.

One published pair needs particular attention: the stated recording range (F2–D3) is narrower than the stated optimum range (C#2–A3). The available documentation does not explain whether these labels describe different kinds of range. Both values are retained as published; neither has been reinterpreted.

These values are retained rather than guessed or silently changed. To mark them package-verified, compare this table with the released archive's metadata and recordings, especially `character.yaml`, `prefix.map`, `oto.ini` and the WAV format headers.

## Recommended tools

- Moresampler
- TIPS
- WORLDLINE-R

For installation, see [USAGE.md](USAGE.md). For the character profile, see [CHARACTER.md](CHARACTER.md).
