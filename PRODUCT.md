# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Salon owners evaluating the demo are the immediate audience. They need to see how their own work, team, prices, and booking channel would fit into the site before commissioning it.
- Salon visitors are the audience for the customer experience. They want to find a style they can ask for, see who can create it, understand the price, and make an appointment.

## Product Purpose

Nagi Hair Atelier is a demo for winning the first salon client. The demo succeeds when an owner can try the customer journey and picture it with their own salon’s details. For a live salon, the goal is to turn hairstyle inspiration into an appointment inquiry or reservation.

## Positioning

A visitor can explore a face-shape guide, find related looks, see the stylist and service behind a look, and carry that selection into the booking preview. Visitors who already know what they want can start with the lookbook, a stylist, a service, or booking directly.

## Operating Context

The customer experience is designed for desktop and mobile web. The demo uses English copy, HKD sample prices, and Hong Kong time for sample appointments. Cloudflare Workers serves the public static demo.

## Capabilities and Constraints

- The demo includes six face-shape guides, an optional questionnaire, a filterable lookbook, stylist profiles, a service menu, access information, and a multi-step booking preview.
- The questionnaire uses descriptions the visitor chooses. It requires no face photo.
- Booking previews keep draft progress in the current browser tab across refreshes. Studio edits reset on refresh. The studio shows administrator and stylist workflows with sample records.
- **Open decision:** Choose the first client’s booking integration with the salon. Options discussed include a link to its existing booking channel and a live booking system on the site.
- **Open decision:** Confirm the client’s identity, services, prices, hours, contact details, and language requirements before preparing a live salon site.

## Brand Commitments

Nagi Hair Atelier is the name of the demo. Its public copy describes a Japanese-inspired hair atelier and frames recommendations around personal preference and daily styling habits.

The brief calls for Japanese minimalism with a premium editorial sensibility. Lead with photography in asymmetric layouts, large expressive typography, generous whitespace, and natural neutral colours. Give the site a cinematic entrance, smooth scrolling, and smooth page transitions. Keep rounded cards, shadows, decorative icons, and badges restrained. Exclude purple and blue gradients and generic SaaS layouts. Give the pages the character and specificity of a professionally designed salon site.

## Evidence on Hand

- The working customer journey and studio preview live under `app/`. `app/salon.ts` contains the example services, stylists, guides, and looks.
- `public/images/` contains generated images for the demo. Use salon-approved imagery and verified business information when presenting work or people as real. Client results, testimonials, address, and contact details are awaiting source material.

## Product Principles

1. Make the path from discovering a look to contacting or booking the salon easy to follow.
2. Carry the visitor’s chosen look, stylist, and service forward wherever the booking flow supports it.
3. Present face-shape suggestions as options to explore alongside personal taste and styling preferences.
4. Label example content and simulated workflows clearly so salon owners know what they are evaluating.

## Accessibility & Inclusion

Support keyboard navigation, readable contrast, reduced motion, and a way to skip the opening animation.
