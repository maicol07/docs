---
title: Flarum SSO Extension
description: "Single Sign On for Flarum: a bridge between your forum and your auth system."
badge: Flarum extension
tone: primary
changelog: flarum-ext-sso
---

<div class="center">
  <img src="/flarum-sso/flarum_sso.png" alt="Flarum SSO">

![Supports latest Flarum version?](https://flarum-badge-api.davwheat.dev/v1/compat-latest/maicol07/flarum-ext-sso) [![Latest Stable Version](https://poser.pugx.org/maicol07/flarum-ext-sso/v)](https://packagist.org/packages/maicol07/flarum-ext-sso) [![Total Downloads](https://poser.pugx.org/maicol07/flarum-ext-sso/downloads)](https://packagist.org/packages/maicol07/flarum-ext-sso) [![Latest Unstable Version](https://poser.pugx.org/maicol07/flarum-ext-sso/v/unstable)](https://packagist.org/packages/maicol07/flarum-ext-sso) [![License](https://poser.pugx.org/maicol07/flarum-ext-sso/license)](https://packagist.org/packages/maicol07/flarum-ext-sso) 
  
This extension equips Flarum with [Single Sign On (shortly SSO)](https://en.wikipedia.org/wiki/Single_sign-on). Basically, this extension will act as a bridge between Flarum and your SSO/Auth system. The extension is useful if you run Flarum on a subdomain but you want to use the login mechanism of your main website.
</div>

:::note
If you have an OpenID Connect provider/auth system you can use my [OpenID Connect Client Extension](https://discuss.flarum.org/d/28245-flarum-openid-connect-client), that requires zero coding from your side. You only have to configure it and you're ready to go!
:::

## Requirements
- PHP 7.3+
- PHP JSON extension enabled
- The following PHP extensions installed and enabled if you want to use JWT features (premium):
	- Hash
  - Mbstring
  - OpenSSL
  - Sodium

## How does it work?

> Workflow based on this [post](https://discuss.flarum.org/d/2808-how-i-implemented-cross-authentication-with-flarum).

The user wants to login to your Auth system. Once his login attempt is successful, a POST request is sent to Flarum API from one of the extension plugins to retrieve the user access token (verifying his credentials). He will be created in the Flarum database (through an API request) if he isn't signed up on Flarum.
Then, the access token is saved in a cookie to be used when the user visits Flarum (this cookie keeps the login active).

## Extension, Plugins & Addons
This section covers the difference between plugins and addons.

### Extension
This is the standard Flarum extension, installable on Flarum following the [Installation](#installation) instructions. This is required since it activates the user when he is added to the database, manage his logout, changes the Login and Signup links destination, ...

### Plugins
A plugin is a library/package that you install on your Auth system to communicate with Flarum. This allows you to login, signup, update or logout the user (*these are only examples, there may be other features along these ones*). Some plugins are already developed for you and needs only to add the proper settings, like the WordPress plugin.

Examples of plugins are the PHP and WordPress ones. You can find them in the "Plugins" section in the left sidebar.

### Addons
Addons are additional features that can be added to the plugin(s). The installation method changes with the plugin you are using. For example, with the PHP plugin you have to add an addon calling an object method, while on WordPress you need to install it through the plugins screen.

Examples of addons are the Groups and the JWT ones.

## Installation
Install by executing the command below and activate the extension in Flarum Administration area.
```
composer require maicol07/flarum-ext-sso
```

You'll also need a plugin to get it work with your auth system. You can choose one from the "Plugins" section in the left sidebar.

#### ⚠️ PHP versions support/drop notice
PHP versions will be supported until its [EOL](https://www.php.net/supported-versions.php).
If Flarum core changes PHP version before the official EOL, I'll update too the version accordingly to what they have chosen.

## Upgrading
Upgrade by executing the command below, like with every other extension.
```
composer update maicol07/flarum-ext-sso
```

## Configuration
Here is the explanation of all the extension settings:
- **Signup URL**: URL where the user will be redirected when the Signup button is clicked
- **Login URL**: URL where the user will be redirected when the Login button is clicked
- **Logout URL**: URL where the user will be redirected when the Logout button is clicked
- **Manage account URL (available in 1.8+)**: URL where the user will be redirected whenthe Manage Account button is clicked. This button shows up in the user settings only if this setting has a valid URL.
- **Open account management in a new tab (available in 1.8+)**: Open the link of the Manage Account button in a new tab
- **Remove login button**: Removes the login button from Flarum frontend
- **Remove signup button**: Removes the signup button from Flarum frontend
- **Cookies name prefix**: Prefix of the token cookie. Set by default to "flarum"

- **Provider mode**: Enable this option to use the provider mode (SSO between Flarum instances).
            Allows other Flarum instances to login an user of this Flarum instance.
            This will disable the standard SSO feature with other websites.

Default values for WordPress are:
- **Signup url**: `https://example.com/wp-login.php?action=register`
- **Login url**: `https://example.com/wp-login.php?redirect_to=forum` (The `redirect_to=forum` part is important as it will redirect your users back to the forum)
- **Logout url**: `https://example.com/wp-login.php?action=logout`

### Addons related settings
#### JWT Addon
- **Issuer domain**: The `iss` claim of your JWT. This is the domain that issues the JWT. Typically, this corresponds with the root domain.
- **Signing algorithm**: Algorithm used in the JWT addon to sign the token.
- **Signer key**: The base64 encoded signer key of your JWT. You can generate one with this tool: [Cryptokey](https://github.com/AndrewCarterUK/CryptoKey)

##### ⚠️ Package required
This addon requires the `lcobucci/jwt:>=4.1` package added (and installed) to Flarum `composer.json` to work.

### Provider mode
:::note
Sponsored by @kuaza from https://sorucevap.com
:::

You can enable provider mode to register Flarum instances as clients and login users with your provider Flarum account.
To do so, you must obtain an API key and a password token for each Flarum client you want to add (check in the [PHP plugin options](https://docs.maicol07.it/en/flarum-sso/plugins/php#options) how to obtain them).
Then you have to enable the "Provider mode" in the main flarum instance you want to be the provider and register clients with their parameters:
- **Name**: Name of the client Flarum instance
- **URL**: URL of the client Flarum instance
- **API Key**: URL of the client Flarum instance (refer to the PHP plugin instructions)
- **Password token**: Password token of the client Flarum instance (refer to the PHP plugin instructions)
- **Verify SSL**: Verify the SSL certificate of the client Flarum instance when making requests to it.

In the client Flarum you have to set it up normally, but you have to set the Cookie prefix setting this way: if the client name is filled in provider, then the cookie prefix is the client name, otherwise it will be equal to the value of the URL field of the client.

:::caution
Beware that using a client name that contains spaces or special characters might cause problems when an user tries to login!
:::


## Links
- [Forum thread](https://discuss.flarum.org/d/21666-php-and-wordpress-single-sign-on-sso)
- [Extiverse](https://extiverse.com/extension/maicol07/flarum-ext-sso)
- [Packagist](https://packagist.org/packages/maicol07/flarum-ext-sso)
- [Github](https://github.com/maicol07/flarum-ext-sso)
