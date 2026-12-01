# SPIDER — Usage Guide

SPIDER is a Japanese CVVC voicebank for UTAU and OpenUtau.

## Basic workflow

1. Download the current SPIDER release.
2. Extract and install the voicebank in UTAU, or import it into OpenUtau.
3. Use a Japanese CVVC-compatible setup.
4. The supplied `character.yaml` specifies `OpenUtau.Plugin.Builtin.JapanesePresampPhonemizer` as the default phonemizer.
5. The supplied `oto.ini` contains Kana and Romaji/CVVC aliases. Keep its Shift-JIS encoding when editing it.
6. Try Moresampler, TIPS or WORLDLINE-R. Adjust the resampler to suit the sound you want.

## Subbanks

| Subbank | Configured tone range |
| ------- | --------------------- |
| `_A4`   | G4–B7                 |
| `_A3`   | G#3–B7                |
| `_F3`   | C1–F#4                |

The manual separately lists a recording range of F2–D3, an optimum range of C#2–A3 and a tempo of 80–150 BPM. These are whole-bank manual fields, not substitutes for the per-subbank tone ranges.

For the full source-level specification and OTO audit, see [VOICEBANK.md](VOICEBANK.md).
