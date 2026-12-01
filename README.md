# SPIDER / ガラス蜘蛛

> The Glass Spider.

SPIDER is a Japanese UTAU CVVC voicebank created by **Ilya Minin (Eli)**, with **Julia Baranyuk (Takismana)** as co-creator and voice provider.

SPIDER is a genderless digital ghost made of translucent violet glass. It was created for data processing, pattern recognition and disaster prevention, then shut down for thirty years before a drop of water reactivated it. A teacher had secretly introduced it to haiku before the shutdown.

## Voicebank

The values below are transcribed from the supplied manual and bank metadata. See [the technical specification](docs/VOICEBANK.md) for the source-level audit.

- Version: v1.0
- Introduced: 05 October 2026
- Language: Japanese
- Format: CVVC
- Encoding / aliases: Romaji and Kana; CVVC alias entries
- Default phonemizer: Japanese Presamp (OpenUtau)
- Recording range (manual): F2–D3
- Optimum range (manual): C#2–A3
- Optimum tempo (manual): 80–150 BPM
- Engine: UTAU / OpenUtau

**Subbanks and configured tone ranges**

| Subbank | Tone range |
| ------- | ---------- |
| `_A4`   | G4–B7      |
| `_A3`   | G#3–B7     |
| `_F3`   | C1–F#4     |

The supplied `oto.ini` contains 292 entries referencing 88 WAV filenames. It has 158 aliases containing Kana, 133 Romaji/CVVC aliases and one boundary marker. The OTO data parses without malformed entries or duplicate aliases.

The older website's 44.1 kHz / 16-bit sample-format claim is not confirmed by the supplied files; WAV headers are still needed. The ~500 MB installed-size figure remains a project estimate.

GitHub lists the SPIDER.zip release download as 57,145,747 bytes (about 54.5 MiB compressed).

Recommended resamplers listed by the project: **Moresampler**, **TIPS**, **WORLDLINE-R**.

## Character

SPIDER communicates through code, haiku, vibrations and patterns of light. It is a singer and poet, and is also described as an oracle.

## Links

- Repository: <https://github.com/ilyaminineli/SPIDER>
- Website: <https://ilyaminineli.github.io/SPIDER/>
- Voice project: <https://t.me/vo_chto>

## First listed song

**くらやみのまちかどで feat. SPIDER**

## Official release links

- YouTube — くらやみのまちかどで feat. SPIDER: <https://youtu.be/yKywhBjlUKI?si=nqBgPnwKHj2mmNpz>
- BowlRoll: <https://bowlroll.net/file/361798>
- GitHub Release: <https://github.com/ilyaminineli/SPIDER/releases/tag/Release>

## Credits

- Creator / Illustrator: Ilya Minin (Eli)
- Co-creator / Voice Provider: Julia Baranyuk (Takismana)
- OTO / Technical: eikton

_SPIDER v1.0 · Released 05 October 2026_
