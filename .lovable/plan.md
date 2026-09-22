# Website completion plan

## What will be added
- Add a “Rahbariyat va O‘qituvchilar” section with clearly labeled sample profiles, photo placeholders, roles, and certifications.
- Add a “Yutuqlarimiz” carousel with sample Olympiad and certificate achievements, previous/next controls, dots, swipe support, and accessible labels.
- Upgrade each news item so “Batafsil” opens a responsive dialog containing its image, date, category, and extended article text.
- Add a FAQ accordion immediately before the contact section, covering admissions, entrance tests, study areas, school life, and contact questions.
- Add the new sections to the page navigation where space permits, while preserving the existing mobile menu.

## Content handling
- Because names, achievements, and profile photos were not supplied, all temporary entries will be visibly marked as samples rather than presented as facts.
- Existing uploaded school imagery will be reused for sample news/achievement visuals; staff cards will use neutral illustrated photo placeholders.
- The current generic social URLs will not be presented as verified school profiles. Their destinations will remain unchanged until the official links are supplied.

## Technical details
- Use the project’s existing navy, white, and emerald design tokens, Lucide icons, and responsive spacing patterns.
- Use the installed accessible accordion, dialog, and carousel libraries rather than custom interaction logic where appropriate.
- Keep everything frontend-only and integrate the sections into the current single-page layout.
- Verify desktop and mobile rendering, modal interaction, accordion behavior, carousel controls, and browser console output.
