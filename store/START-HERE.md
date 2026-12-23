# Putting KKMCS-kids on the Play Store

## What is in this zip

| File | What it is for |
|---|---|
| `KKMCS-kids-1.0.0.aab` | **The file you upload to Play.** Google does not take a zip or an APK for new apps |
| `icon-512.png` | App icon |
| `feature-1024x500.png` | Banner at the top of the listing |
| `screenshots/` | Phone, 7-inch and 10-inch tablet screenshots |
| `listing.md` | App name, short and full description |
| `play-console-answers.md` | Answers for every form Google asks you to fill in |

The app ID is `com.kkmcs.kids`. It can never change once the app is published.

## Steps

1. Open [Play Console](https://play.google.com/console) and create a developer account. Google charges a one-time US$25 fee and checks your identity.
2. **Create app**: name `KKMCS-kids`, language English (India), App, Free.
3. Fill in the forms with `play-console-answers.md`.
4. **Main store listing**: paste the text from `listing.md`, then add the icon, banner and screenshots.
5. **Test and release → Testing → Closed testing**: create a release and upload the `.aab`. Accept **Play App Signing** when asked.
6. Add your testers' Gmail addresses, send them the link, and send the release for review.
7. When testing is complete, apply for **production access** on the Dashboard. Then create a production release with the same file.

## Two things to plan for

- **Personal developer accounts opened after 13 November 2023** must run a closed test with at least 12 testers who stay opted in for 14 days in a row before the app can go public. [Google's rule](https://support.google.com/googleplay/android-developer/answer/14151465)
- **Apps for children get extra review** under the [Families policy](https://support.google.com/googleplay/android-developer/answer/9893335), so allow extra days.

## Updating the app later

Raise `versionCode` in `android/app/build.gradle`, build again **with the same signing key**, and upload the new `.aab`. Keep the signing key folder somewhere safe and private. It is not in this zip, and it is not on GitHub.
