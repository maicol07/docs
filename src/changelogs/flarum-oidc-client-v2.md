# Changelog
Major changes are marked with :exclamation:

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
