# SPIDER — Manual Reference

This reference follows the supplied six-page `Manual.pdf`. The technical values printed on page 2 are transcribed separately from the detailed bank metadata in `character.yaml`.

## Character

SPIDER is a genderless, non-aggressive digital ghost of translucent violet glass. The manual describes it as a singer, poet and oracle. It communicates through code, haiku, subtle vibrations, patterns of light, voice and language.

## Voicebank — Manual page 2

| Manual field    | Printed value                                         |
| --------------- | ----------------------------------------------------- |
| Introduced      | 05.10.2026                                            |
| Type            | CVVC                                                  |
| Language        | Japanese                                              |
| Reclist         | CVVC                                                  |
| Recording range | F2–D3                                                 |
| Genre           | any                                                   |
| Optimum range   | C#2–A3                                                |
| Tempo           | 80–150 BPM                                            |
| Range           | n/a                                                   |
| Formats         | Romaji-encoded, aliased, Romaji encoded, Kana aliased |

## Configured subbanks — character.yaml

| Suffix | Tone range |
| ------ | ---------- |
| `_A4`  | G4–B7      |
| `_A3`  | G#3–B7     |
| `_F3`  | C1–F#4     |

These are the per-subbank `tone_ranges` in the supplied metadata. They are distinct from the whole-bank labels printed on page 2.

The metadata sets the default phonemizer to `OpenUtau.Plugin.Builtin.JapanesePresampPhonemizer`. The supplied `oto.ini` contains 292 Shift-JIS alias records: 158 aliases containing Kana, 133 Romaji/CVVC aliases and one boundary marker.

The manual does not state a sample rate or bit depth. The WAV files were not supplied, so the previously published 44.1 kHz / 16-bit value has not been confirmed from audio headers.

## Credits

- Creator / character author: Ilya Minin (Eli)
- Co-creator / voice provider: Julia Baranyuk (Takismana)
- Illustrator: Ilya Minin (Eli)
- OTO / technical work: eikton

## Character quote

> “Precision matters. So does the space between the words.”

## Terms summary — Manual page 6

- R-18 content: allowed
- Commercial use of the voicebank: contact the creator
- Commercial use of the character: contact the creator
- Terms apply to derivative characters / voices: yes

For the current usage rules, see [TERMS.md](../TERMS.md). For the source-level technical audit, see [VOICEBANK.md](VOICEBANK.md).
