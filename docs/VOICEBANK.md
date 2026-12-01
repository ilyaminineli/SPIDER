# SPIDER — Voicebank Specification

**Release:** v1.0  
**Introduced:** 05 October 2026  
**Format:** Japanese CVVC for UTAU / OpenUtau

This specification has now been checked against the supplied `character.yaml`, `character.txt`, `oto.ini` and six-page `Manual.pdf`. It separates fields recorded in the manual from the per-subbank values stored in the actual bank metadata.

## Bank metadata — character.yaml

| Property                | Source value                                        |
| ----------------------- | --------------------------------------------------- |
| Name                    | SPIDER                                              |
| Version                 | `v_1.0`                                             |
| Singer type             | `classic`                                           |
| Author                  | Ilya Minin (Eli)                                    |
| Team                    | `eli_lab`                                           |
| Voice                   | Takismana                                           |
| Default phonemizer      | `OpenUtau.Plugin.Builtin.JapanesePresampPhonemizer` |
| Character text encoding | Shift-JIS                                           |
| Sample reference        | `doremi_solfege.wav`                                |

The separate `character.txt` repeats the name, author, sample reference and project URL. Its Japanese character-name text decodes correctly as Shift-JIS. The YAML itself is UTF-8 with a BOM; its `text_file_encoding: shift_jis` setting describes the associated character text file.

## Subbanks and configured tone ranges

These are the exact `suffix` and `tone_ranges` values from `character.yaml`. Each bank has an empty prefix.

| Subbank suffix | Prefix | Configured tone range |
| -------------- | ------ | --------------------- |
| `_A4`          | empty  | G4–B7                 |
| `_A3`          | empty  | G#3–B7                |
| `_F3`          | empty  | C1–F#4                |

These per-subbank ranges are now source-verified from the metadata supplied for this audit. Do not replace them with the separate overall range fields in the manual.

## Whole-bank fields in Manual.pdf

Page 2 of the six-page manual lists the following fields:

| Manual label    | Printed value                                         |
| --------------- | ----------------------------------------------------- |
| Type            | CVVC                                                  |
| Language        | Japanese                                              |
| Reclist         | CVVC                                                  |
| Recording range | F2–D3                                                 |
| Genre           | any                                                   |
| Optimum range   | C#2–A3                                                |
| Tempo           | 80–150 BPM                                            |
| Range           | n/a                                                   |
| Formats         | Romaji-encoded, aliased, Romaji encoded, Kana aliased |

The manual presents **recording range**, **optimum range** and the separate **Range: n/a** field as distinct labels. The metadata also contains per-subbank `tone_ranges`. Those fields are preserved separately rather than treated as interchangeable.

## OTO alias index — oto.ini

The supplied `oto.ini` decodes as Shift-JIS and parses as follows:

| Check                             | Result |
| --------------------------------- | -----: |
| OTO entries                       |    292 |
| Distinct WAV filenames referenced |     88 |
| alias entries containing Kana     |    158 |
| Romaji / CVVC alias entries       |    133 |
| Boundary marker entries (`-`)     |      1 |
| Duplicate alias strings           |      0 |
| Malformed entries                 |      0 |

Each non-empty line parsed into a filename, alias and five numeric OTO parameters. All 292 entries had six comma-separated fields and valid numeric parameters. No duplicate alias strings were found.

This confirms the alias index in the supplied file. It does **not** confirm that all 88 referenced WAV files are present in the released archive or that the audio itself plays correctly; the WAV files were not included with the supplied source set.

## Sample format and package size

- The metadata references `doremi_solfege.wav`, but that sample file was not supplied.
- The supplied manual, YAML, character text and OTO index do not establish the WAV sample rate or bit depth.
- The older site value `44.1 kHz / 16-bit` is therefore **not verified by the source files inspected here**. WAV headers are needed before publishing it as a confirmed specification.
- The previously published `~500 MB` installed-size figure remains a project estimate, not a measurement from the supplied files.
- GitHub's v1.0 release metadata confirms the compressed `SPIDER.zip` download is 57,145,747 bytes (about 54.5 MiB), with SHA-256 `3d84cd9e13e0dd9fbbe2a530848993eb820ec87a2f62250d0c6efe2f7a057f10`.

## Recommended tools

The project documentation lists **Moresampler**, **TIPS** and **WORLDLINE-R**.

## Credits

- Creator / character author: Ilya Minin (Eli)
- Co-creator / voice provider: Julia Baranyuk (Takismana)
- OTO / technical work: eikton

## Source files checked

- `character.yaml` — bank metadata, subbank suffixes, per-bank tone ranges and phonemizer
- `character.txt` — character metadata and Japanese text
- `oto.ini` — 292 alias and timing records
- `Manual.pdf` — six-page manual; technical fields on page 2
- [v1.0 GitHub release](https://github.com/ilyaminineli/SPIDER/releases/tag/Release) — published release asset metadata

For installation, see [USAGE.md](USAGE.md). For the character profile, see [CHARACTER.md](CHARACTER.md).
