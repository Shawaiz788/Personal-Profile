# Portfolio Redesign Execution Instructions

I have provided the complete redesign brief in:

`/prompt.txt`

Treat `/prompt.txt` as the **source of truth for the design direction, narrative, content, interactions, and overall experience**.

Your job is to completely redesign and elevate the existing portfolio according to that brief.

This is a large, design-heavy project. **Do not rush. Take as much time as necessary at every stage. Quality is more important than speed.**

---

# CRITICAL RULES

## 1. Inspect before changing

Do NOT immediately start writing code.

First inspect the entire existing project:

* project structure
* framework
* package.json
* existing routes
* components
* pages
* styling system
* assets
* videos
* images
* fonts
* project data
* animations
* existing interactive features
* playable projects
* search/filtering
* resume handling
* email copy functionality
* responsive behavior

Understand what already exists before deciding what to replace.

Do not destroy working functionality just because rebuilding it is easier.

---

## 2. Work sequentially

Complete the project in the following stages:

1. Audit existing code and assets
2. Build the new design system
3. Implement the storytelling skeleton
4. Implement scroll choreography
5. Build the major story chapters
6. Transform projects into interactive case studies
7. Add the personal/emotional sections
8. Polish animations and transitions
9. Optimize mobile/performance/accessibility
10. Do a final visual QA pass

**Do not skip stages.**

**Do not silently combine all stages into one rushed implementation.**

You may revisit previous stages whenever later work reveals that something needs improvement.

---

# 3. Create a progress tracker

Create a file in the root directory:

`REDESIGN_PROGRESS.md`

Use it to track the project.

For example:

```md
# Portfolio Redesign Progress

## 1. Audit Existing Code and Assets
- [ ] Inspect project architecture
- [ ] Inspect existing components
- [ ] Inspect routes/pages
- [ ] Inspect assets
- [ ] Inspect current animations
- [ ] Inspect existing functionality
- [ ] Identify reusable components
- [ ] Identify components requiring redesign
- [ ] Identify obsolete code
- [ ] Complete audit

## 2. Design System
- [ ] Typography
- [ ] Colors
- [ ] Spacing
- [ ] Grid
- [ ] Buttons
- [ ] Navigation
- [ ] Chapter indicators
- [ ] Cards / panels where required
- [ ] Responsive rules
- [ ] Motion system
- [ ] Complete design system

## 3. Storytelling Skeleton
- [ ] Hero
- [ ] Chapter structure
- [ ] Section transitions
- [ ] Story progression
- [ ] Navigation/progress
- [ ] Complete skeleton

## 4. Scroll Choreography
- [ ] Sticky sections
- [ ] Pinned sections
- [ ] Scroll-driven typography
- [ ] Horizontal transitions
- [ ] Parallax
- [ ] Image reveals
- [ ] Section transitions
- [ ] Complete choreography

## 5. Major Story Chapters
- [ ] The Builder
- [ ] Before the Code
- [ ] Finding Software
- [ ] The Dream
- [ ] Dream Collapse
- [ ] 15 Days
- [ ] FAST
- [ ] Building Again
- [ ] Complete major chapters

## 6. Interactive Case Studies
- [ ] KaamKarwao
- [ ] Android Music App
- [ ] Camera App
- [ ] FireTV/VegaOS
- [ ] AI projects
- [ ] Full-stack projects
- [ ] Systems projects
- [ ] Playable projects
- [ ] Search/filter
- [ ] Demo modal
- [ ] Complete case studies

## 7. Personal / Emotional Sections
- [ ] Kumrat
- [ ] Uncertainty
- [ ] Why I Build
- [ ] Family
- [ ] Future
- [ ] Complete personal sections

## 8. Polish
- [ ] Animation timing
- [ ] Typography refinement
- [ ] Spacing refinement
- [ ] Transitions
- [ ] Micro-interactions
- [ ] Hover states
- [ ] Cursor interactions where appropriate
- [ ] Complete polish

## 9. Optimization
- [ ] Desktop
- [ ] Mobile
- [ ] Tablet
- [ ] Performance
- [ ] Image optimization
- [ ] Video optimization
- [ ] Accessibility
- [ ] Reduced motion
- [ ] SEO
- [ ] Complete optimization

## 10. Visual QA
- [ ] Full desktop walkthrough
- [ ] Full mobile walkthrough
- [ ] Check every animation
- [ ] Check every transition
- [ ] Check every project
- [ ] Check every link
- [ ] Check playable projects
- [ ] Check console
- [ ] Fix visual inconsistencies
- [ ] Final refinement
- [ ] Complete QA
```

Update this file **as you genuinely complete work**.

Do not mark something complete merely because an implementation exists.

A stage is complete only when it has been inspected and refined.

---

# 4. Take time at every stage

I explicitly authorize you to spend significant time on each stage.

Do not optimize for:

* number of files changed
* speed
* minimum token usage
* finishing the checklist quickly
* producing the first acceptable version

Optimize for:

* quality
* coherence
* visual polish
* maintainability
* performance
* storytelling
* user experience

If something looks mediocre, **keep iterating**.

If an animation technically works but feels wrong, refine it.

If a section looks generic, redesign it.

If a visual effect does not contribute to the story, remove it.

---

# 5. Use the browser during development

Whenever possible, actually run the application and inspect it in a browser.

Do not rely purely on source code reasoning.

After major stages:

1. Start the development server.
2. Open the website.
3. Navigate through it as a real visitor.
4. Scroll slowly through every section.
5. Inspect transitions.
6. Inspect typography.
7. Inspect spacing.
8. Inspect responsiveness.
9. Check the browser console.
10. Fix issues.
11. Repeat.

The final product should be judged by the **rendered experience**, not by how good the source code looks.

---

# 6. Think like an art director

The website must not become a collection of unrelated effects.

Maintain a coherent visual language throughout the entire experience.

Every animation should answer:

> Why is this moving?

Every visual should answer:

> Why is this here?

Every section should answer:

> What does this tell the visitor about Shawaiz?

Do not add an animation simply because the technology allows it.

---

# 7. Narrative pacing is critical

The website should have visual rhythm.

Some sections should be visually intense.

Others should be almost empty.

Use contrast between:

* motion and stillness
* large and small typography
* dense and empty layouts
* technical and emotional sections
* fast and slow transitions
* images and typography

Do not make every section equally animated.

The visitor should feel the story changing pace.

---

# 8. Preserve authenticity

Do not invent:

* achievements
* companies
* users
* statistics
* awards
* clients
* testimonials
* technologies
* professional experience
* personal events

Use the information in `/prompt.txt` and the existing website.

If something is missing, use a sensible placeholder rather than inventing facts.

---

# 9. Do not copy reference websites

The reference portfolio in the design brief is an inspiration for:

* storytelling
* editorial structure
* scroll interaction
* pacing
* typography
* narrative progression

Do NOT reproduce its:

* layout
* copy
* visual identity
* exact animation sequences
* distinctive compositions

The finished website must feel like **Shawaiz's own portfolio**.

---

# 10. Avoid generic AI portfolio aesthetics

Do not automatically use:

* excessive glassmorphism
* giant gradients
* neon colors
* glowing cards
* floating blobs
* excessive particle backgrounds
* random 3D objects
* generic developer illustrations
* excessive rounded cards
* huge technology-logo walls
* unnecessary animations
* excessive cursor effects

The goal is **high-end editorial engineering**, not “AI-generated developer portfolio.”

---

# 11. Keep the code maintainable

Respect the existing project's architecture unless there is a strong reason to change it.

Keep components reasonably sized.

Extract reusable components.

Avoid giant page files.

Avoid duplicated animation logic.

Centralize reusable:

* animation constants
* breakpoints
* typography
* colors
* spacing
* motion settings

Use clear names.

Add comments only where the reasoning isn't obvious.

---

# 12. Don't prematurely optimize the design away

Do not simplify the experience merely because something is more difficult to implement.

If a narrative interaction genuinely improves the experience, implement it properly.

However, don't add complexity without purpose.

The target is:

**high visual quality + excellent performance + maintainable code.**

Not:

**maximum technical complexity.**

---

# 13. Performance is part of the design

A beautiful website that stutters is not successful.

Pay particular attention to:

* GSAP performance
* scroll handlers
* canvas
* videos
* image sizes
* animation loops
* mobile GPUs
* layout thrashing
* unnecessary React renders

Prefer transform/opacity-based animation where appropriate.

Clean up listeners and animation contexts.

Pause expensive effects when they're outside the viewport.

Respect:

`prefers-reduced-motion`.

---

# 14. Mobile is not an afterthought

The mobile version must be deliberately designed.

Do not simply shrink the desktop layout.

For every major interaction, ask:

> How should this experience work on touch devices?

If a desktop interaction doesn't translate well, design a mobile-specific equivalent.

---

# 15. Use the existing assets intelligently

Before creating replacement visuals, inspect whether the project already contains:

* project screenshots
* videos
* logos
* photographs
* game assets
* icons
* resume
* source files

Reuse high-quality existing assets whenever appropriate.

Do not replace real project screenshots with generic mockups when the real screenshots tell the story better.

---

# 16. Do not stop after implementation

After completing all ten stages, perform a separate **final creative review**.

Pretend you are a recruiter seeing the portfolio for the first time.

Ask:

* Do I understand who Shawaiz is?
* Does the opening make me want to scroll?
* Does the story have emotional pacing?
* Are the projects memorable?
* Does the site demonstrate engineering ability?
* Does it feel personal?
* Are there sections that feel generic?
* Are there animations that feel unnecessary?
* Does anything feel like an AI-generated template?
* Is the final section memorable?

Then improve whatever needs improvement.

---

# 17. Definition of done

The project is NOT done when:

* the code compiles
* all routes exist
* animations technically work
* every checklist item has a checkmark

The project is done when:

**the entire website feels like one coherent experience.**

It should feel like:

> A conversation with Shawaiz, told through software, typography, motion, projects, memories, and the things he wants to build next.

---

# FINAL INSTRUCTION

Start with **Stage 1 only**.

Do not immediately redesign the website.

First:

1. Read `/prompt.txt` completely.
2. Inspect the entire existing codebase.
3. Inspect all assets.
4. Understand existing functionality.
5. Identify what can be preserved.
6. Identify what needs redesign.
7. Identify technical risks.
8. Identify animation opportunities.
9. Identify performance concerns.
10. Create/update `REDESIGN_PROGRESS.md`.
11. Mark Stage 1 complete only after the audit is genuinely complete.
12. Create a detailed implementation plan for Stage 2.

Then proceed sequentially through the remaining stages.

**Take as much time as necessary. Quality is the priority.**
