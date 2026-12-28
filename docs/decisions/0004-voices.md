# 0004: Voices

**Status:** accepted for now; recordings of our own are planned

## Decision

- **Today the browser reads everything** with the Web Speech API (`src/speech.ts`). It costs nothing and needs no server.
- **Later, recordings of our own**, made in advance with a licensed text-to-speech service: one female and one male voice, so that every learner can hear both. MiniMax is a candidate, not yet chosen. The voice of the browser stays as the fallback.
- **No unofficial addresses.** Youdao's `dictvoice` was built and removed before release, and `edge-tts` was considered. Neither comes with a contract, so our right to use the sound is unclear. In samples, Youdao also lacked some words, mostly of the higher levels, and nearly all sentences.

## Consequences

- The sound differs between devices. Chrome on a computer has no male Mandarin voice, so it shows one button; the app does not imitate a second voice by changing the pitch.
- A device without a Mandarin voice cannot read words out.
- A character with several readings (得, 长, 还) may be read with the wrong one when it stands alone.

## Before choosing a service

- The terms allow commercial use, and publishing the files with the app and in this repository.
- The reading can be given in pinyin. The vocabulary already has it for every word.
- A fluent speaker has listened to samples: tones, neutral tones, 儿 endings, characters with several readings.
- The price for all words in two voices, and for the examples if they are to follow.

## When building it

- Make each file once with a script. Do not call the service when a learner presses the button: that costs money every time and tells the service what is being learned.
- The key of the service stays out of the code and the repository.
- Start with `src/vocab-data.ts` (levels 1 to 3 and `FORMER`): 998 words, about 2,000 files. All 10,906 words would be about 22,000 files; decide first whether they belong in Git or in separate storage.
- Words without a file, words that learners add, and sentences keep the voice of the browser.
