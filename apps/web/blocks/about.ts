import type { BlockSlug } from "./manifest";

/** What a block's own page says about it, under the live preview. */
export interface BlockAbout {
  /** What it is in search words, e.g. "Hero section with a video card and logo row". No name, no full stop, 25 to 48 characters. */
  kind: string;
  /** For search results: 110 to 155 characters, specific to the block. */
  search: string;
  /** Two or three sentences, 45 to 80 words: what it shows, which page or product it suits. */
  text: string;
  /** Three to five short facts read from its code: behaviour, states, motion, reduced motion, breakpoints, keyboard. */
  points: string[];
  /** One or two sentences: where its content lives (which props, array or constant) and what to change first. */
  edit: string;
}

export const BLOCK_ABOUT: Record<BlockSlug, BlockAbout> = {
  "hero-tapestry-01": {
    kind: "Hero section with a canvas needlepoint image",
    search:
      "React hero section that redraws a wide picture as tiny glyphs on canvas, with a serif headline, two buttons and a strip of tool names.",
    text: "A top nav, a wide picture redrawn on canvas as fine needlepoint glyphs, a serif headline beside a short pitch with two buttons, and a ruled strip of tool names. It suits a landing page for a software product that wants an artwork up front and a list of the tools it works with.",
    points: [
      "The picture resolves from coarse to sharp in six steps once 20 percent of it is in view.",
      "With reduced motion set, the finished picture is drawn straight away and the copy does not move.",
      "The canvas is redrawn on resize, using a device pixel ratio of up to 2.",
      "The strip shows four cells per row on phones and one row of eight on wide screens.",
    ],
    edit: "All copy is set through props, with defaults in DEFAULT_CONTENT and DEFAULT_IMAGE in content.ts. Change the image first, then use stitch to make the glyphs finer or coarser.",
  },
  "hero-tideline-01": {
    kind: "Newsletter hero section with email signup",
    search:
      "Newsletter hero in React with a full width watercolor picture, an italic serif headline and an email form with sending, success and error states.",
    text: "A full width picture with spaced capital navigation, an issue line, a two line serif headline with an italic second line, a short pitch and a frosted email field. It suits the front page of a newsletter, a writing project or any page where the one job is to collect an email address.",
    points: [
      "The form has sending, done and error states, and the field and button are disabled while sending.",
      "Success is announced through an aria-live region and failure through an alert.",
      "The picture settles in from a slight zoom and the copy rises out of a blur.",
      "Visitors who prefer reduced motion get fades without movement.",
    ],
    edit: "Text lives in DEFAULT_CONTENT in content.ts and can be passed as props. Pass onSubscribe first: without it the form shows the thank-you line but sends the address nowhere.",
  },
  "hero-synapse-01": {
    kind: "Hero section with a video card and logo row",
    search:
      "AI product hero in React with a two tone headline, a looping video card, and a scrolling logo row over a progressive blur on a hilltop photo.",
    text: "A two tone headline, a short pitch and one call to action sit on the sky of a hilltop photo, with a linked video card beside them. Along the bottom, a line of proof text and a looping row of logos sit under a progressive blur. It suits an AI or developer product landing page.",
    points: [
      "The blur along the bottom is eight stacked backdrop filters, each masked to its own band.",
      "The logo row loops without a seam by rendering the list twice, with the copy hidden from screen readers.",
      "Reduced motion pauses the video and stops the logo row, the icon spin and the entrance.",
      "Set animation to none to turn off the motion without changing the layout.",
    ],
    edit: "Headline, button, card, proof and logos are props, with sample values in the DEFAULTS object. Replace the sample proof line, the logos and the remote image and video URLs before you publish.",
  },
  "hero-tilted-wall-01": {
    kind: "Hero section with a tilted image marquee",
    search:
      "React hero section with a badge, headline and two buttons in front of a tilted wall of pictures whose columns scroll in opposite directions.",
    text: "A badge, a headline, a short description and two buttons stand in front of a tilted wall of pictures, with four columns that scroll endlessly in opposite directions. It suits a studio, portfolio or gallery style product where the work itself should fill the first screen.",
    points: [
      "Below the large breakpoint the wall sits under the copy, and above it the wall fills the right side.",
      "Pointing at a column pauses it, and the empty space beside the copy lets the pointer through.",
      "With reduced motion the columns stop and the copy only fades in.",
      "The wall is hidden from screen readers because it is decoration.",
    ],
    edit: "Pass images for the wall, around 12 to 20 of them, plus badge, heading, description and the two actions. An action without an href renders as a plain button for you to wire up.",
  },
  "hero-dashboard-01": {
    kind: "SaaS hero section with a dashboard preview",
    search:
      "SaaS landing page hero with a serif headline, one call to action and a product dashboard in a browser frame over a soft photo, built in React.",
    text: "A serif headline, a short pitch and one button sit above a sample analytics app drawn in a browser window, over a soft photo wash. The mock has a sidebar, four key numbers, a monthly revenue chart, recent activity and a floating payment notice. It suits a SaaS or analytics landing page.",
    points: [
      "The product preview is built from markup and components, not a screenshot.",
      "Content reveals once as it scrolls into view, and stays still with reduced motion or animation set to none.",
      "A compact variant tightens spacing and type sizes.",
      "A button with a link opens in a new tab and says so to screen readers.",
    ],
    edit: "Change title, titleLine2, description, washImage and primaryCTA through props. The numbers, navigation and activity in the preview are constants in hero-dashboard-demo.tsx.",
  },
  "hero-studio-01": {
    kind: "Agency hero section with a landscape photo",
    search:
      "Creative studio hero in React: a short tagline beside a serif headline and pitch, above a wide landscape photo that fades into the page.",
    text: "A short tagline sits in a left column beside a serif headline and a pitch, with a wide landscape photo below that fades into the page at its top edge. It suits an agency, a design studio or a consultancy that wants a calm opening with words first and one large picture.",
    points: [
      "Text and photo reveal from a soft blur once, when they scroll into view.",
      "Reduced motion, or animation set to none, renders everything in place.",
      "Room for two calls to action, the second shown as a text link by default.",
      "A compact variant gives a shorter section with smaller type.",
    ],
    edit: "Set tagline, title, description and landscapeImage through props. Both buttons are off by default, so set ctaEnabled to true on primaryCTA or secondaryCTA to show them.",
  },
  "hero-cover-01": {
    kind: "Full-screen photo hero with a booking button",
    search:
      "Cover photo hero in React for a hotel, retreat or venue site, with the title, a small year label, a description and one button along the bottom.",
    text: "One full width photo, darkened toward the bottom, carries the title, a small label such as a founding year, a short description and one light button along its lower edge. It suits a hotel, a cabin rental, a restaurant or any place where the photograph does most of the selling.",
    points: [
      "The photo eases down from a slight zoom while the copy rises in from a blur.",
      "Both animations are skipped for visitors who prefer reduced motion.",
      "The standard variant is at least 560px tall, or 600px from the small breakpoint; compact is shorter.",
      "The button renders as a link when given one and as a button when the link is empty.",
    ],
    edit: "Pass title, established, description, backgroundImage, backgroundAlt and primaryCTA. Change the photo first and check that the bottom of it stays dark enough to read on.",
  },
  "feature-spotlight-grid-01": {
    kind: "Feature grid with a hover spotlight card",
    search:
      "React feature section with six icon cards in a responsive grid and one soft highlight that glides to whichever card the pointer is on.",
    text: "A small label, a centered heading and intro, then six cards with line icons, each with a title and one line of text. One soft highlight sits behind the cards and moves to the one you point at. It suits a product or developer tool page that lists several strengths of equal weight.",
    points: [
      "A single highlight element glides between cards on a spring, measured from each card's position.",
      "On the first card after the pointer has left, it appears in place without sliding across the grid.",
      "With reduced motion it jumps between cards and only fades.",
      "One column on phones, two from the small breakpoint and three from the large one.",
    ],
    edit: "Pass label, heading, description and a features array of title, description and icon; the defaults are in DEFAULT_FEATURES. Replace those six first; the grid wraps any number.",
  },
  "feature-studio-grid-01": {
    kind: "Blog and case study feature grid",
    search:
      "Section for posts and case studies in React: a heading with one action, two compact dated cards and a large image tile that links to a story.",
    text: "A heading and one action sit over two compact cards, each with a thumbnail, date, title and summary, beside a large photo tile with a label and title. It suits a studio or company site that wants to show recent posts, case studies or launches without building a full blog index.",
    points: [
      "Every card and the feature tile is a single link with a visible keyboard focus ring.",
      "The large photo scales up slightly when you hover its tile.",
      "A thumbnail can take a second source for dark mode, useful for logos.",
      "Cards sit side by side from the small breakpoint and in a four column row on large screens.",
    ],
    edit: "Content comes from the heading, action, posts and feature props. The default dates, titles and # links are samples, so replace posts and feature before anything else.",
  },
  "feature-bento-grid-01": {
    kind: "Bento grid section with photos and stats",
    search:
      "Bento grid section in React and Tailwind CSS with photo tiles, logo tiles, large stat cards, theme swatches and one call to action.",
    text: "Tiles of different sizes mix two photos, a mark on muted backgrounds, large figures with short labels, a row of color swatches and one button. It suits a landing page that wants to state a few product facts side by side in a way that reads at a glance.",
    points: [
      "Built on a twelve column grid on large screens and a six column grid from the medium breakpoint.",
      "The swatches are drawn from your theme tokens, so they follow light and dark mode.",
      "Photos load lazily and carry alt text, while the decorative mark is hidden from screen readers.",
      "No client state: the section is static markup.",
    ],
    edit: "Each tile has its own prop: hero, logoCaption, stat, highlight, themes and closing. Change the figures first and swap the CortexcnMark drawing inside the file for your own logo.",
  },
  "feature-mixed-bento-01": {
    kind: "Image and text bento feature cards",
    search:
      "Four feature cards on a five column grid in React, each placing its image and copy differently, over soft color glows and a plus pattern.",
    text: "A small monospace label sits over four cards, three and two columns wide, then two and three. Each sets its picture beside, below, above or rising from the bottom of the text. It suits a product page that has four ideas to explain in a few sentences each, with artwork or screenshots.",
    points: [
      "The four layouts repeat in order if you pass more than four features.",
      "Each description is an array, so a card can hold several paragraphs.",
      "Cards stack in one column below the medium breakpoint.",
      "The glows and the SVG plus pattern are decorative and hidden from screen readers.",
    ],
    edit: "Pass eyebrow and a features array of title, description paragraphs and image. The defaults in DEFAULT_FEATURES describe the library itself, so rewrite all four.",
  },
  "feature-mockup-grid-01": {
    kind: "Feature cards with small UI mockups",
    search:
      "Five feature cards in React with drawn product mockups: a prompt box, stacked templates, a bar chart, connected apps and laptop plus phone.",
    text: "A centered label and heading sit over five cards, two on the top row and three below. Each card has a small mockup drawn in markup, then a title and one sentence. It suits a website builder or SaaS page where each feature is easier to grasp with a picture than a screenshot.",
    points: [
      "The mockups are built from divs and inline SVG, so there are no image files to replace.",
      "They are hidden from screen readers, leaving the title and text to be read.",
      "A mockup lifts a little on hover, only when the visitor allows motion.",
      "Cards are full width on phones, then two over three on a six column grid.",
    ],
    edit: "Pass label, heading and a features array of title, description and visual, where visual is any React node. To change the drawings, edit the Visual components in the file.",
  },
  "feature-walkthrough-01": {
    kind: "How it works section with animated steps",
    search:
      "How it works section in React with three numbered tabs beside an animated window that types a command, edits a file and runs the app.",
    text: "Three numbered steps sit beside a painted stage inside a ruled frame. Each step opens its own window: a terminal, a code editor or a running app, animated as a short script. It suits a developer tool page that needs to show a process from install to result without recording a video.",
    points: [
      "Steps move on every six seconds by default, only while the section is in view.",
      "The clock holds while the pointer or keyboard focus is inside the section.",
      "The steps are a tab list with arrow, Home and End keys.",
      "Reduced motion stops the autoplay and shows each window in its finished state.",
    ],
    edit: "Pass eyebrow, heading, subheading, interval and a steps array, each with a title, description, image, windowTitle and screen. Replace the three default screens with your own.",
  },
  "services-image-grid-01": {
    kind: "Services section with image cards",
    search:
      "Services section in React with a heading, a short pitch, one outline button and five linked image cards, two tall and three small.",
    text: "An intro column with a heading, a pitch and one outline action sits beside a grid of linked image cards, each with a title and an arrow. The first two cards are tall and the rest sit three to a row. It suits an agency or freelancer page listing what can be hired.",
    points: [
      "Each card is one link to the service, with a visible keyboard focus ring.",
      "Hovering a card fades it slightly, and the picture zooms only when motion is allowed.",
      "A gradient keeps titles readable on light photos.",
      "Images load lazily and carry their own alt text.",
    ],
    edit: "Pass heading, description, action and a services array of title, href and image. Replace DEFAULT_SERVICES first, and put your strongest two offers at the front.",
  },
  "services-preview-list-01": {
    kind: "Services list with hover image preview",
    search:
      "Numbered services list in React where hovering, focusing or tapping a name wipes its image and description into a side panel.",
    text: "A large numbered list of services stands next to a panel that shows the picture and description of the selected one, with one quote button under the list. It suits a studio or consultancy page where each service needs a paragraph but the page should stay short.",
    points: [
      "Hover, keyboard focus and click all select a service.",
      "The new image wipes up over the previous one, and appears at once with reduced motion.",
      "The description sits in a polite live region, so screen readers hear the change.",
      "All images load up front, so the wipe never reveals a blank panel.",
    ],
    edit: "Each service is a title, description and image in the services prop, with defaults in DEFAULT_SERVICES. The defaults quote delivery times, so rewrite every description before publishing.",
  },
  "gallery-fluted-glass-01": {
    kind: "Image slideshow with a ribbed glass effect",
    search:
      "React image carousel where each slide arrives through fluted glass strips, with autoplay, pause, arrow keys, captions and progress bars.",
    text: "A wide slideshow in which the next picture slides in cut into vertical ribs that bend it, then clear one after another. Each slide has a number, title and caption, with play, previous and next buttons. It suits a portfolio, an exhibition or a property page with large pictures.",
    points: [
      "Autoplay waits while the pointer is over it, while focus is inside and while the tab is hidden.",
      "Left and right arrow keys, two buttons and one bar per slide move between slides.",
      "With reduced motion autoplay is off and slides cross fade instead.",
      "It is labelled as a carousel, and slide changes are announced when it is not playing.",
    ],
    edit: "Pass a slides array with src, alt, title, caption and size. Tune interval (6 seconds by default) and flutes (24 ribs), where fewer ribs bend the picture more.",
  },
  "gallery-liquid-seams-01": {
    kind: "Scroll-speed liquid image gallery effect",
    search:
      "React image gallery where the joins between pictures melt like wet paint during fast scrolling, using an SVG displacement filter.",
    text: "A centered column of pictures with a heading and numbered titles. While the page scrolls fast, a band over each gap blends the two edges and swirls them, then fades to leave separate pictures again. It suits an art, photography or portfolio page meant to be scrolled through.",
    points: [
      "The effect follows scroll speed and ignores slow scrolling below a quarter of full speed.",
      "At rest each seam is hidden and runs no filter at all.",
      "With reduced motion it never listens for scroll, so pictures stay crisp.",
      "It works whether the window scrolls or a box around the gallery does.",
    ],
    edit: "Pass pictures with src, alt, width, height and an optional title. Adjust gap, maxSmear, seamDepth and fullSpeed to make the melt stronger or calmer.",
  },
  "gallery-print-pile-01": {
    kind: "Photo pile that sorts into a grid",
    search:
      "React gallery of prints in a tilted pile that one button spreads into a captioned grid and gathers back, with a staggered spring animation.",
    text: "Portrait prints with card colored borders lie loosely stacked and tilted until a button arranges them in a grid with captions. Pressing it again collects them into the pile. It suits a photographer, an artist or a small print shop that wants a playful way into a set of pictures.",
    points: [
      "One button toggles the layout and its label says what it will do next.",
      "Prints move one after another on a spring, and jump into place with reduced motion.",
      "The pile spots are fixed values, so server and browser render the same pile.",
      "The grid is two columns on phones and four from the small breakpoint.",
    ],
    edit: "Pass heading, description and a prints array with src, alt, caption, size and an optional position for cropping. Set defaultArranged to start in the grid.",
  },
  "blog-masonry-01": {
    kind: "Masonry blog post grid section",
    search:
      "Blog section in React with posts in masonry columns, mixed cover shapes, categories, dates, reading times and a summary shown on hover.",
    text: "A heading, short intro and a link to all posts sit over cards arranged in CSS columns. Each card has a cover picture, category badge, title, date and reading time, and its summary slides up over the picture. It suits a company blog, a journal or a writer's index page.",
    points: [
      "Posts flow in one, two or three columns as the screen widens.",
      "Hovering or tabbing to a post dims the others; touch screens never stay dimmed.",
      "With reduced motion the summary fades in where it is instead of sliding.",
      "Each card is one link named by its title, so screen readers get the summary without hovering.",
    ],
    edit: "Pass heading, description, action and a posts array; each post takes href, title, summary, category, date, readingTime, image and aspect. Start by replacing DEFAULT_POSTS.",
  },
  "ai-reasoning-01": {
    kind: "AI chat reasoning panel that streams text",
    search:
      "Collapsible reasoning panel for AI chat in React: streams markdown word by word, closes itself when done and shows how long the model thought.",
    text: "A collapsible panel shows a model's thinking as formatted markdown while it arrives, then folds away a second after it ends, leaving a line that says how long it took. A button replays the stream. It suits a chat or agent product whose model returns reasoning before its answer.",
    points: [
      "Text arrives word by word on a 45 millisecond timer that stands in for a model.",
      "The panel opens while streaming and closes by itself once, one second after it finishes.",
      "Readers can open and close it from its header at any time.",
      "While streaming, the header shimmers, and the shimmer stays still with reduced motion.",
    ],
    edit: "Pass your text through the reasoning prop, then replace the timer in reasoning-panel.tsx with your model's stream. Add the Streamdown styles to your global CSS, as the comment at the top of the file shows.",
  },
  "ai-chain-of-thought-01": {
    kind: "AI agent progress steps with sources",
    search:
      "Step by step agent progress in React: each step ticks off, shows its sources as chips and ends with a summary of how many steps were run.",
    text: "A collapsible list shows what an agent is doing one step at a time, each with an icon, an optional note and source chips. Finished steps are marked complete while the newest stays active. It suits support, research and coding assistants where people want to see the work before the answer.",
    points: [
      "A new step appears every 1.4 seconds in the demo run.",
      "When the last step finishes, the header changes to say how many steps were worked through.",
      "The list starts open and can be collapsed from the header.",
      "Run again is disabled until the run has ended.",
    ],
    edit: "Pass title and a steps array of icon, label, description and sources; the sample is SAMPLE_STEPS. In a real app, drive the current stage from your agent's events instead of the interval.",
  },
  "ai-shimmer-01": {
    kind: "Shimmering thinking state for AI chat",
    search:
      "Chat turn in React where the assistant's reply is a shimmering status line, such as reading a page, shown under the user's message.",
    text: "A user message sits above a single status line with light sweeping across the letters while the assistant works. It is the smallest way to show that a request is being handled, and suits any chat box, copilot side panel or in-app assistant that needs a waiting state before text streams in.",
    points: [
      "The sweep repeats every 1.5 seconds.",
      "With reduced motion the status shows as still, muted text.",
      "It holds no state and runs no timers of its own.",
      "Prompt and status are plain string props.",
    ],
    edit: "Set prompt and status from your chat state. Change the status as the work moves on, and swap the whole line for the answer when the first words arrive.",
  },
  "ai-queue-01": {
    kind: "AI agent message queue and todo list",
    search:
      "React panel showing an agent's queued messages with attachments and a remove button, above the current run's todo list, in collapsible parts.",
    text: "Two collapsible sections show what an agent has lined up: the messages waiting their turn, with image and file attachments, and the todo list of the current run with finished items marked. It suits a coding or task agent that lets people keep typing while it is still busy.",
    points: [
      "Each queued message can be removed with its own labelled button.",
      "The queue header counts the messages and switches between singular and plural.",
      "Image attachments show as thumbnails and other files by name.",
      "Completed todos are styled as done, with an optional description line.",
    ],
    edit: "Pass messages and todos; samples are SAMPLE_MESSAGES and SAMPLE_TODOS. Removal only changes local state, so connect the button to your own queue first.",
  },
  "ai-tool-router-01": {
    kind: "AI agent tool calling animation",
    search:
      "Animated React scene of an agent calling tools: a pulse runs to each tool and back, and a call list shows running, done and the result.",
    text: "An agent mark sits above a row of tools joined by curved beams. For each call a pulse travels down to the tool and back, and the list underneath marks the call running, then done, with what came back. It suits a product page or demo that explains tool use.",
    points: [
      "Tasks run in a loop, with a status chip that says which tool is being called.",
      "The run stops when scrolled out of view and restarts the current task on return.",
      "With reduced motion no pulses travel, while the call states still change.",
      "The sample tools are contacts, calendar, docs and email.",
    ],
    edit: "Pass tools, tasks and agentLogo; samples are in router-tasks.tsx. Three to five tools fit, and each call names its tool by id.",
  },
  "ai-integration-beam-01": {
    kind: "Animated beam integration diagram",
    search:
      "Integration diagram in React: source and destination tools joined to your product by curved beams with light pulses, and each tool can be paused.",
    text: "Your product sits in the middle with tools that send data on one side and tools that receive it on the other. In cycles, pulses run in and then out, and each arrival makes its target glow. It suits the integrations part of a landing page or an app's connections screen.",
    points: [
      "Below 460px of container width, sources stack above the product and destinations below.",
      "Pointing at or tabbing to a tool highlights its beam and dims the rest.",
      "Each tool is a button that pauses or reconnects it, with the change announced to screen readers.",
      "Animation runs only while the scene is on screen, and pulses do not travel with reduced motion.",
    ],
    edit: "Pass sources, destinations and product; three tools per side look best. Replace the default logos and names with the services you really connect to.",
  },
  "ai-integration-section-01": {
    kind: "Integrations section for a landing page",
    search:
      "Integrations section in React with a heading, three checked points, a call to action and an animated beam diagram of your connected tools.",
    text: "A small label, a heading, a short pitch, three points with check marks and one button sit beside the animated beam scene of tools around your product. It is a complete marketing section for a SaaS or AI product that wants to say which services it works with.",
    points: [
      "The copy sits above the diagram on small screens and beside it on wide ones.",
      "The diagram measures its container, so it stacks when its own column is narrow.",
      "Tools in the diagram can be paused by click, tap or keyboard.",
      "With reduced motion the pulses stay still.",
    ],
    edit: "Change eyebrow, heading, description, points and action, then pass sources, destinations and product to the diagram. Check that each default point is true of your product.",
  },
  "ai-integration-orbit-01": {
    kind: "Orbit diagram of connected integrations",
    search:
      "React orbit diagram with your product in the middle of a ring of tool logos, waves of pulses going out and back, and pause on each tool.",
    text: "Tools are placed evenly around a ring with your product at the center, joined by gently curved beams. Waves of light sweep clockwise out to the tools, then the next wave comes back in. It suits an integrations hero or a section that shows many services at equal weight.",
    points: [
      "A status chip says whether the current wave is sending or receiving.",
      "Pointing at a tool brings its beam forward; pressing it pauses that tool.",
      "The ring scales with its container and the tiles shrink below 400px.",
      "Waves run only on screen, and nothing travels with reduced motion.",
    ],
    edit: "Pass a tools array, placed clockwise from the top, and a product object. Six or eight tools sit evenly, and label sets what screen readers hear.",
  },
  "ai-integration-pipeline-01": {
    kind: "Workflow automation pipeline diagram",
    search:
      "Workflow pipeline component in React: steps joined by beams run one by one, finish with a check and pass a pulse on, with an on and off switch.",
    text: "A named workflow is drawn as a row of steps such as trigger, filter, format and action. Each step runs, gets a check mark and sends a pulse to the next, then the run repeats. It suits an automation or agent product that needs to show what happens after an event.",
    points: [
      "A status chip shows the current step number and counts finished runs.",
      "A labelled switch turns the workflow off and resets every step to waiting.",
      "Below 560px wide the steps stack into a vertical list.",
      "Runs stop off screen, and reduced motion changes the states without moving pulses.",
    ],
    edit: "Pass workflow with a name and description, and steps with id, kind, title and icon. Three to five steps fit in one row.",
  },
  "ai-integration-events-01": {
    kind: "Live webhook event stream and log",
    search:
      "Event delivery visual in React: events travel along beams to target tools while a log lists each one with its time, with pause and resume.",
    text: "Your product sends named events to a column of tools, each riding a pulse along its beam, and a log beside the scene lists the latest deliveries with the clock time they landed. It suits a webhooks, notifications or event pipeline page that wants to show delivery happening.",
    points: [
      "A new event leaves every 1.2 seconds and the log keeps the last five.",
      "A button pauses and resumes the stream from where it stopped.",
      "Below 640px wide the log moves under the diagram.",
      "New rows slide in unless reduced motion is set, and the stream only runs on screen.",
    ],
    edit: "Pass targets and events, where each event names a target id, plus productName and productLogo. These are simulated deliveries, so wire the log to real ones before using it in an app.",
  },
  "ai-integration-sync-status-01": {
    kind: "Integration sync status card with toggles",
    search:
      "Sync status card in React showing connected tools, when each last synced, a switch to pause any of them and beams back to your product.",
    text: "A card lists connected tools, each joined to your product by a beam. They sync in turn, each row counts up the time since its last sync and a chip sums up how many are syncing. It suits the connections or settings screen of a product that keeps data in step.",
    points: [
      "Rows read waiting, syncing, synced so many seconds ago, or paused.",
      "A switch on each row pauses that tool, turns its line to dots and grays its logo.",
      "The relative times update once a second while the card is visible.",
      "One tool syncs about every 2.2 seconds in the demo loop.",
    ],
    edit: "Pass heading, description, tools and productLogo; three to five tools fit the card. Replace the timed rounds in use-sync-rounds.ts with your real sync events.",
  },
  "loader-dot-matrix-01": {
    kind: "Dot matrix loading spinner",
    search:
      "Dot matrix loader in React with ripple, wave and rain patterns, adjustable grid, speed and dot size, including a small one for inside buttons.",
    text: "A grid of small dots that grow and fade in turn, shown four ways: a ripple from the center, a diagonal wave, rain on a six by six grid and a tiny version inside a disabled button. It suits saving, syncing and fetching states where a plain spinner feels too thin.",
    points: [
      "Each dot's delay comes from its place in the grid, which makes the three patterns.",
      "Rows, columns, speed and dot size are props, with a default of five by seven dots.",
      "The motion is a CSS keyframe animation, with no timers in React.",
      "It renders as an output element labelled Loading with a polite live region.",
    ],
    edit: "Set rows, cols, pattern, speed and dotSize on LoaderDotMatrix. The demo file only shows the four examples, so import the loader itself into your page.",
  },
  "loader-glitch-text-01": {
    kind: "Glitch text loading animation",
    search:
      "Glitch text loader in React: letters scramble into symbols while two colored copies slice and shift, at subtle, medium or heavy strength.",
    text: "Loading text whose letters are swapped for symbols for a split second while red and cyan slices jitter across it. It is shown at three strengths and as a large heading. It suits a game, a developer tool or a dark, technical landing page more than a business form.",
    points: [
      "Intensity sets how many letters change, how often and how fast the slices move.",
      "Spaces are never scrambled, and each scramble reverts within a tenth of a second.",
      "Screen readers get the original text once, with the glitch layers hidden.",
      "Scanlines are drawn with a repeating CSS gradient.",
    ],
    edit: "Pass text, intensity and className to LoaderGlitchText. The two slice colors and the symbol set are constants in loader-glitch-text.tsx.",
  },
  "stat-card-area-01": {
    kind: "Revenue KPI card with area sparkline",
    search:
      "Revenue stat card in React with an animated currency figure, a trend badge and a gradient area sparkline that updates the number on hover.",
    text: "A compact card shows total revenue as an average, with a percentage badge and a smooth area chart that bleeds to the card edges without axes. Hovering a month swaps in that month's value and change. It suits a SaaS or finance dashboard where one number needs its history.",
    points: [
      "Hovering shows the month, its value and the change from the month before.",
      "The badge shows an up arrow for gains and a red down arrow for losses.",
      "The figure is formatted as whole US dollars and animates between values.",
      "The sample series holds twelve monthly points.",
    ],
    edit: "The data lives in revenue-series.ts as revenueSeries and revenueStats; replace both. The title and currency format are set inside stat-card-area.tsx.",
  },
  "stat-card-line-01": {
    kind: "Active sessions card with line chart",
    search:
      "Sessions KPI card in React with an animated average, a trend badge and a minimal line chart that shows each weekday's count when hovered.",
    text: "A small card for active sessions: the weekly average, a change badge and a single smooth line with no axes or grid. Moving over the line shows the weekday and its count. It suits analytics and product dashboards that place several of these cards side by side.",
    points: [
      "The hover state shows the weekday name and the change from the previous day.",
      "Values are rounded to whole numbers and animate as they change.",
      "Leaving the chart brings back the average and the overall trend.",
      "The sample series holds seven daily points.",
    ],
    edit: "Replace sessionsSeries and sessionsStats in sessions-series.ts with your counts. The average is calculated for you, while the headline trend is a value you set.",
  },
  "stat-card-choropleth-01": {
    kind: "Visitors by country map stat card",
    search:
      "Visitor stat card in React with a world choropleth map: the total and trend badge switch to a country's figures when you hover over it.",
    text: "A card shows unique visitors as a total with a trend badge, above a world map shaded by visitor count. Hovering a country puts its name and number in the header and opens a tooltip. It suits a web analytics dashboard that wants geography without a full map page.",
    points: [
      "The map shows a loading message until the world shapes have loaded.",
      "Country colors come from the visitor counts in the data file.",
      "The header returns to the total when the pointer leaves the map.",
      "The total is added up from the per country numbers.",
    ],
    edit: "Edit visitorsByCountry and visitorStats in visitors.ts. Country names must match the names in the map data, or that country shows no figure.",
  },
  "chart-group-business-01": {
    kind: "Business analytics dashboard cards",
    search:
      "React business analytics section with revenue, cost, profit, orders and margin cards plus four charts and arrows to step through 30 day ranges.",
    text: "Five key numbers head a set of four charts: daily performance with a revenue, profit or orders switch, visits by device, orders by customer type and traffic by hour. It suits the overview page of a shop or any small business that wants money and demand on one screen.",
    points: [
      "Arrows step back through earlier 30 day ranges, and each number is compared with the range before.",
      "Revenue and profit views draw cost as a dashed line for comparison.",
      "Device legend rows highlight their donut slice on hover or keyboard focus.",
      "Cards stack on narrow screens and line up in five columns on very wide ones.",
    ],
    edit: "Sample data for 150 days is generated in data.ts, with devices and hourly visitors as constants there. Replace those exports with your own and keep the same field names.",
  },
  "chart-group-saas-01": {
    kind: "SaaS metrics dashboard with MRR and churn",
    search:
      "SaaS metrics section in React: MRR, subscriptions, churn, revenue per account and net revenue retention with five charts and a period switch.",
    text: "A subscription app's numbers on one screen: stacked monthly recurring revenue, the plan mix of new subscriptions, the churn rate, signups against cancellations and a gauge for net revenue retention. It suits an internal metrics page or investor update view for a product sold by subscription.",
    points: [
      "A switch covers the last 3, 6 or 12 months and compares with the period before.",
      "Signups are grouped by week, two weeks or four weeks to match the chosen period.",
      "A falling churn rate counts as the good direction.",
      "The retention gauge runs from 80 to 120 percent.",
    ],
    edit: "Weekly sample data and the period list live in data.ts. Feed your own weeks in the same shape, then rename the scope line that names the sample app.",
  },
  "chart-group-marketing-01": {
    kind: "Marketing campaign performance dashboard",
    search:
      "Marketing dashboard section in React with spend, conversions, cost per acquisition, ROAS and click rate cards, a funnel and channel charts.",
    text: "Twelve weeks of campaigns shown as five numbers and four charts: spend against conversions, return on ad spend by channel, click-through rate over time and the campaign funnel. It suits a growth team or agency report where each campaign needs to be read on its own.",
    points: [
      "One switch narrows every card to a single campaign or shows them all.",
      "Click-through rate is drawn against the twelve weeks before as a dashed line.",
      "Funnel widths use a log scale so small stages stay visible.",
      "A lower cost per acquisition is treated as an improvement.",
    ],
    edit: "Campaigns, weekly totals and channel rows come from data.ts. Start with the campaign list there, since the switch and the channel chart read from it.",
  },
  "chart-group-ecommerce-01": {
    kind: "Ecommerce sales dashboard section",
    search:
      "Online store dashboard section in React with sales, orders, average order value, conversion and returns, over the last 7, 30 or 90 days.",
    text: "Five store numbers sit over charts for orders by day, sales by category as a sunburst, returns by reason and average order value. Every figure is compared with the same number of days before. It suits a shop admin page or a weekly trading report for a small retail brand.",
    points: [
      "A date range control switches between 7, 30 and 90 days.",
      "Below 640px the date axes show fewer labels so they do not collide.",
      "A falling return rate is marked as the good direction.",
      "Orders are plotted with the previous period as a dashed series.",
    ],
    edit: "All numbers are built from the sample days and categories in data.ts. Swap in your order data there first, then change the shop line in the header summary.",
  },
  "chart-group-traffic-01": {
    kind: "Website traffic analytics dashboard",
    search:
      "Web analytics section in React with sessions, visitors, bounce rate and session length cards, traffic sources, top pages and a path Sankey.",
    text: "Key numbers for a website, then sessions against the previous period, traffic sources, the most visited pages and the paths visitors take as a flow diagram. It suits an analytics page inside a product, a privacy friendly stats tool or a client report from a web studio.",
    points: [
      "Ranges of 7, 30 or 90 days, each compared with the period before.",
      "The previous period appears as a dashed line on the sessions chart.",
      "Visitor paths are drawn as a Sankey diagram fed by the source split.",
      "Bounce rate going down is shown as a gain.",
    ],
    edit: "Data helpers in data.ts return the days, sources, top pages and paths for a range. Replace their output with queries to your analytics store.",
  },
  "chart-group-finance-01": {
    kind: "Cash flow and runway dashboard",
    search:
      "Cash flow section in React with balance, money in and out, net flow and months of runway, a runway gauge, spending donut and weekly flows.",
    text: "One month of a small business's money: daily profit and loss, months of runway on a gauge, spending by category and money in against money out by week. It suits bookkeeping, banking and founder finance products that need to show whether cash is growing or running down.",
    points: [
      "Arrows move back and forward one month at a time.",
      "Runway reads as No burn when the month did not lose money.",
      "Rising spending is marked as a bad change, rising cash as a good one.",
      "Money changes are written in dollars for net flow and as percentages elsewhere.",
    ],
    edit: "Monthly sample data, categories and the runway calculation inputs are in data.ts. Connect your transactions there before touching the cards.",
  },
  "chart-group-product-01": {
    kind: "Product usage analytics dashboard",
    search:
      "Product analytics section in React with active users, stickiness, session length, feature adoption, a retention heatmap and a session scatter.",
    text: "The last thirty days of an app in five numbers and four charts: daily and weekly active users, feature adoption, retention by signup cohort and one dot per user for session length against actions. It suits a product team that reviews engagement across web and mobile.",
    points: [
      "A platform switch covers everything, web, iOS or Android.",
      "Stickiness is daily active users as a share of weekly ones.",
      "Retention is shown as a cohort heatmap, with week four as a headline number.",
      "Changes in rates are given in points rather than percent.",
    ],
    edit: "Sample usage, cohorts and session points come from data.ts, keyed by platform. Change the platform list to match what you ship.",
  },
  "chart-group-support-01": {
    kind: "Help desk metrics dashboard",
    search:
      "Support desk section in React with open tickets, first response, resolution time, CSAT and solved counts, plus ticket and channel charts.",
    text: "A week of a support team's work: new tickets per day by priority, the channels they arrived through, a satisfaction gauge and median first response time against the week before. It suits a help desk product or the screen a support lead opens on Monday morning.",
    points: [
      "Arrows step through earlier weeks, and each figure is compared with the week before.",
      "Fewer open tickets and faster times are marked as improvements.",
      "Satisfaction is read from survey answers on a gauge.",
      "Response time draws the previous week beside the current one.",
    ],
    edit: "Ticket days and the summary functions are in data.ts. Replace the sample days with your export, then change the team name passed to the header.",
  },
  "chart-group-sales-01": {
    kind: "Sales pipeline dashboard with funnel",
    search:
      "Sales dashboard section in React with pipeline value, deals won, win rate, deal size and cycle, a stage funnel, leaderboard and revenue line.",
    text: "One quarter of sales at a glance: deals by stage as a funnel, the win rate on a gauge, revenue won by each rep and closed revenue week by week. It suits a CRM, a revenue operations page or the slide a sales manager would otherwise build by hand.",
    points: [
      "Arrows walk back through earlier quarters, each compared with the one before.",
      "The running quarter is labelled as quarter to date, and its unfinished week is drawn dashed.",
      "A shorter sales cycle counts as a gain.",
      "The revenue chart redraws when the quarter changes instead of morphing.",
    ],
    edit: "Quarters, deals and reps are sample data in data.ts. Load your CRM records into the same shape and the stage funnel and leaderboard follow.",
  },
  "chart-group-social-01": {
    kind: "Social media analytics dashboard",
    search:
      "Social media report section in React with followers, engagement, posts and reach, format breakdowns and a best time to post heatmap.",
    text: "Figures for one brand's accounts on three networks: follower growth, posts by format, engagement by format and a heatmap of engagement rate by weekday and hour. It suits a scheduling tool, a creator product or an agency's monthly report, where a client asks what worked and when to publish.",
    points: [
      "A switch compares the last 7, 30 or 90 days with the period before.",
      "Follower growth is added up day by day for each account.",
      "The heatmap ranks posting slots by the engagement rate of posts sent then.",
      "The header states the dates covered and how many accounts are included.",
    ],
    edit: "Accounts, posts and slots come from data.ts. Set your own accounts first, because the legend and the header count are read from that list.",
  },
  "chart-group-hiring-01": {
    kind: "HR headcount and hiring dashboard",
    search:
      "HR dashboard section in React with headcount against plan, open roles, time to hire, a department split, skills radar and a hiring funnel.",
    text: "A people team's view of the last ninety days: headcount against the hiring plan, people by department, skills coverage against a target and candidates at each stage. It suits an HR system or a recruiting tool where leaders ask how hiring is going and which skills the team still lacks.",
    points: [
      "A department filter changes every card, and the split then shows teams.",
      "Open roles are neutral, while a shorter time to hire reads as better.",
      "The skills radar replays when the filter changes.",
      "All changes are measured against the ninety days before.",
    ],
    edit: "Departments, filters and sample figures are in data.ts. Update the fixed date line in chart-group-hiring.tsx along with your data.",
  },
  "chart-group-logistics-01": {
    kind: "Warehouse and shipping dashboard",
    search:
      "Logistics section in React with shipments, on-time rate, returns and stock, a delivery gauge, capacity bars and a stock flow Sankey chart.",
    text: "Thirty days of fulfilment: shipments against returns, on-time delivery on a gauge, pallet space by storage type and a flow diagram from suppliers to sales regions. It suits an inventory system, a third party logistics portal or an operations screen for a growing shop that keeps stock in more than one place.",
    points: [
      "View all three warehouses together or one at a time.",
      "Fewer returns and shorter delivery times are shown as improvements.",
      "Free capacity is drawn as an outlined segment beside the storage types.",
      "On-time means delivered by the promised day.",
    ],
    edit: "Sites, storage types and daily rows are defined in data.ts. Rename the warehouses there and the header filter and scope line follow.",
  },
  "chart-group-energy-01": {
    kind: "Solar energy monitoring dashboard",
    search:
      "Energy monitor section in React with a live power chart, solar share, cost, use by room, solar against grid and a busy hours heatmap.",
    text: "Today's energy for a home or small studio with solar panels: power drawn right now, a live line over the last minute, use by room, solar and grid supply by hour and a week heatmap. It suits a smart meter app, a solar installer portal or a home energy product.",
    points: [
      "The live chart gets a new point every second and can be paused.",
      "With reduced motion the live updates stay still and the status says so.",
      "Tabs switch between two sample sites.",
      "Lower use and cost than the same weekday last week count as better.",
    ],
    edit: "Sites and readings are sample data in data.ts, and the ticking points come from use-live-power.ts. Point that hook at your meter feed.",
  },
  "chart-group-markets-01": {
    kind: "Stock portfolio dashboard with candles",
    search:
      "Market watch section in React with candlestick and volume charts, portfolio allocation by sector, daily profit and loss and five price cards.",
    text: "A view of one symbol and the portfolio around it: daily candles, traded volume, holdings by sector and the profit or loss of the position each session. It suits a trading journal, a brokerage mock or an investing app. All symbols and prices are made up sample data.",
    points: [
      "Switch between three fictional symbols and every card follows.",
      "Volume is compared with its twenty day average.",
      "Candles are colored by whether the session closed up or down.",
      "The chosen symbol's sector is marked in the allocation chart.",
    ],
    edit: "Symbols, sessions and holdings live in data.ts. Replace them with data you are licensed to show before using this with real tickers.",
  },
  "chart-group-fitness-01": {
    kind: "Fitness tracker dashboard with rings",
    search:
      "Fitness dashboard section in React with activity rings, daily steps against a goal, a heart rate chart, training balance radar and day tabs.",
    text: "One person's training week: numbers for the chosen day, activity rings, steps with a ten thousand step goal, heart rate by minute for that day's session and a radar of training balance. It suits a health, coaching or wearable companion app that reviews one day against the one before.",
    points: [
      "Day tabs choose the day and arrows move between weeks.",
      "Numbers are compared with the day before.",
      "A change in resting heart rate is shown as neither good nor bad.",
      "The chosen day is highlighted in the steps chart.",
    ],
    edit: "The athlete name, days and sessions are in data.ts. Change the step goal and ring goals there so they match your users.",
  },
  "dashboard-ledger-01": {
    kind: "Ecommerce admin dashboard template page",
    search:
      "Store admin dashboard in React with a sidebar, four KPI sparklines, weekly sales columns, sales by channel and a searchable orders table.",
    text: "A full overview screen for an online store: grouped sidebar, top bar, four key numbers with sparklines, weekly sales drawn as stacked square columns, a channel split and recent orders. It suits the home page of a shop back office, a wholesale portal or any order based product.",
    points: [
      "Orders can be searched, sorted by any column and selected, with a message when nothing matches.",
      "When the table is too narrow, rows stack and a sort menu replaces the column headers.",
      "The sidebar shows from 1200px of dashboard width, and becomes a slide-in menu below that.",
      "Layout follows the dashboard's own width, so it fits beside another sidebar.",
    ],
    edit: "Sample figures are in ledger/data.ts and orders in ledger/orders.ts, with the menu in NAV_GROUPS. Replace those first; the header buttons are drawn but not wired up.",
  },
  "dashboard-harbor-01": {
    kind: "Hotel front desk dashboard page",
    search:
      "Hotel management dashboard in React with tonight's occupancy, a room board by floor with status filters, a 14 night forecast and schedule.",
    text: "A front desk screen for one evening: occupancy, nightly rate, arrivals still due and rooms to clean, then every room by floor, a two week occupancy chart and the afternoon's schedule. It suits a property management system, a guesthouse app or a similar booking and rooms product.",
    points: [
      "A status filter dims the other rooms, and pressing it again clears it.",
      "Picking a room shows its type, status and guest note, announced to screen readers.",
      "Narrow boards wrap each floor into two rows of five.",
      "Below 48rem the navigation folds into a menu and buttons grow for touch.",
    ],
    edit: "Rooms, forecast and schedule are sample data in harbor/data.ts, and the headline cards are built in dashboard-harbor.tsx. Start by loading your own room list.",
  },
  "dashboard-treasury-01": {
    kind: "Fintech payments operations dashboard",
    search:
      "Finance dashboard in React for vendor payouts: KPI bars, a payment rail health map, filterable exceptions table and the active payment policy.",
    text: "A payout overview for a finance team with four key numbers over daily bars, a map linking the payment hub to its rails with their health, the payments that controls stopped today and the policy each run follows. It suits treasury, accounts payable and banking back office products.",
    points: [
      "Exceptions can be filtered by held, escalated or retried and sorted by time.",
      "The table turns into stacked rows below 576px.",
      "Under 672px the icon rail becomes a menu in the top bar.",
      "Change labels mark whether each movement is good or bad, not only its direction.",
    ],
    edit: "Daily figures, rails, exceptions and routing rules are in treasury/data.ts. The control settings and intake rows are written inside policy-panel.tsx, so edit those to match your rules.",
  },
  "dashboard-patron-01": {
    kind: "Nonprofit fundraising dashboard page",
    search:
      "Fundraising dashboard in React for nonprofits: appeal progress, donations, major gift prospects, donor meetings, channels and year-end forecast.",
    text: "A development team's home screen: how far the current appeal is toward its goal, last month's donations, prospects ready for a major gift, donor meetings, campaigns that are behind with a next step, top channels and a year-end projection. It suits donor management and charity software.",
    points: [
      "The schedule switches between today and tomorrow from a menu.",
      "Campaign gaps are labelled urgent, moderate or on track, with a next step each.",
      "Channel bars are sized against the largest channel.",
      "The layout follows the dashboard's own width, from a phone to a column beside your sidebar.",
    ],
    edit: "Every figure, donor and meeting is sample data in patron/data.ts. Change the organisation name, navigation items and the trial notice in the sidebar as well.",
  },
  "dashboard-muster-01": {
    kind: "HR and team management dashboard",
    search:
      "People dashboard in React for small teams: attendance, onboarding checklists, a time tracker, notes, requests and projects, with an API prop.",
    text: "A working people screen for a startup: who checked in and when, who is away or out, new hires' onboarding, a stopwatch time tracker, a teammate spotlight with comments, personal notes and the current project. It suits an internal HR tool or a team workspace that needs real create and edit flows.",
    points: [
      "Notes, time entries, comments and requests can be created, edited and deleted.",
      "Changes show at once and are undone if your API call fails.",
      "The time tracker counts from the clock, so it stays right when the tab sleeps.",
      "One column on phones, two on tablets, three from 896px and a sidebar from 1024px.",
    ],
    edit: "Pass your records through the data prop and your calls through the api prop; anything left out uses the samples in muster/lib/data.ts. Set the font-muster variable if you want the original Inter look.",
  },
  "bento-grid-insights-01": {
    kind: "Analytics bento grid with live revenue",
    search:
      "Bento grid of analytics tiles in React: live net revenue, monthly recurring revenue, active users, a product table with CSV export and more.",
    text: "Mixed metric tiles fill one screen: a photo highlight with a headline number, recurring revenue with a weekly gauge, a live revenue line, a product table, weekly active users and a few small product moments. It suits a marketing page showing off analytics, or a product overview screen.",
    points: [
      "Three columns on wide screens, two on tablets and one on phones, based on the grid's own width.",
      "Net revenue updates once a second and stops for reduced motion.",
      "The product table can be saved as a CSV file.",
      "Small tiles include a working switch and a connect button with state.",
    ],
    edit: "Figures and products are sample data in bento-insights/data.ts, and each tile is its own file. Remove the tiles you have no data for, then adjust the grid in bento-grid-insights.tsx.",
  },
};
