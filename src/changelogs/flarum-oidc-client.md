# Changelog
Major changes are marked with :exclamation:

## 3.1 (2023-06-30)
- fix: Avatar uploading from user profile isn't disabled when syncing avatars

## 3.0 (2023-06-30)
### ✨ Features
- `b0dcf6c` ✨ Disable logout switch if SSO mode isn't enabled
- `8760f75` ✨ Added `email_verified` claim skip verification
- `f48608d` ✨ :exclamation: Added new SettingsPage
- `2591623` ✨ ⬆️ :exclamation: Upgraded to OIDC client v3
	Highlights:
   - :exclamation: Replaced lcobucci/jwt with web-token/jwt-* (JWKS support!)
   - :exclamation: Enhanced autodiscovery and JWT validation (should be more resilient now)
   - PHP mbstring extension is required for JWT operations
	- PHP 8.1 enums are used for some configuration properties

### ⚡ Performance Improvements
- `6208ef6` ⚡ Removed other save calls
- `bccc86b` ⚡ Performance improvements

### 🐛 Bug Fixes
- `24951c3` Fix autodiscovery request
- `be2f738` Raised missing registered event
- `91a67a1` `joined_at` field unfilled
- `6396480` `joined_at` field unfilled
- `3daf94e` Exception when nickname extension is not enabled
- `d0de966` 🐛 Exception when the login button is clicked and the "Remove signup button" option is enabled
- `b6bac18` 🐛 Fixed a rare bug when logging in

    An exception was thrown if the user followed this steps:
    - Settings -> Connect to OIDC
    - Logout
    - Login
- `d9f0962` Restore missing provider name setting
- `245ddb7` Enforce correct types via casting
- `27c0b15` Fix default settings not working
- `3b34245` Enable buttons only when connected to OIDC provider
- `b93f683` 🐛 Manage account button not working on normal click
- `b17b439` 🐛 Remove change email and password buttons

### ♻ Code Refactoring
- `384f4fe` ♻️ Use constructor properties

### 📝 Docs changes
- `889e55a` 📝 Updated README
- `6710672` 📝 Updated docs link

### 👷 Building scripts changes
- `b43e965` 📦 Updated compiled files
- `3f30e75` Added builded files

### 👷 CI changes
- `1bbd69d` Added changelog generator
- `dd18780` 💚 Fix failing workflow

### Other changes
- `135822d` 🌐 Updated translation
- `b43766a` **deps:** ⏪ Reverted to Typescript 4
- `6044432` **deps:** ⬆️ Upgraded and cleaned dependencies

## 2.0.2 (2022-12-13)
- fix: Fix settings not working

## 2.0.1 (2022-12-12)
- fix: 🐛 Fix avatars sync when picture isn't provided
- perf: Optimized code

## 2.0 (2021-10-18)
- The internal OpenID Connect Client, which you can find [here](https://github.com/maicol07/oidc-client-php), has got a major refactor. Due to this big change, the **minimum PHP version has been bumped to PHP 8.0**
    - This will improve the overall performance of the extensions, powered by new PHP 8 features!

## 1.0.2 (2021-09-27)
- fix: 🐛 Fixed exception when not inserting provider URL
The issue was caused by a check via autodiscovery about PKCE methods

## 1.0.1 (2021-07-21)
- Added more metadata to composer.json
- Updated README (also on Extiverse)

## 1.0 (2021-07-20)
- First version
