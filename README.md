# Still Water

A calm fishing game. The whole game is `game/index.html`, with the fish photos in `game/fish`.

- `npm run sync` puts the game into the iPhone project in `ios/`.
- **Check the app** (Actions tab) builds it and takes a screenshot. It runs on every change and needs no Apple account.
- **Send to TestFlight** (Actions tab) sends a build to Apple. Start it by hand.

## Secrets for TestFlight

Add these under Settings, Secrets and variables, Actions. Never put them in a file or a chat.

| Name | What it is |
|---|---|
| `APPLE_TEAM_ID` | Team ID, on the Membership page of developer.apple.com |
| `ASC_KEY_ID` | Key ID of an App Store Connect API key with the Admin role |
| `ASC_ISSUER_ID` | Issuer ID, shown above the list of keys |
| `ASC_KEY` | All the text inside the downloaded .p8 file |

The app ID is `com.vibrantarchive.stillwater`. It is in `capacitor.config.json` and `ios/App/App.xcodeproj/project.pbxproj`, and it can't change after the first upload.

Fish photos are public domain or CC0 from Wikimedia Commons, apart from the oarfish (Sandstein, CC BY 3.0).
The main music is petal by 9jackjack8 (downloaded from Pixabay). The Mystic Pond song was supplied by the owner.
The font is Jersey 20 (SIL Open Font License).
