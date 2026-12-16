# Privacy questionnaires

## Apple: App Privacy ("nutrition label")
**Data collection: No, we do not collect data from this app.**

Why that's accurate: the app has no analytics, ads, accounts or server. Progress is stored only on the device. Apple processes purchases; the app only receives which products are owned.

## Google Play: Data safety
- Does your app collect or share any of the required user data types? **No.**
- Is all user data encrypted in transit? Not applicable (no data is sent).
- Do you provide a way for users to request that their data is deleted? Not applicable (nothing is collected; uninstalling removes local data).

## Other Play Console declarations
- Ads: **No ads.**
- Target audience: 13+ is simplest. If you choose under 13, the Families policy applies.
- Content rating questionnaire (IARC): a word puzzle with no violence, no user interaction or chat, digital purchases: **Yes**.
- Government app / financial features / health: No.

## Export compliance (Apple)
The app uses no encryption beyond what iOS provides. `ITSAppUsesNonExemptEncryption` is set to `NO` in Info.plist, so App Store Connect won't ask on each upload.
