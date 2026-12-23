# KKMCS-kids

A learning app for UKG and Class 1: maths, English, Hindi, Telugu, general knowledge and games. Every question is spoken aloud. It has no ads, no accounts and no tracking.

**[Play in your browser](https://chan424.github.io/kkmcs-kids/)** · [Privacy policy](https://chan424.github.io/kkmcs-kids/privacy.html)

![KKMCS-kids](store/feature-1024x500.png)

## What is inside

| World | Levels | Covers |
|---|---|---|
| Maths | 292 | Numbers to 100, missing numbers, adding, taking away, tens and ones, tables 2–10, shapes, money, time |
| English | 295 | Letters, sounds, words, spelling, sight words, sentences, stories |
| हिन्दी | 170 | Letters, words, numbers, colours, sentences, stories |
| తెలుగు | 175 | Letters, words, numbers, colours, sentences, stories |
| My world | 144 | Animals, food, body, helpers, India, festivals, good habits, safety |
| Fun park | 56 | Balloon pop, mazes, jigsaws, colouring, memory, word search |

That is 1,132 levels. `node tools/stats.mjs` estimates about 63 hours of play; the estimate uses assumed times for each question and has not been measured with children.

## How it teaches

- Learning goals follow NCERT's [learning outcomes for the Foundational Stage](https://ncert.nic.in/pdf/publication/otherpublications/Learning_Outcome_for_the_Foundational_Stage.pdf).
- A first mistake gets encouragement, a second gets the answer shown, and the question returns later in the round.
- Missed questions come back over the following days in the Daily mix.
- Each finished level adds a ring to a wooden tower. Each finished topic wins a toy.
- Grown-ups get a page with time played, progress and skills to practise. It sits behind a sum.

## Run it

The app is plain HTML, CSS and JavaScript with no packages and no build step.

```
npm run serve          # http://localhost:8123
npm test               # checks every question has exactly one right answer
```

With the server running, these use a local copy of Chrome:

```
node tools/check-layout.mjs   # every kind of question on 16 screen sizes
node tools/check-play.mjs     # a robot plays every kind of question
node tools/check-flow.mjs     # a new child's first session
```

Set `URL` if the server is on another address, for example `URL=http://localhost:8123`.

## Android

`android/` is a small app with no dependencies and no permissions that shows the same files from inside the APK. It needs JDK 21, Android SDK 36 and Gradle 9.1:

```
JAVA_HOME=… ANDROID_HOME=… GRADLE=gradle sh tools/build-android.sh <short work folder>
```

Release builds are signed only if `android/key.properties` exists. That file and the key are never committed.

## Voices

`node tools/speech.mjs` lists every spoken line, and `tools/voice.py` records any that are missing. See [CREDITS.md](CREDITS.md) for the voices, pictures and fonts.
