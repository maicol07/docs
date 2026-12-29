<div align="center">

<img src="public/logo-docs.svg" width="96" alt="Maicol07 Docs logo" />

# Maicol07 Docs

**Guides, references and changelogs for maicol07's open source projects.**

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fdocs.maicol07.it&style=for-the-badge&label=docs.maicol07.it)](https://docs.maicol07.it)
[![Crowdin](https://badges.crowdin.net/e/eaa479a7d03d055bf4c3246cdd45137e/localized.svg)](https://maicol07.crowdin.com/maicol07-docs)

[![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![Starlight](https://img.shields.io/badge/Starlight-FF6D00?logo=astro&logoColor=white)](https://starlight.astro.build)
[![Material 3](https://img.shields.io/badge/Material%203-757575?logo=materialdesign&logoColor=white)](https://m3.material.io)
[![Bun](https://img.shields.io/badge/Bun-000000?logo=bun&logoColor=white)](https://bun.sh)

[**Read the docs →**](https://docs.maicol07.it)

</div>

---

## 📚 What's inside

| Project | Description |
| --- | --- |
| 🧩 [**Flarum SSO**](https://docs.maicol07.it/en/flarum-sso/ext/) | Single Sign On bridge between Flarum and your auth system, with PHP and WordPress plugins |
| 🔐 [**Flarum OIDC Client**](https://docs.maicol07.it/en/flarum-oidc-client/) | Connect Flarum to an OpenID Provider |
| 🐘 [**Flarum API Client**](https://docs.maicol07.it/en/flarum-api-client/) | PHP client for the Flarum REST API |
| 🎨 [**Modpack Sphaxifier**](https://docs.maicol07.it/en/modpack-sphaxifier/) | Builds resource packs for Minecraft modpacks from Sphax mod patches |
| 👤 [**Account**](https://docs.maicol07.it/en/account/) | Maicol07 Account overview, sign up and login |

Available in 🇬🇧 English and 🇮🇹 Italian.

## ✨ Highlights

- **Material 3 Expressive** design on top of Starlight, built with [Material Web](https://github.com/material-components/material-web) components
- **Changelogs** rendered on each project page, pulled from upstream `CHANGELOG.md` files at build time where available
- **Topic tabs** in the header, one per project
- **Crowdin** translations synced into the repo

## 🚀 Quick start

> [!NOTE]
> Requires [Bun](https://bun.sh). The build fetches changelogs from GitHub, so it needs network access.

```sh
bun install
bun run dev      # http://localhost:4321
bun run build    # static output in dist/
bun run preview  # serve the build
```

## 🗂️ Project structure

```text
├── astro.config.mjs            # Starlight setup, legacy redirects
├── public/                     # static assets and screenshots
└── src/
    ├── changelogs/             # local changelogs + parser
    ├── components/starlight/   # Starlight component overrides
    ├── content/docs/
    │   ├── en/                 # English pages (source language)
    │   └── it/                 # translations from Crowdin
    ├── content.config.ts       # collections and changelog sources
    ├── styles/                 # Material 3 theme
    └── topics.mjs              # sidebar topics and home project cards
```

<details>
<summary><b>➕ Adding a page</b></summary>

1. Create the Markdown/MDX file under `src/content/docs/en/`.
2. Add it to the matching topic in `TOPICS` in `src/topics.mjs`.

</details>

<details>
<summary><b>📝 Changelogs</b></summary>

Set `changelog: <project>` in a page's frontmatter to append that project's changelog. Sources live in `CHANGELOG_SOURCES` (`src/content.config.ts`): an upstream `CHANGELOG.md` URL or a local file in `src/changelogs/`.

Parser self-check:

```sh
bun src/changelogs/parse.check.ts
```

</details>

## 🤝 Contributing

- **Fix or improve a page.** Use the *Edit page* link at the bottom of any page, or open a pull request.
- **Translate.** Join the project on [Crowdin](https://maicol07.crowdin.com/maicol07-docs).

> [!IMPORTANT]
> Only edit files in `src/content/docs/en/` directly. Translations are managed on Crowdin and overwritten on sync.

<div align="center">
<sub>Made with ❤️ by <a href="https://github.com/maicol07">maicol07</a></sub>
</div>
