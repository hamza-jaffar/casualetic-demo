# GitHub Copilot Instructions

## Mandatory first step
Before making changes, read:
- `MASTER-PROMPT.md`
- Every relevant document in `docs/`, especially the project overview, business requirements, website structure, design system, and UI/UX guidelines.

Do not begin implementation until you understand the project purpose, page structure, visual direction, and constraints. If the repository already contains code, inspect its framework, routing, styling, components, and conventions before proposing changes. Preserve working patterns unless there is a clear reason to change them.

## Project objective
Build a polished, responsive **B2B custom apparel manufacturer demo website**. It is a lead-generation and credibility website, not a consumer shopping store. Its main audience is wholesale buyers, sports clubs, teams, distributors, retailers, and apparel brands.

## Required design direction
- Palette: black, white, and orange.
- Visual tone: premium, athletic, confident, modern, manufacturing-focused.
- Use orange as a deliberate accent for primary actions, highlights, and small visual details.
- Keep body copy readable and layouts spacious.
- Use strong sports/editorial photography and product imagery where available.
- Avoid generic SaaS layouts, generic fashion-store layouts, excessive gradients, and excessive rounded cards.
- Do not invent a company name, logo, factory location, certifications, client names, production capacity, MOQ, turnaround time, or other factual business claims. Use clearly marked placeholders where information is not supplied.

## Product priorities
Sports uniforms and sportswear are the primary business (approximately 70–80% of the product emphasis):
1. Soccer / football uniforms
2. Basketball uniforms
3. Baseball uniforms
4. American football jerseys
5. Other custom sportswear

Tracksuits are a secondary category (approximately 20–30% of the product emphasis). Reflect this hierarchy in navigation, homepage sections, imagery, and content.

## Required pages and experiences
- Home
- Products / product categories
- Custom manufacturing / customization process
- Custom Reviews / client feedback, supporting chat-style feedback, images, and videos as presentation formats
- Contact
- Privacy Policy

The Contact and Privacy Policy pages are mandatory. Do not omit them from navigation or footer. The reviews area must visibly support text/chat-style feedback, image reviews, and video reviews. For a demo, use clearly identified sample content; do not represent fictional reviews as verified customer testimonials.

## B2B conversion
Prioritize clear inquiry actions such as "Request a Quote", "Discuss Your Project", and "Contact Us". Avoid cart, checkout, consumer pricing, and retail purchase flows unless explicitly requested later. Contact forms should request only useful initial information and should show a demo success state without pretending to send data to a real service.

## Implementation rules
1. Inspect the existing repository before editing.
2. Identify the framework and use its existing conventions.
3. Build reusable components for header, footer, buttons, product cards, review cards, and inquiry forms.
4. Make navigation, menus, tabs, accordions, and forms work where shown. Do not create inert controls.
5. Use semantic HTML, accessible labels, keyboard focus states, and sufficient contrast.
6. Ensure responsive behavior for mobile, tablet, and desktop.
7. Use realistic, concise B2B copy. Avoid lorem ipsum.
8. Do not fabricate business facts. Use placeholders such as `[Company Name]`, `[Email Address]`, and `[Business Address]`.
9. Keep components maintainable; avoid one enormous page component.
10. Do not add dependencies without checking whether the project already has an equivalent.
11. Do not change package versions, configuration, or unrelated files without need.
12. Run the available lint/build checks after implementation and report any issues honestly.

## Suggested implementation sequence
1. Inspect the repository and summarize the existing stack.
2. Confirm the page map and component plan.
3. Establish design tokens and global styles.
4. Build shared header, navigation, footer, and CTA components.
5. Build the homepage.
6. Build product/category and customization pages.
7. Build the reviews experience.
8. Build Contact and Privacy Policy pages.
9. Add responsive states, accessibility refinements, and interaction states.
10. Run checks and provide a concise completion report.

## Completion criteria
The result should feel like a credible international B2B sportswear manufacturing brand, clearly explain what it manufactures, make the product hierarchy obvious, present review formats, and make contacting the manufacturer easy. All required pages must be reachable. The site must work at common mobile, tablet, and desktop widths.
