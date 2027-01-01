# ha-ent-one

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-ent-one/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-ent-one/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-ent-one/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-ent-one/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-ent-one/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-ent-one/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-ent-one)](https://github.com/juju35/ha-ent-one/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-ent-one/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/custom_components/ent_one/brand/icon.png" alt="ENT ONE" width="120"></p>

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-ent-one">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/docs/one-logo.png" alt="ONE" height="60"></p>

Home Assistant integration for **ENT ONE**, the digital workspace of French primary schools built on the [Edifice](https://edifice.io) platform: liaison book, homework, messages, news and school calendar, with a Lovelace card and a sidebar panel included.

[![Open your Home Assistant instance and open a repository inside the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-ent-one&category=integration)

<img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card.png" alt="ent-one-card" width="380">

> [!IMPORTANT]
> Unofficial community project, neither made nor endorsed by Edifice, the Éducation nationale or an académie. The ENT has no public API: the integration calls the routes its web application uses, as [ent1-mcp](https://github.com/edouard-claude/ent1-mcp) does, and an ENT update can break it. The ONE panda logo used for the icon and the card belongs to Edifice.

## Features

- **Unread messages**, **Words to sign**, **Homework to do**, **News** and **Blog** sensors: a count, with the items (title, author, date, text) as attributes
- **Last update** sensor with the account (school, classes, children) and the upcoming events of the ENT's calendars
- **School** calendar: the ENT's events and every homework on its due date
- One **to-do list per homework notebook**: ticking an item marks the homework done in the ENT, like its check box (a notebook gone from the ENT has its list removed)
- `ent_one.sign_word` action to sign a word of the liaison book (read receipt), `ent_one.refresh` to read the ENT now
- `ent_one_new_message`, `ent_one_new_word`, `ent_one_new_homework` and `ent_one_new_blog_post` events for automations, and optional **notifications** to the notify actions of your choice
- `custom:ent-one-card` card, **shipped with the integration** and loaded automatically: counts, words to sign (with confirmation), homework to tick, unread messages, calendar and news
- `custom:ent-one-mini-card` compact card: the counts (each one hidden with its `show_*` option), with a button to open the full card
- **ENT ONE sidebar panel** with Home, Homework, Liaison book, Messages, News, Blog and Settings tabs
- Username and password stored in the entry or read from `secrets.yaml` at every update
- Silent re-login when the ENT session expires; after refused credentials it never retries on its own, so the account is not locked
- Diagnostics download with counts only: no name, message or word ever leaves Home Assistant
- English, French, German, Spanish, Serbian (Cyrillic and Latin), Italian, Dutch, Portuguese, Polish, Romanian, Danish, Swedish, Bulgarian, Russian, Ukrainian, Hungarian, Slovak, Czech, Slovenian, Latvian and Greek

## School closures in France

While school is closed, the illustrated header of the cards and of the panel goes on holiday: a suitcase and a picture of the season, with the name of the closure in the subtitle. What is still waiting stays in the picture. With `illustration: false`, the name alone is shown.

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-christmas.png" alt="Christmas holidays" width="260"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-christmas-dark.png" alt="Christmas holidays dark" width="260"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-winter.png" alt="winter holidays" width="260"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-winter-dark.png" alt="winter holidays dark" width="260"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-spring.png" alt="spring holidays" width="260"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-spring-dark.png" alt="spring holidays dark" width="260"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-summer.png" alt="summer holidays" width="260"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-summer-dark.png" alt="summer holidays dark" width="260"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-autumn.png" alt="autumn holidays" width="260"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-autumn-dark.png" alt="autumn holidays dark" width="260"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-public-holiday.png" alt="public holiday" width="260"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-public-holiday-dark.png" alt="public holiday dark" width="260"> |

The header reads `calendar.vacances_scolaires` and `calendar.france` independently. An available calendar with no event takes precedence over open data. Use dedicated all-day calendars for closures only. School bridges are read from the school calendar.

Override the entity IDs with `school_calendar` and `holiday_calendar`. For panels, set the corresponding HA text helpers `input_text.school_calendar` and `input_text.holiday_calendar`. Card configuration takes precedence over helpers.

If a source is missing or unavailable, the browser can contact [the public holiday API](https://calendrier.api.gouv.fr/jours-feries/) and [the school calendar](https://data.education.gouv.fr/explore/dataset/fr-en-calendrier-scolaire/). Set `school_academy` or `input_text.school_academy` to the official academy name (for example `Rennes`) to enable the school fallback. The holiday fallback uses `metropole` by default on French installations. Override it with `holiday_zone` or `input_text.holiday_zone`. Dates use Paris time. Official data cannot predict local closures missing from both calendars.

Only the academy or holiday region and year are requested. Successful responses are cached in memory for 24 hours. Set `school_api: false` on a card or turn off `input_boolean.school_api` globally to disable external requests.

## Supported integrations

<p><img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/custom_components/ent_one/brand/icon.png" alt="ENT ONE" height="40"></p>

The card and the panel read the sensors of this integration only. Any ENT built on Edifice (ENT ONE, NEO, ENT of local authorities) should work with its own address; ENTs that require ÉduConnect, FranceConnect or two-factor login are not supported.

## Prerequisites

- Home Assistant 2024.12 or later
- An ENT ONE account with a username and a password (parent account, usually `firstname.lastname`)
- The address of your académie's ENT, for example `https://ent1d.ac-reunion.fr`

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly:

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-ent-one&category=integration)

Then click **Install** and restart Home Assistant.

Or manually:

1. Open **Settings → Marketplace → Add from link** (top right; this needs a GitHub account connected)
2. Add `https://github.com/juju35/ha-ent-one` — Type: **Integration**
3. Open **ENT ONE** and click **Install**
4. Restart Home Assistant

The card is **part of the integration**: at startup it is added to the dashboard resources (`/ent_one_static/ent-one-card.js`, module). After an install or an update, restart Home Assistant and refresh the browser (clear the companion app cache if needed). If your dashboards are in YAML mode, the card is loaded on every page without going through the resources.

### Manual

Copy `custom_components/ent_one/` to `/config/custom_components/ent_one/`, then restart Home Assistant.
<!-- ha-marketplace:exclude-end -->

## Configuration

### Integration

[![Add integration](https://my.home-assistant.io/badges/config_flow_start.svg)](https://my.home-assistant.io/redirect/config_flow_start/?domain=ent_one)

**Settings → Devices & services → Add integration → ENT ONE**, then enter the ENT address, your username and your password. If the ENT asks for an action first (new terms, password change), sign in once in a browser and try again.

#### Username and password in secrets.yaml

Instead of the username and/or the password, you can give the **name of an entry of `secrets.yaml`** (`ent_one_password`, or `!secret ent_one_password`), in the fields under each one:

```yaml
# secrets.yaml
ent_one_username: "firstname.lastname"
ent_one_password: "your-ENT-password"
```

The integration then keeps only the entries' names and reads the secrets again at every update: after changing your ENT password, edit `secrets.yaml` and the next update logs in with it, without asking for anything. If the ENT refused the old password meanwhile, the reauthentication form only asks to confirm once the secret is updated, and it closes by itself when the next update succeeds. **⋮ → Reconfigure** switches each credential between a stored value and a secret.

### Card

Add the **ENT ONE** card from the card picker: every option is set in the visual editor. In YAML:

```yaml
type: custom:ent-one-card
```

| Option | Default | Description |
|---|---|---|
| `config_entry_id` | first account | ENT ONE account to show (useful with several accounts) |
| `title` | school name | Card title |
| `show_title` | `true` | Show the title in the header |
| `show_refresh` | `true` | Show the refresh button |
| `show_words` | `true` | Show the words of the liaison book to sign (section and count) |
| `show_homework` | `true` | Show the homework (section and count) |
| `show_done` | `true` | Show the homework already done (after the rest, struck through) |
| `show_messages` | `true` | Show the unread messages (section and count) |
| `show_events` | `true` | Show the upcoming events of the ENT's calendars |
| `show_news` | `false` | Show the school news |
| `show_blog` | `false` | Show the latest blog posts |
| `show_empty` | `false` | Keep the sections with nothing to show (the homework section always stays) |
| `max_items` | `5` | Items per section |
| `illustration` | `true` | Illustrated header: a primary school classroom with what is waiting (the sheet of the homework or the envelope of the unread messages, with their number), the school icon in the status colour (blue: things to deal with, grey: all done, amber: partly updated, red: unavailable, the picture in grey); `false` keeps the classic header |
| `animations` | `true` | The animations and the transitions: `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them |
| `illustration_theme` | `auto` | `auto` (follows the Home Assistant theme: night with a dark theme, day with a light theme), `day` or `night` |
| `language` | Auto | Force language: `en`, `fr`, `de`, `es`, `sr`, `sr-Latn`, `it`, `nl`, `pt`, `pl`, `ro`, `da`, `sv`, `bg`, `ru`, `uk`, `hu`, `sk`, `cs`, `sl`, `lv` or `el` (auto-detects from HA settings) |

Click a row with a chevron to unfold it: the start of a word, the text of a homework or a news item, the description of an event, with their attachments (images as thumbnails, other files as buttons); a click elsewhere folds it back. With the panel, a message opens in the panel's reading pane, and an unfolded word has a *Read* link to it; without the panel, a message unfolds to its start (loaded when unfolded, which marks it read in the ENT). Attachments, and links to the ENT's documents in a text, are fetched through Home Assistant with a signed link; a click opens them in a new tab (PDF and images shown, other files downloaded). A count opens the panel on its tab (or, without the panel, scrolls the card to its section). Times follow the 12 / 24 h setting of your Home Assistant profile.

**Sign** opens a confirmation at the top of the card, with the word's text: signing cannot be undone in the ENT. It is shown to administrators only (a child with a Home Assistant account must not sign their own words); other users see the words to sign without the button. The check box of a homework marks it done (or not done) in the ENT. Ticking homework, reading a message in full and opening attachments use the parent's ENT session, so they are reserved to administrators too: other users see the lists, with the check box greyed out.

The round button at the top right of the header opens the panel, on the account of the card; the globe opens the ENT ONE website.

### Mini card

A compact card for dashboards: unread messages, words to sign and homework to do. The button at the top right opens the full card in place; a click outside the card folds it back.

```yaml
type: custom:ent-one-mini-card
```

It takes the same options as `custom:ent-one-card` (both: set in the same visual editor); they apply to the full view.

<img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card.png" alt="ent-one-mini-card" width="260">

### Panel

The **ENT ONE** entry of the sidebar opens a panel drawn for the ENT, under an illustrated header (one picture per tab, status in the icon's colour, refresh and open-ENT buttons), one tab per application (the tab is kept in the address):

| Tab | Content |
|---|---|
| Home | A child filter (with two children or more), the school week (homework left per day, a dot for an event; a click keeps only that day), tiles for the liaison book, homework, messages and next event (count as badge, coloured state line), then *To do* (words to sign, homework), *To read* (unread messages, news) and the calendar |
| Homework | One tile per due day with its progress (done / total), filtered by notebook, with its text; done ones can be hidden |
| Liaison book | The child filter, the recent words on the left, the one chosen on the right with its text, its attachments shown (images, PDF viewer) and the *Sign* button |
| Messages | Like a mail client: the last messages of the inbox on the left, the one chosen on the right with its text and its attachments shown (images, PDF viewer), and a link to the ENT's messaging. On a phone, the message replaces the list (*Back* returns to it) |
| News | The school news in full |
| Blog | Like ONE's blog: a filter per blog, a feed of post cards (start of the text, pictures, comments) and the post read in full with *Read more* |
| Settings | The account options, including the tabs shown in the panel (Homework, Liaison book, Messages, News, Blog: a hidden tab also leaves the home page) and who its top bar is hidden for; only administrators can change them |

Each tab has its own picture in the header, drawn from your data by day and by night: the classroom and its blackboard, the exercise book with the homework to tick, the coat rack and the liaison book to sign, the letter box and the class's pigeonholes, the noticeboard at the school gate, the photos of the blog on their line, and the abacus of the settings. The title is the school's name on Home and the tab's name on the others, with its own result beside it (homework left, words to sign…). On a phone the most telling part of the picture stays beside the text. When the portal cannot be reached, the picture turns grey.

**Hide the panel's top bar** (*No*, *For everyone*, *For non-admins*; in the integration options or the Settings tab) leaves the tabs alone at the top: the refresh and open-ENT buttons move to the right of the tabs, and on a phone the menu button to their left.

**Header on phones** (*Normal* or *Tall*, in the same places): *Tall* gives phones a 118 px header, with the whole picture under the title and the buttons.

With several accounts, a menu at the right of the tabs switches between them. The child and Homework filters are remembered in the browser, the Home rows unfold like the card's, and the tabs can be browsed with the arrow keys.

### Actions

```yaml
action: ent_one.sign_word
data:
  word_id: "1234"
  child_id: "abcd-1234"
```

`word_id` and `child_id` come from the `words` attribute of the **Words to sign** sensor. `ent_one.sign_word` is reserved to administrators. `ent_one.refresh` reads the ENT now. With several accounts, add `config_entry_id`. Errors are translated in the Home Assistant language.

### Events

| Event | When | Data |
|---|---|---|
| `ent_one_new_message` | An unread message appears | `id`, `subject`, `sender` |
| `ent_one_new_word` | A word to sign appears | `id`, `child_id`, `child`, `title` |
| `ent_one_new_homework` | A homework to do appears | `id`, `book`, `date`, `title` |
| `ent_one_new_blog_post` | A blog post appears | `id`, `blog_id`, `blog`, `title`, `author` |

Every event also carries `config_entry_id`. Nothing fires at startup or after a reload, nor for what a section holds when it is first read after failing, and an item fires once only. A homework fires when it enters the homework window (14 days by default), which can be later than when the teacher posted it.

```yaml
triggers:
  - trigger: event
    event_type: ent_one_new_word
actions:
  - action: notify.mobile_app_phone
    data:
      title: "Word to sign for {{ trigger.event.data.child }}"
      message: "{{ trigger.event.data.title }}"
```

### Diagnostics

**Settings → Devices & services → ENT ONE → ⋮ → Download diagnostics** gives the options and the number of items of each kind. Username, password, names and contents are never included: the ENT holds children's data.

## Screenshots

### Animations

The illustrated header of the card plays what is waiting: with unread messages the envelope bobs and its count blinks; with homework left or a word to sign (every message read), the pen writes on the sheet. When everything is done, the ticked sheet stays still. Animations stop when the system asks for reduced motion.

Card header, unread messages and homework left:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card-header-messages.gif" alt="card header, unread messages" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card-header-messages-dark.gif" alt="card header, unread messages, dark" width="400"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card-header-homework.gif" alt="card header, homework left" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card-header-homework-dark.gif" alt="card header, homework left, dark" width="400"> |

While the ENT is read, the refresh button spins until the update finishes.

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/refreshing.gif" alt="refresh animation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/refreshing-dark.gif" alt="refresh animation dark" width="400"> |

A word unfolded to its text:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card-unfolded.png" alt="unfolded word" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card-unfolded-dark.png" alt="unfolded word dark" width="400"> |

A message unfolded: its text and attachments, read on demand:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card-message.png" alt="unfolded message" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card-message-dark.png" alt="unfolded message dark" width="400"> |

The card, with the news shown:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card.png" alt="card" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card-dark.png" alt="card dark" width="400"> |

Signing a word: the confirmation at the top of the card.

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card-sign.png" alt="sign confirmation" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/card-sign-dark.png" alt="sign confirmation dark" width="400"> |

The mini card:

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card.png" alt="mini card" width="260"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-dark.png" alt="mini card dark" width="260"> |

The mini card expanded by its detail button: the full card.

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-zoom.png" alt="mini card expanded" width="400"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/mini-card-zoom-dark.png" alt="mini card expanded dark" width="400"> |

The sidebar entry, with a badge counting what there is to deal with (words to sign, homework to do and unread messages):

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/sidebar.png" alt="sidebar badge" width="240"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/sidebar-dark.png" alt="sidebar badge dark" width="240"> |

The panel: Home (child filter, week, tiles, To do / To read), the same with the top bar hidden, and Homework (one tile per day with its progress):

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel.png" alt="panel" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-dark.png" alt="panel dark" width="480"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-bare.png" alt="panel, top bar hidden" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-bare-dark.png" alt="panel, top bar hidden, dark" width="480"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/phone.png" alt="On a phone" width="260"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/phone-dark.png" alt="On a phone, dark" width="260"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/phone-tall.png" alt="On a phone, tall header" width="260"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/phone-tall-dark.png" alt="On a phone, tall header, dark" width="260"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-homework.png" alt="panel homework" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-homework-dark.png" alt="panel homework dark" width="480"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-messages.png" alt="panel messages" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-messages-dark.png" alt="panel messages dark" width="480"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-words.png" alt="panel liaison book" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-words-dark.png" alt="panel liaison book dark" width="480"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-news.png" alt="panel news" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-news-dark.png" alt="panel news dark" width="480"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-blog.png" alt="panel blog" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-blog-dark.png" alt="panel blog dark" width="480"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-blog-post.png" alt="panel blog post" width="480"> | <img src="https://raw.githubusercontent.com/juju35/ha-ent-one/main/screenshots/panel-blog-post-dark.png" alt="panel blog post dark" width="480"> |

## How it works

The integration logs in like the ENT's web page (`POST /auth/login`, session cookie in its own cookie jar, `X-XSRF-TOKEN` on writes) and reads, at each update: the account (`/auth/oauth2/userinfo`), the unread count and last inbox messages (`/conversation`), the liaison book of each child (`/schoolbook`), the homework notebooks and their done statuses (`/homeworks`), the news (`/actualites`), the blog posts (`/blog`) and the calendars (`/calendar`). An application the ENT does not have (HTTP 403 or 404) stays empty rather than out of date. A message is read (`/conversation/api/messages/{id}`) only when you unfold it, and a file is fetched only when you open it, through `/api/ent_one/file/<entry_id>` (Home Assistant login required, only ENT document paths, 25 MB at most). A lost session (401 or a redirect) triggers one silent re-login and one replay; refused credentials stop every attempt and start a reauthentication. An application missing from an ENT, or failing once, keeps its last content and is listed in the sensors' `stale` attribute; the card then shows *Partly updated*.

## Development

The card and the panel are written as ES modules in `src/ent-one-card/` and `src/ent-one-panel/` (entry `index.js`, translations one file per language in `i18n/`). `scripts/build-frontend.mjs` assembles them into `custom_components/ent_one/frontend/ent-one-card.js` and `ent-one-panel.js`, which are not committed: build them before running Home Assistant or the tests. The modules share one scope once assembled, so top-level names stay unique; a new module must be listed in its `index.js`.

```bash
npm install --no-save --no-package-lock acorn@8.19.0 && node scripts/build-frontend.mjs
pip install -r requirements_test.txt && pytest
node --test test/*.test.mjs
pip install playwright==1.64.1 pillow && playwright install chromium
python scripts/screenshots.py   # renders the card, mini card and panel stills and the GIFs of the header animations and of the refresh (needs ffmpeg) into screenshots/
```

### Releasing

1. Bump the version in `custom_components/ent_one/manifest.json` and `ENT_ONE_CARD_VERSION` in `src/ent-one-card/card-picker.js`
2. Add a `## <version>` section at the top of [CHANGELOG.md](https://github.com/juju35/ha-ent-one/blob/main/CHANGELOG.md)
3. Merge to `main`, then run the **Release** workflow by hand (`gh workflow run release.yml`): it creates the tag and the GitHub release with the changelog section as notes

## Translations

The integration, the card and the panel follow the language of Home Assistant (the card's `language` option can force another one). Currently supported:

| Language | Code |
|---|---|
| English | `en` |
| Français | `fr` |
| Deutsch | `de` |
| Español | `es` |
| Српски | `sr` |
| Srpski (latinica) | `sr-Latn` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Română | `ro` |
| Dansk | `da` |
| Svenska | `sv` |
| Български | `bg` |
| Русский | `ru` |
| Українська | `uk` |
| Magyar | `hu` |
| Slovenčina | `sk` |
| Čeština | `cs` |
| Slovenščina | `sl` |
| Latviešu | `lv` |
| Ελληνικά | `el` |

Brazilian Portuguese (`pt-BR`): pt-BR uses the European Portuguese texts, in the integration and the card.

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-ent-one/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>
