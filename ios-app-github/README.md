# ગુજરાતી રમત • Gujarati & English Kids App (iOS)

iOS (iPhone & iPad) native Swift `WKWebView` + `AVSpeechSynthesizer` project for the Gujarati & English Kids Learning Game (`v1.9`).

## Build Unsigned `.ipa` on GitHub Actions (`macos-latest`)
1. Create a new **Public** GitHub repository (e.g. `Gujarati-Kids-iOS`).
2. Upload all files inside this `ios-app-github` folder (`.github`, `GujaratiKidsGame`, `project.yml`, `README.md`).
3. Open the **Actions** tab → **Build Gujarati Kids iOS App** builds `GujaratiKidsGame-unsigned.ipa` using Xcode on macOS.
4. Download **`gujarati-kids-game-ios-ipa`** from **Artifacts**.

## Important Note for Installing on iPhone / iPad
- Apple requires code-signing to install `.ipa` files on physical iPhones:
  - **Without a paid Apple Developer account:** Use **Sideloadly** or **AltStore** on Windows/Mac with your free Apple ID to sign and install `GujaratiKidsGame-unsigned.ipa` via USB (refreshes every 7 days).
  - **With an Apple Developer account (\$99/yr):** Add your signing certificate & provisioning profile to sign and distribute via TestFlight or App Store.
  - **Zero-install iPhone alternative (Recommended):** Host the web game (`gujarati-kids-game.zip`) on Hostinger (`https://...`), open it in **Safari** on iPhone/iPad, and tap **Share → Add to Home Screen** for a permanent full-screen offline app!
