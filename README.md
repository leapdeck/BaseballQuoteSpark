# ⚾✨ BaseballQuoteSpark

Step up to the plate with **BaseballQuoteSpark**—an open-source Flutter quote app celebrating 260+ inspiring quotes from Black baseball trailblazers and Hall of Fame legends who made their mark on the game! Swipe through timeless wisdom from icons like Jackie Robinson, Hank Aaron, Willie Mays, Roberto Clemente, Satchel Paige, Josh Gibson, Dave Winfield, Ken Griffey Jr., Ernie Banks, and Bob Gibson—filter by mindset category, customize ballpark backgrounds, save your favorites, and share high-resolution quote cards. Play ball! ⚾🏆

<p align="center">
  <img alt="BaseballQuoteSpark" title="BaseballQuoteSpark" src="assets/splash/baseball_splash.jpg" width=300>
</p>

## 🚀 Key Features

⚾ **Explore 260+ Quotes from Baseball Legends**  
Swipe or tap through a wrap-around deck of quotes from iconic players, shuffled so back-to-back cards always spotlight a different voice.

🗂️ **Filter by Mindset Categories & Instant Search**  
Focus on **Success**, **Focus**, **Improvement**, **Appreciation**, **Perspectives**, or your saved **Favorite** quotes—or search instantly by player name, keyword, or theme.

🏟️ **Customize Ballpark & Gradient Backgrounds**  
Switch between 10 scenic baseball-field backgrounds, shuffle stadiums randomly, or choose clean sky, turf, and clay gradients. Tap anywhere on screen to hide controls for distraction-free reading.

🌟 **Save Favorites & Share Quote Cards**  
Bookmark favorite quotes locally on your device, copy quote text in one tap, or export crisp `3x` PNG quote cards ready to share with teammates and friends.

## 📱 Download for iOS

Download on the App Store  
[![App Store](https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg)](https://apps.apple.com/sa/app/baseball-quotespark/id6824148004)

- **Official Website & Live Deck Preview:** [baseballquotespark.github.io](https://baseballquotespark.github.io/)
- **Support:** [baseballquotespark.github.io/support/](https://baseballquotespark.github.io/support/)
- **Privacy Policy:** [baseballquotespark.github.io/privacy/](https://baseballquotespark.github.io/privacy/)
- **Give Feedback:** [tally.so/r/Pd5Q8e](https://tally.so/r/Pd5Q8e)

## 🗂️ Tech Stack & Project Structure

Built with **Flutter** and **Dart** (`sdk: ">=3.0.0 <4.0.0"`, Material 3):

- **State & Persistence:** `provider` (`QuotesProvider`) + `shared_preferences` for on-device favorites and feedback history
- **Sharing & Web Support:** `share_plus` (`RepaintBoundary` PNG image capture + text fallback), `http`, and `web`
- **Key Files:**
  - `lib/main.dart` — App entry point, Material 3 theme, and full-screen splash transition
  - `lib/models/quotes_data.dart` — `Quote` model, `quotes.json` loader, scenic field assignments, and alternating-author deck shuffle
  - `lib/models/quotes_provider.dart` — Deck navigation, category filtering, search, background selection, and persisted favorites
  - `lib/screens/home_screen.dart` — Swipeable `PageView` quote deck, dotted diamond navigation arrows, search/category/background/feedback sheets, and `3x` PNG card sharing
  - `lib/services/feedback_submit*.dart` — Cross-platform in-app feedback submission service
  - `quotes.json` & `assets/` — Curated quote dataset (`262` entries), 10 ballpark backgrounds (`assets/backgrounds/`), and splash artwork (`assets/splash/baseball_splash.jpg`)

## 📝 License

BaseballQuoteSpark is under the MIT license. See the accompanying [LICENSE](LICENSE) for more information.

## 🔧 Build

To run locally from source with the [Flutter SDK](https://docs.flutter.dev/get-started/install):

```bash
flutter pub get
flutter run
```

Can build the app with a Windows station and Android Studio.  
Then Android Studio can provide you an “.apk” file to side-load to your Android phone.  
When you’ve forked the repo to make your own app, you can do a yearly subscription as an Android Developer to publish to their Appstore.

Also can build the app with a Mac station, Xcode, Android Studio and a free developer account : [Create a Free Apple Developer account](https://www.appypie.com/blog/how-to-create-a-free-apple-developer-account)

Then Xcode will let you side-load to your iPhone. When you’ve forked the repo to make your own app, you can do a yearly subscription as an Apple Developer to publish to the Appstore.

To build the Flutter web bundle:

```bash
flutter build web
```

## 📚🖲️ Coding Editors

To develop this app with your own topic or theme, there are a couple of A.I. tools to assist you along the way. Cursor and Windsurf are A.I. based coding tools you can pull up alongside (vibe) your coding application like Xcode or Android Studio to add more screens, buttons, field elements and features for your app.

Cursor A.I. coding tool :  
[Cursor](https://www.cursor.com)

Windsurf A.I. coding tool :  
[Windsurf](https://windsurf.com)

## 🤝 Contributing

We welcome 👩🏾‍💻👨🏾‍💻 additions! If you’d like to help improve or expand this project, feel free to open an issue or submit a pull request.

## 📬 Contact

For feedback or questions feel free to [message](mailto:leapdeck1@gmail.com) ([baseballsmash1@gmail.com](mailto:baseballsmash1@gmail.com)) or visit our [Support page](https://baseballquotespark.github.io/support/) for assistance.
