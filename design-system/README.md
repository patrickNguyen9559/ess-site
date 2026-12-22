# ESS Sky · Option C

English concept site with a Vietnamese design system. Use the Design system control or open `?concept=c&palette=sky&view=system`. Direct links support `#colors`, `#type`, `#components`, `#fields`, `#avatars`, `#glass`, `#icons`, `#motion` and `#product`.

## Design handoff

- Use `option-c.json` or the identical `optionC` object in `ess-tokens.json`. The historical `palette.sky` entry belongs to A and B. The public design defaults to C and uses no dark-blue brand surfaces.
- `css/ess-sky.css` exposes portable variables and the classes `.ess-title`, `.ess-h2`, `.ess-body`, `.ess-cta`, `.ess-line`, `.ess-tab`, `.ess-input`, `.ess-glass`, and `.ess-card`. Include the Poppins and Inter font faces from `css/tokens.css`. Keep matching WOFF assets and font licenses. `ESS-Palettes.png` is a quick reference.
- `js/fields.js` contains the field gallery. Use `.ess-fields` on the parent form, `.ess-input` for inputs/selects/textareas, and `.ess-choice` on checkbox, switch and radio labels. Text entry uses Sky focus, while invalid controls and primary actions use Neon Orange. The focus halo is separate from the 4 px glass blur.
- Include `css/ess-sky.css` and `js/pickers.js`. After inserting fields, call `ESSPickers.mount(container)` once per form or dialog. Click anywhere in a date, time or list field to open its ESS panel. Search fields with a datalist get ESS suggestions. The calendar starts on Monday, shows DD/MM/YYYY and keeps ISO form values. The clock shows 12-hour time and stores HH:mm. Done confirms and Escape cancels. The booking flow restricts dates and appointment slots. Form reset restores original values.
- Use `roleAvatar(key)` from `js/tour.js` with the SVG clip definitions in `index.html`, the six NL images and the Sky CSS. Set `--avatar-size` on the parent. A standalone portrait extends above the glass disk by about 20%. Wrap multiple portraits in `.ess-avatar-stack` for round crops.
- `NL-Icons.zip` includes 36 original SVGs in each of two styles, an overview and sprite files. The geometry source lives in `js/nl-icons.js`. The interactive gallery supports Vietnamese and English search, single SVG download and copy.
- Use one translucent fill per button with 4 px backdrop blur. Primary buttons use bold 19 px white text on Neon Orange. Over white the contrast is 3.08:1. Use Graphite on frosted Sky for smaller labels. The glass.button tokens specify the source tint at 82% opacity. Cards use 54% white with a white rim and 4 px backdrop blur. Use the light right-to-left Sky gradient on the surrounding section. Controls use flat tints. The Glass panel slider adjusts both controls and cards, with an optional MS7 image for checking contrast. Browsers without backdrop filtering get solid fills. Pictures use plain frames. The hero progress ring surrounds the playback control.
- `css/motion.css` and `js/motion.js` contain the Site interactions. Reserve the animated underline for navigation and text links. Buttons and frosted tabs use surface and elevation feedback. The 3 px Neon Orange progress indicator replaces the native scrollbar and tracks the page and each dialog independently. Page changes move 16 px over 320 ms and reverse on back. Expand in 260 ms and collapse in 200 ms. Reduced motion removes transitions and autoplay.


Open index.html or run `python3 -m http.server 8080`. There is no build step. Use a local server for URL updates, clipboard support on localhost, and full navigation.

## Preview

- Default C (Product) with ESS Sky. A uses a city illustration. B emphasizes the field technician.
- Choose a palette in the floating selector. The Design system button opens the Vietnamese design notes, color roles, examples, and CSS / JSON downloads.
- On a server, use `?concept=c&palette=sky`, with variants `a`, `b`, `c` and `sky`, `ocean`, `graphite`, `night`. Add `&view=system#colors` to see the swatches or `#ms7` to start the mobile tour. `#why` opens the offline section.
- In the interactive tour, tap a role or a function. Under Schedule Board, try dispatch and select an open time, then view the assignment in MS7. The replay, pause, and expand controls operate on the selected product.

## Integration

The English landing page is a separate HTML/CSS/JS prototype based on the public ess-site layout. The displayed work orders, amounts and status changes use sample data. There is no login, ERP connection, email submission or CRM booking. Review product names, marketing copy and destinations with ESS before publishing. Keep existing links to older products until a migration plan is approved.

1. Reuse the token file and local fonts. Color choices and layout choices are independent attributes of the html element. Use CSS variables --primary, --on-primary, --secondary, --secondary-light, --primary-hover, --primary-pressed, --surface and --ink. The secondary color is intended for text and outline on the hero. The chips and semantic colors are recorded in ess-tokens.json.
2. Retain script order from index.html. In ess-site, integrate the content in the existing page shell, move navigation changes to tools/nav-config.mjs and run node tools/sync-layout.mjs. If using page swaps, wrap the prototype initialization in a mount function, dispose listeners and observers on unmount and remount on ess:contentswap. Preserve existing sales endpoints when wiring forms. Remove the concept selector and design system from the production bundle after selection.
3. Verify mobile widths, keyboard assignment, reduced motion, correct links, sales and form privacy before replacing live content. The role tour is illustrative. Work in MS7 stays with the field technician. Dispatch, Sales, Purchasing, Warehouse and Accounting select the corresponding Next Level screens.

## Sources and assets

Logo from patrickNguyen9559/ess-site, assets/ess-logo-2026.svg. Six character portraits follow the Next Level avatar handoff. A custom flat Field Service illustration uses that character as a reference. The city illustration is also generated for this prototype. Font licenses live in assets. The Help Center at https://newmom-wbranch.nextlevelerp.ai/help and its mobile guide informed the simulated interactions. The demonstration is independent of the live product.


## Product images

The C / Sky hero uses original example captures from [Next Level Help Center](https://newmom-wbranch.nextlevelerp.ai/help), [MS7 Help Center](https://newmom-wbranch.nextlevelerp.ai/help/mobile), and the [MS7 ticket guide](https://newmom-wbranch.nextlevelerp.ai/help/guides/ms7-ticket-complete). The images illustrate separate examples. CSS crops the original image to the app viewport. Assignment and notification layers demonstrate the interaction. The interactive tour below uses separate simulated data.
