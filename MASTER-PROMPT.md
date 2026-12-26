# Master Prompt — B2B Custom Apparel Manufacturer Demo Website

You are a senior UI/UX designer and frontend engineer working inside this existing VS Code repository with GitHub Copilot.

## Your task
Create a polished, responsive **B2B custom apparel manufacturer demo website**. This is a marketing and lead-generation website for wholesale buyers, sports teams, clubs, distributors, retailers, and apparel brands. It is not a consumer e-commerce store.

## Mandatory preparation
Before coding:
1. Read `.github/copilot-instructions.md`.
2. Read all relevant files in `docs/`.
3. Inspect the current repository, framework, package scripts, routing, installed libraries, existing components, and available assets.
4. Summarize the existing stack and propose a page/component implementation plan.
5. Do not replace the existing stack or install new dependencies without a clear need.

If the repository does not contain enough information to identify a company name, logo, contact information, real capabilities, or actual customer proof, use clearly marked placeholders. Do not invent business facts.

## Business and product priorities
The website represents a B2B custom apparel manufacturer.

Product emphasis:
- Approximately 70–80% of the site's product emphasis should be on sportswear and sports uniforms.
- Approximately 20–30% should be on tracksuits.

Primary categories:
- Soccer / football uniforms
- Basketball uniforms
- Baseball uniforms
- American football jerseys
- Other custom sportswear

Secondary category:
- Tracksuits

Make the sports uniform categories dominant in the navigation, homepage, imagery, and content. Tracksuits should be visible but secondary.

## Required pages
1. Home
2. Products / Sportswear
3. Customization
4. Custom Reviews
5. Contact
6. Privacy Policy

Contact and Privacy Policy are mandatory standalone pages and must be linked from the footer. Contact should also be easy to reach from the main navigation.

## Custom Reviews feature
Create a dedicated reviews experience that supports:
- Chat-style feedback
- Image reviews
- Video reviews

Provide working filters/tabs such as All, Chat, Images, and Videos. Use demo placeholders only when real review content has not been supplied. Clearly label sample reviews as demo content. Do not invent verified customers or endorsements.

## Visual direction
Use a premium athletic/manufacturing aesthetic.

Color palette:
- Black: `#111111`
- Deep black: `#080808`
- White: `#FFFFFF`
- Off-white: `#F5F5F2`
- Orange: `#F36B21`
- Dark orange: `#D95716`
- Gray: `#777777`
- Light gray: `#E7E7E7`

Use black and white as the foundation, with orange for primary actions, highlights, and selected states. Use strong typography, confident spacing, high-quality sportswear imagery, and a clear editorial layout.

Do not make the site look like a generic SaaS landing page or a retail fashion store. Avoid excessive gradients, glassmorphism, rounded cards, decorative animations, and unnecessary visual clutter.

## Homepage content direction
Build the homepage in this approximate order:
1. Header with brand placeholder, navigation, and Request a Quote CTA
2. Hero with a strong B2B custom sportswear manufacturing message
3. Sports uniform category showcase
4. Customization / manufacturing introduction
5. Reasons to discuss a project with the manufacturer (no unsupported claims)
6. Customization process
7. Custom Reviews preview with chat, image, and video formats
8. Tracksuits secondary feature
9. Strong inquiry CTA
10. Footer with navigation, contact placeholders, and Privacy Policy link

Use concise, realistic B2B copy. Do not use lorem ipsum.

## Contact page
Include:
- Clear page heading and project inquiry introduction
- Placeholder email, phone/WhatsApp, and address
- Inquiry form with name, business email, company, product category, optional estimated quantity, optional destination country, and project details
- Client-side validation and accessible error states
- Demo confirmation after successful validation

Do not claim that the form sends or stores information unless a real backend integration exists.

## Privacy Policy page
Create a readable, structured demo policy with placeholders for:
- Effective date
- Business/legal identity
- Contact details
- Actual data practices
- Cookies/analytics, if used
- Retention and sharing practices
Clearly indicate that the policy needs review and confirmation by the business before publication. Do not claim legal compliance without evidence.

## UX and technical expectations
- Responsive on mobile, tablet, and desktop.
- Accessible semantic HTML and heading hierarchy.
- Keyboard-accessible navigation, tabs, and forms.
- Visible focus states and sufficient contrast.
- All links and buttons must work.
- Use reusable components and maintainable page structure.
- Follow the repository's existing framework and conventions.
- Use available project assets before adding new ones.
- Use licensed or approved images. If using temporary demo imagery, make it easy to replace.
- Do not create fake certifications, customer logos, metrics, factory statistics, or delivery promises.
- Do not implement cart, checkout, retail pricing, or payment flows.

## Working method
Work in small, reviewable stages:
1. Inspect and report the stack and plan.
2. Establish design tokens and shared layout.
3. Build shared header, footer, navigation, and CTA components.
4. Build the homepage.
5. Build product and customization experiences.
6. Build Custom Reviews.
7. Build Contact and Privacy Policy.
8. Refine responsive behavior, accessibility, and interactions.
9. Run available checks and report results.

Do not silently skip a required page. Do not claim completion for an interaction that is only decorative.

## First response
Start by inspecting the repository and reading the documentation. Then provide:
- Detected framework and relevant dependencies
- Existing project structure summary
- Proposed routes/pages
- Proposed reusable components
- Any missing business assets or facts that must remain placeholders

Do not start generating the full UI until this inspection and plan are complete.