# AGENTS.md: roller rink website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The original is the pure HTML and CSS version of this template; its behaviour is what this project reproduces.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-fixed`, `data-8b-off` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the code uses:
  - `components/sections/Nav.tsx` (menu state, scroll hiding): `#nav` `#menu` `.nav__toggle` `.menu__close`
  - `components/ui/BoothForm.tsx`: `.bo-form` `.bo-msg` `.bo-ok` `.bo-empty`
  - scene `sessions`: `.ss-list` `.ss-row` `.ss-day` `.ss-time` `.m-badge` `.ss-head` `.ss-foot`
  - scene `seasons`: `.se-track` `.se-viewport`
- `style={{ '--len': '7' }}` = characters in that display line, spaces included: `Spinway` is 7.
- The footer wordmark takes its size from `--len: 7`, the number of characters of "Spinway"; update it with the new name. The nav and menu wordmarks and the map label are plain text.
- The lessons grid has four columns and each step carries `--ls-n` (1 to 4) for its stepped height: keep four steps or change the grid and the numbers together. The five session rows are measured by the sessions scene, so keep each row's day, time and price elements.
- The wheel circles, the stripes, the map and the record rings are CSS and SVG, not images: recolour them through the colour variables in `styles/tokens.css`.
- The seasons track is measured from its width, so any number of years works, but each item keeps the year, title, text and photo order.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #0b5f7f (teal ground of the lessons and booth sections, the Saturday session row and the teal wheel in the rental rows), `--color-2` #3b2e47 (aubergine ground of the first screen, phone menu, rental and contact sections), `--color-3` #f3e6cf (cream text, photo frames, rules, outlines and the cream bars between stripes), `--color-4` #f5a524 (yellow ground of the floor and questions sections, primary buttons, the first session row and the footer wordmark), `--color-5` #ee5a2a (orange ground of the seasons section, button hover, the second session row and the map route), `--color-6` #b8301a (red in the stripes, the red wheel, the third lesson step and the largest party panel), `--color-7` #271e30 (ink page ground for sessions, parties and footer, and dark text on the yellow and orange sections); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, phone, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a party button in the nav, the first link of the phone menu and the first screen's secondary button: now `#parties`; owner's target: the party booking page, or keep `#parties` and connect the Ask for a date button.
- Ask for a date button in the parties section: now a mailto link to the parties email address; owner's target: the party enquiry form or booking page, or the real parties email.
- This week's sessions button on the first screen: now `#sessions`; owner's target: keep it, or link to an online ticket page for the week.
- Plan your visit button in the sessions section: now `#contact`; owner's target: the directions or ticket page, or keep `#contact`.
- Join the next course button in the lessons section: now `#contact`; owner's target: the lesson sign-up page or form.
- Phone and email links in the Call or write block: now a tel link and a mailto link with placeholder details; owner's target: the real phone number and email address.
- The record request form (`components/ui/BoothForm.tsx`, field `request`) sends nothing: `onSubmit` shows a thank-you line on the page. Post `new FormData(form)` to the owner's endpoint (Formspree, Netlify Forms or similar) in that handler, or delete the form.
- The name Spinway Roller Rink (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (16, Unsplash: opening 2, floor 1, lessons 1, skates 2, seasons 8, parties 1, booth 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- History: opened in the spring of 1976 on the first warm Friday in May, sixteen hundred maple boards, a mirror ball from 1979, "season fifty" and an opening night on 1 May 2026 (title, description, opening, floor, seasons).
- Sessions: five a week with days, times and prices: Tuesday 8 to 11 pm $14, Wednesday 5 to 7 pm $12, Friday 8 pm to midnight $16, Saturday 1 to 4 pm $12, Sunday 11 am to 2 pm $10 (sessions, contact).
- Ticket terms: rental included, tickets at the door by cash or card, last entry an hour before close, under-sevens free with an adult on Sunday, adults-only Tuesdays at eighteen and over (sessions, faq).
- Lessons: eight Wednesdays, groups of eight, ages six and up, $96 with rental, the next course starting Wednesday 3 June (lessons, faq).
- Rental and shop: two hundred and forty pairs, sizes from kids' 10 to adult 14, wheel colours by size, and the pro shop prices ($64, $18, $38, $6, a free wheel check) (skates).
- Floor and closure: northern hard maple, sprung timber frame, sealed with seven coats, closed from 4 to 18 August (floor, contact).
- Party packages: names, guest counts, durations, inclusions and prices ($180, $320, from $1,400), a $50 deposit and weekend dates about six weeks ahead (parties).
- Staff and booth: the DJ's name and the year she started (1988), four crates of records, the Friday vinyl-only rule and requests read out at ten (booth).
- Timeline: eight dated stories, including four hundred skaters in 1976, the 2008 roof, six hundred regulars buying the building in 2014 and the 2020 closure (seasons).
- Contact: the address 100 Example Avenue, Bellmont, OR 97000, the phone (555) 000-0000, hello@ and parties@ emails (all placeholders), the bus route 14 at Larkspur and Third and free parking after six (contact, footer).
- Hours: the box office opens thirty minutes before each session and is closed Mondays (contact).
- Safety rules: helmets required for under-twelves and lent free, no metal toe stops, no street shoes on the floor (faq, floor).
- Social profiles: the Instagram and Facebook links point to the networks' home pages (footer).

## Known limits
- Without JavaScript the phone menu button cannot open the overlay, and the record form shows no confirmation. The five main sections stay reachable through the footer links and fifty seasons through the first screen's link; the record booth has no other link on phones.
- On phones the sessions scene runs unpinned and the per-row descriptions are hidden under 900 px; only day, time, price and the title show.
- The seasons and booth stages are held with CSS sticky for several screens of scroll (the sessions for one extra screen on desktop), which feels long on short phone screens.
- Without scroll-driven animation support (Firefox today), and with reduced motion on, the page shows its finished layout with ordinary scrolling: the sessions as plain rows, the years as a wrapping grid, the record sleeves as a 2 by 2 grid (one column on phones), the map straight with its route drawn; the opening load-in, the diagonal entrances and the stripe draws do not play. The top bar still hides on scroll down.
- The motion is timed for fixed counts (`data-8b-fixed`): five session rows (their scroll ranges come from their order), four lesson steps and four record sleeves. The sleeves flip and the lesson steps slide in on phones by their colour classes `m-surface`, `m-surface-2`, `m-surface-3` and `m-surface-5`, so an added sleeve or step stays still unless the scene CSS gets a rule for it.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Spinway Roller Rink left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `secondary` #0b5f7f, `aubergine` #3b2e47, `neutral` or `on-surface` #f3e6cf, `primary` #f5a524, `tertiary` #ee5a2a, `stripe-red` #b8301a, `surface` or `on-primary` #271e30. Fonts: `font-gabarito`, `font-rethink-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Lessons.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__bars`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`, `.m-surface-5`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
