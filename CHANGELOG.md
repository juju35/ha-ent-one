# Changelog

## 1.16.0 - 2027-01-01

### Features
- **`animations: false`**: stops everything that moves in one card, its animations and its transitions, and keeps its states and its buttons. In YAML and in the visual editor, for the full card and the mini card. Nothing changes without it, and the reduced motion setting of the system still stops them everywhere.

## 1.15.4 - 2026-12-30

### Fixes
- **Panel**: opened before any dashboard, on a page that has already loaded more than 250 files, the texts it shares with the card are shown in your language instead of staying in English

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster.

## 1.15.3 - 2026-12-30

### Fixes
- **Panel**: when new data comes in, only what changed is drawn again: a button keeps its focus, and the settings being edited are left alone

### Performance
- The panel opens faster the first time after an update, away from home above all: Home Assistant now sends the files of the integration compressed, 90 KB instead of 290 KB

## 1.15.2 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.

## 1.15.1 - 2026-12-26

### Fixes
- **Panel**: the message read, and the list next to it, stay where they were scrolled to when the panel refreshes. Opening a message no longer brings the list back to its top either.

## 1.15.0 - 2026-12-25

### Features
- **Cards**: a round button at the top right of the header opens the panel, on the card's account. The button to the ENT ONE website now has a globe icon.

### Fixes
- **Card and panel**: the images and PDFs of the messages opened no longer pile up in the browser's memory until the page is reloaded: the last 20 are kept, the older ones are freed and fetched again when shown.

## 1.14.1 - 2026-12-24

### Fixes
- **Card and panel**: the illustrated header follows a switch between the light and dark modes at once, without reloading the page.

## 1.14.0 - 2026-12-22

### Features
- Each tab of the panel has its own illustrated header, drawn from your data by day and by night: the classroom and its blackboard, the exercise book with the homework to tick, the coat rack and the liaison book to sign, the letter box and the class's pigeonholes, the noticeboard at the school gate, the photos of the blog on their line, and the abacus of the settings.
- The title of every tab but Home is the tab's name, with its own result beside it and its latest item under it; Home keeps the school's name, the children and the last update.
- On a phone, the most telling part of the picture stays beside the text, and the tall header shows all of it.
- During the school holidays, the suitcase and the picture of the season stay on Home; when the portal cannot be reached, the picture turns grey on every tab.

## 1.13.0 - 2026-12-22

### Features
- The illustrated header is redrawn as a primary school classroom: the alphabet, the blackboard, the desks and a globe, with a lit window by night.
- What is waiting is larger: the envelope with the number of unread messages, the sheet and its pen, now with the number of homework and words to sign, or the ticked sheet. When the ENT cannot be reached, the picture turns grey under a crossed out cloud.
- During the school holidays a suitcase waits with a decorated fir tree, a snowman, tulips, a parasol, a pumpkin, or bunting and balloons on a public holiday; what is waiting stays shown over it.
- The picture fades in right of the text, whatever the length of the title and the width of the card; the panel shows it too, on the tall phone header as well.

## 1.12.0 - 2026-12-22

### Features
- Add **Header on phones** to Settings: Tall gives phones a 118 px header, with the scene under the title and the buttons.
- Draw the header, the tabs and the folded bar up to the edges of the screen on phones with a status bar, a camera or a status capsule, their content staying clear of it.

## 1.11.0 - 2026-12-22

### Features
- Add detail to the schoolbag and books in the illustrated header.

## 1.10.0 - 2026-12-22

### Features
- School closures are drawn in the illustrated header instead of a plain bar above it, on the cards and the panel: the schoolbag becomes a suitcase with a picture of the season (fir tree, snowman, blossom, parasol, autumn leaves, bunting for public holidays and bridge days), and the closure's name joins the subtitle. The status pill stays, and whatever is waiting (unread messages, homework) stays in the picture.

### Fixes
- The closure no longer disappears while the open data is read again, nor when it cannot be reached.

## 1.9.0 - 2026-12-21

### Features
- Show active school breaks, French public holidays and school bridge days in a status banner.

## 1.8.1 - 2026-12-17

### Fixes
- **Multi-school accounts**: list every school of the account in the integration title, card header, panel header and account picker instead of only the first one, expand existing truncated titles on setup, skip trashed blogs, and keep available children's liaison words, homework books, blogs and calendars when another child's or school's module returns HTTP 403/404.

## 1.8.0 - 2026-12-13

### Features
- New icon, in the shared style of the ha-* integrations: a rounded tile in the colour of its family, a white pictogram that says what it does and a round badge for the detail (mdi:notebook-edit + mdi:message-text). The sidebar entry now shows `mdi:notebook-edit` (was `ent_one:panda`), the same pictogram as the icon.

## 1.7.11 - 2026-12-12

### Fixes
- **The cards no longer stay in English on the first opening of the app**: only English ships in the bundle, every other language is fetched when a card first needs it, and the cards are redrawn once it is in. That redraw only reached the cards attached to the page, while Home Assistant builds a view's cards and gives them their state before attaching them (one by one in the masonry view, and a cached view keeps them detached): a card drawn in English meanwhile kept English until the page was reloaded, whatever its `language` option. Every card and visual editor configured so far is now redrawn, attached or not; the language picked in Home Assistant's profile is fetched at start-up even when the page does not show it yet; and a language file that fails to load (a cold start, a network hiccup) is fetched again a few times, with a growing delay, instead of leaving English for good.
- **Buttons per the ha-* charter** (card and panel): an outline on a see-through face, in the text color, with an 18 px radius — Cancel, Sign in a list, the attachments and the filters; the main action of a block (Confirm, Save, Sign in the reading pane) with an accent outline; no more tinted fill on the picked filter nor on the folded bar's picked tab. The card's tiles and the panel's tiles take the 10 px radius.

## 1.7.10 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a fraction of a pixel kept the old placement, the title cut beside the pill.

## 1.7.9 - 2026-12-10

### Fixes
- **Sidebar**: the panel's icon is checked again when Home Assistant reconnects (restart, update, connection back), as the sidebar may be rebuilt without a page reload.

## 1.7.8 - 2026-12-09

### Fixes
- The page background a theme sets behind every page (`ha-panel-background`, e.g. the ha-christmas scenery) now really shows behind the panel: Home Assistant paints the custom panel's wrapper with the page color, which hid it; the panel makes that wrapper transparent.

## 1.7.7 - 2026-12-09

### Fixes
- The panel page is transparent, so the background a theme sets behind every page (`ha-panel-background`, Home Assistant 2026.12+, e.g. the ha-christmas scenery) shows behind the panel instead of being hidden by a flat color. Unchanged with themes that set no such background.

## 1.7.6 - 2026-12-09

### Fixes
- **Sidebar**: the panel's custom icon no longer stays blank until the page is reloaded. Home Assistant drew it in its legacy mode when the sidebar came before the icon set (first load, app resumed, panel added with the page open) and never left that mode; the icon set now fixes those icons whenever the sidebar is drawn or rebuilt, and when the page comes back to the foreground.

## 1.7.5 - 2026-11-29

### Fixes
- Contrast: the panel's cards stand out from the page with a deeper soft shadow (raised cards with a thin edge in a dark theme) and their rows from the cards, as in the other ha-* panels.

## 1.7.4 - 2026-11-27

### Fixes
- Opening a document: the new tab no longer keeps a link back to the Home Assistant page (`opener` cut).

## 1.7.3 - 2026-11-24

### Maintenance
- The card and panel sources are split into ES modules (`src/ent-one-card/`, `src/ent-one-panel/`, translations one file per language), assembled at build by `scripts/build-frontend.mjs` into the same single files, which are no longer committed. No behaviour change.

## 1.7.2 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.7.1 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.7.0 - 2026-11-21

### Features
- Panel: past 24 px of scroll the top bar folds into one sticky bar, as on the dashboards' illustrated headers (ha-dashboard-header) — the icon, title and line, the tabs as round icon pills with their counts, the status pill and the round buttons; back at the top it unfolds. The content does not move. On a narrow panel the pills get a row of their own under the bar, the status turns to a dot and only the first round button is kept.

## 1.6.7 - 2026-11-20

### Fixes
- Sidebar: the panel's icon no longer stays blank on a page's first load (until a reload). Home Assistant draws an icon whose set is not registered yet in a legacy mode it never leaves; the icon module now clears it and draws the icon again once the sidebar is there.

## 1.6.6 - 2026-11-20

### Fixes
- Security: reading a message in full (`ent_one/message`), ticking homework (`ent_one/homework_done`) and the file view (attachments, workspace documents) are reserved to administrators, like signing a word: they act with the parent's ENT session. The Settings tab no longer sends the ENT's address to other users. In the card and the panel, the homework check box is greyed out for them.

### Maintenance
- Tests: reauthentication (stored password and secret), refused reconfiguration and the options flow are covered.

## 1.6.5 - 2026-11-20

### Fixes
- The status pill is placed from the card's first frame: it was measured before Home Assistant's `<ha-card>` had laid out its content (0 px wide), so for a frame it showed on the wrong line (under the title, or beside it when it belongs under it), sometimes changing the card's height, before jumping to its place. It is now fitted once the card is drawn.
- **Security, ENT files**: a file path with encoded dot segments or slashes (`%2e%2e`, `%2f`) is refused. The HTTP client resolves them, so such a path could leave the document and attachment routes and fetch any other ENT page with the account's session through `/api/ent_one/file`.
- Card: a state update patches the card in place instead of drawing it again — the banner's picture, the attachment thumbnails and their animations keep their nodes, an unfolded row stays as it is, and the card keeps its height: a re-created card is laid out again, which can make the dashboard jump (scroll anchoring). Updates of other entities still touch nothing.

## 1.6.4 - 2026-11-19

### Fixes
- **Sidebar badge**: with the sidebar collapsed, the count now sits over the top-right corner of the ONE icon, like Home Assistant's own badges, instead of beside it at the sidebar's edge (a custom panel's icon is an `<ha-icon>`, which Home Assistant's badge rule does not place).

## 1.6.3 - 2026-11-19

### Fixes
- **Panel, aligned with the other ha-* panels**: the header's round buttons (refresh, open the ENT) stand at the right edge, in the panels' glass at 34 px, centred on the sky; the school corner moves just left of them.
- **Hide the top bar**: the option reads "Hide the top bar" (was "Hide the panel's top bar"), its choices No / For everyone / For non-admins, worded as on the other panels in every language.

## 1.6.2 - 2026-11-19

### Fixes
- Panel and card header: the ONE panda badge keeps its size at the school icon's bottom right — the icon's size rule also caught the badge's pictogram, which overflowed its white tile.

## 1.6.1 - 2026-11-19

### Fixes
- Panel: the tab bar takes the page background instead of the theme's header colour — with Home Assistant's default light theme the tabs showed grey text on blue. It also stays at the top while scrolling.
- Panel home: the week strip is left out when the Homework tab is turned off (it only counted homework).

## 1.6.0 - 2026-11-19

### Features
- Panel redesign: the card's illustrated header across the page (school corner, ground bar, status in the icon's colour, ONE panda badge, round glass buttons), the account choice moved to the right of the tabs.
- Panel home: a child filter (All, then one chip per child with the words left to sign), a week strip (homework left per day, a dot for an event, a click keeps only that day), chart tiles (tinted pastille with its count, coloured state line) for the liaison book, homework, messages and calendar, then To do, To read and Calendar boxes.
- Panel Liaison book: the same child filter, remembered in the browser.
- Panel Homework: one tile per due day with its progress (done / total and a bar).
- Panel: option *Hide the panel's top bar* (No, For everyone, For non-admins), in the integration options and the Settings tab — the tabs stay, with the refresh and open-ENT buttons at their right and the menu button at their left on a phone.
- Screenshots: one GIF per header animation (unread messages, homework left) for the card and the panel, light and dark, shown in the README.

### Fixes
- Screenshots: the GIFs really move — frames were captured with animations disabled, which reset them (the refresh GIF showed a still spinner).

## 1.5.2 - 2026-11-18

### Fixes
- Illustrated header: `auto` now follows the Home Assistant theme alone — a light theme keeps the day picture after sunset, a dark theme still shows the night one.

## 1.5.1 - 2026-11-18

### Fixes
- Cards: the header's refresh and open-ENT buttons are plain 24 px round buttons again — the icon sat off-centre from its glass circle and spilled past the card's edge, and the hover ring was offset (the inner button of `ha-icon-button` overflowed the shrunk host).

## 1.5.0 - 2026-11-17

### Features
- Cards: an illustrated, animated 90 px header on the card and the mini card — a school corner on the right (schoolbag and exercise books on a shelf, the sheet with a writing pen when there is homework or a word to sign, the envelope with the count of unread messages, a ticked sheet when everything is done) above a 10 px parquet strip, with day and night variants.
- The header icon (`mdi:school`, with the ONE panda as brand badge) takes the status colour: blue when there are things to deal with, grey when everything is done, amber when partly updated, red when unavailable.
- Status pill (Up to date, Partly updated, Unavailable) right after the title on both cards, the mini card included, in the header icon's colour on the illustrated header; it stays beside the title only when the whole title and its whole label fit there, otherwise it takes a line of its own under the names (then kept to one line), and only its dot stays when even that does not fit in the banner or the card is 200 px wide or less (measured on the rendered card, so that it fits in every language). The header buttons are 24 px round glass buttons on the top line, the mini card's detail button in the corner and the others at its left.
- New options `illustration` (`false` keeps the classic header) and `illustration_theme` (`auto`: night after sunset or with the dark theme; `day` or `night` to force), in the visual editor of both cards. Animations stop with `prefers-reduced-motion`.
- Night picture with the dark theme even while the sun is up (it used to wait for sunset when `sun.sun` exists).

### Documentation
- README: screenshots of the mini card expanded to the full card, light and dark.

## 1.4.1 (2026-11-15)

### Maintenance
- Added a README screenshot of the sidebar entry with its badge (light and dark), and noted that each panel tab shows its own count.

## 1.4.0 (2026-11-15)

### Added
- A badge on the ENT ONE sidebar item showing how many things there are to deal with — words to sign, homework to do and unread messages, summed over every child account — in the accent colour, like the notifications count. It disappears when there is nothing, and is read from the account sensors for every administrator, even with the panel closed.

## 1.3.1 (2026-11-15)

- Panel: choose the tabs shown (option *Tabs shown in the panel*, in Settings or the integration options). A hidden tab also leaves the home page (its count and its box); Home and Settings always stay.
- Cards: `show_homework`, `show_words` and `show_messages` hide the matching count too (it stayed at the top of the card and the mini card); the counts left share the width.
- New blog posts fire `ent_one_new_blog_post` (`id`, `blog_id`, `blog`, `title`, `author`) and are sent to the notify actions chosen in the options, like messages, words and homework. The posts there at startup or after a reload never fire.

## 1.3.0 (2026-11-15)

- Blog: the latest 20 posts of the class and school blogs, in a **Blog** sensor (title, blog, author, date, text, pictures, comment count).
- Panel: a **Blog** tab organized like ONE's, with a filter per blog (with its picture), a feed of post cards (start of the text, pictures, comments, Read more) and the post read in full with a Back button. The chosen blog is remembered in this browser.
- Card: an optional blog section (`show_blog`), each post unfolding to its start and pictures, with a Read link to the panel.
- An application the ENT does not have (HTTP 403 or 404, a school without a blog) stays empty instead of marking the update as partial.

## 1.2.4 (2026-11-15)

- French labels: the Liaison book tab is called « Carnet de liaison » (was « Carnet ») and the Messages tab and section « Messagerie » (was « Messages »).

## 1.2.3 (2026-11-15)

- Attachments were cut short: only the first part of a file sent by the ENT was read, so a PDF showed as a white page and an image as an empty frame. The whole file is read now.
- Faster updates: the ENT's applications, and each child, homework notebook and calendar, are read side by side (four requests at a time at most) instead of one after the other.
- Opening a message no longer reads the whole ENT again: the message is marked read in the list at once, and a message opened again is not fetched a second time.
- Files are kept 15 minutes (40 MB at most): showing an attachment again asks nothing of the ENT.
- The card and the panel find their sensors through the entity registry instead of scanning every state at each Home Assistant update.

## 1.2.2 (2026-11-14)

- Images and PDFs of the reading pane are fetched by the page and drawn from the file itself: a reverse proxy or Home Assistant that forbids framing (`X-Frame-Options`) left the PDF viewer white and could leave images empty.
- An attachment that cannot be fetched or drawn says why in its place (HTTP status, or the type received) instead of an empty frame.

## 1.2.1 (2026-11-14)

- Attachments with an accented name (a PDF shown as a white page, for instance) failed with a server error: the ENT writes the name as raw bytes, now decoded again, and the name known from the message or the word comes first.
- Images are drawn on white: a transparent PNG in black (a poster, a scan) no longer shows as an empty frame on a dark theme.
- The text of a word, a homework, a news item or a message no longer repeats the list of its attachments ("Pièces jointes" and the file names written by the ENT's editor): the attachments are shown under it.

## 1.2.0 (2026-11-14)

- Panel: the Messages and Liaison book tabs work like a mail client, the list on the left and the item chosen in a reading pane on the right (on a phone, the item replaces the list, Back returns to it); the item is kept in the address.
- Attachments are shown instead of linked: images at full width, PDFs in a viewer with an Open button, other files as a download button; the card shows image thumbnails.
- Attachments that did not open: PDFs were served with a sandbox policy browsers refuse to draw, and files the ENT serves as `application/octet-stream` were downloaded without a type or a name. Images and PDFs are now recognized by their content and keep the attachment's name.
- The panel's Messages tab no longer stays empty (its message cache hid the tab's drawing method).
- Card: a message opens in the panel's reading pane, an unfolded word shows its start with a Read link; without the panel, a message unfolds to its start only.

## 1.1.0 (2026-11-14)

- Attachments of the liaison book, homework and news, and links to the ENT's documents in their text, appear as buttons; they open through Home Assistant (signed link, PDF and images shown in the browser, other files downloaded).
- Unfolding a message loads its full text and attachments.
- Saving the settings no longer sends the panel back to the Home Assistant overview: the panel stays registered while the entry reloads.
- The panel is drawn again once the translations are loaded, so it no longer stays in English.
- The sidebar entry of the panel shows the panda (icon set `ent_one`, `ent_one:panda`) instead of a mortarboard.

## 1.0.0 (2026-11-14)

First release.

- Integration for ENT ONE, the Edifice-based digital workspace of primary schools: username and password login, silent re-login when the session expires, never retried after refused credentials.
- Username and password stored in the entry, or read from `secrets.yaml` entries at every update (a new password only needs an edit there); Reconfigure switches each one between both.
- Sensors: unread messages, words of the liaison book to sign, homework to do, news, last update (school, classes, children, school calendar).
- `School` calendar with the ENT's events and the homework due dates.
- One to-do list per homework notebook: ticking an item marks the homework done in the ENT.
- Actions `ent_one.sign_word` (administrators only) and `ent_one.refresh`; events `ent_one_new_message`, `ent_one_new_word` and `ent_one_new_homework`; optional notifications.
- Cards `ent-one-card` (dashboard: counts, liaison book, homework, messages, calendar, news) and `ent-one-mini-card`.
- Rows unfold to their text, counts open the panel tab, 40 px check boxes, times in the profile's 12 / 24 h format, empty sections hidden (`show_empty`).
- Sidebar panel with Home, Homework, Liaison book, Messages, News and Settings tabs (Home Assistant form, remembered homework filters, arrow keys).
- 22 languages.
