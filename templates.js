/* Label It - templates, default label slots (normalized 0-1 centres), examples, credits.
   Images are blank templates from imgflip, self-hosted in templates/ so canvas export is same-origin. */
window.LABELIT_TEMPLATES = [
  { id: "distracted-boyfriend", name: "Distracted Boyfriend", file: "templates/distracted-boyfriend.jpg", w: 1200, h: 800, corpus: true,
    credit: "https://imgflip.com/memetemplate/112126428",
    slots: [
      { x: 0.28, y: 0.74, hint: "woman in red", example: "A new AI tool" },
      { x: 0.62, y: 0.56, hint: "the man", example: "Me" },
      { x: 0.85, y: 0.64, w: 0.28, hint: "the girlfriend", example: "The 12 AI tools I already pay for" }
    ] },
  { id: "is-this-a-pigeon", name: "Is This a Pigeon?", file: "templates/is-this-a-pigeon.jpg", w: 1587, h: 1425, corpus: true,
    credit: "https://imgflip.com/memetemplate/100777631",
    slots: [
      { x: 0.22, y: 0.80, hint: "the man", example: "Marketing team" },
      { x: 0.83, y: 0.22, w: 0.3, hint: "the butterfly", example: "A spell-checker" },
      { x: 0.58, y: 0.90, hint: "the question", example: "Is this AI?" }
    ] },
  { id: "left-exit-12", name: "Left Exit 12 Off Ramp", file: "templates/left-exit-12.jpg", w: 804, h: 767, corpus: true,
    credit: "https://imgflip.com/memetemplate/124822590",
    slots: [
      { x: 0.36, y: 0.25, w: 0.24, size: 0.045, hint: "straight-ahead sign", example: "Reading the article" },
      { x: 0.62, y: 0.25, w: 0.24, size: 0.045, hint: "exit sign", example: "Reading the AI summary of the article" },
      { x: 0.52, y: 0.76, hint: "the car", example: "Me" }
    ] },
  { id: "mother-ignoring-kid", name: "Mother Ignoring Kid Drowning in a Pool", file: "templates/mother-ignoring-kid.jpg", w: 782, h: 1032, corpus: true,
    credit: "https://imgflip.com/memetemplate/252758727",
    slots: [
      { x: 0.84, y: 0.40, hint: "the mother", example: "Students" },
      { x: 0.50, y: 0.33, hint: "the happy girl", example: "ChatGPT" },
      { x: 0.22, y: 0.555, hint: "the drowning kid", example: "The library database" },
      { x: 0.55, y: 0.84, hint: "the skeleton", example: "The card catalog" }
    ] },
  { id: "running-away-balloon", name: "Running Away Balloon", file: "templates/running-away-balloon.jpg", w: 761, h: 1024, corpus: true,
    credit: "https://imgflip.com/memetemplate/131087935",
    slots: [
      { x: 0.18, y: 0.38, hint: "person (top)", example: "Me" },
      { x: 0.77, y: 0.20, w: 0.36, hint: "balloon (top)", example: "Finishing my thesis" },
      { x: 0.16, y: 0.80, w: 0.3, hint: "pink figure", example: "One more AI tool to try" },
      { x: 0.42, y: 0.86, hint: "person (bottom)", example: "Me" },
      { x: 0.87, y: 0.68, w: 0.24, hint: "balloon (bottom)", example: "Finishing my thesis" }
    ] },
  { id: "buff-doge-vs-cheems", name: "Buff Doge vs. Cheems", file: "templates/buff-doge-vs-cheems.png", w: 937, h: 720, corpus: true,
    credit: "https://imgflip.com/memetemplate/247375501",
    slots: [
      { x: 0.24, y: 0.08, hint: "buff doge (who)", example: "Me before ChatGPT" },
      { x: 0.23, y: 0.47, hint: "buff doge (what)", example: "Wrote my own emails" },
      { x: 0.78, y: 0.17, hint: "cheems (who)", example: "Me now" },
      { x: 0.76, y: 0.58, hint: "cheems (what)", example: "Asks AI to write 'Thanks!'" }
    ] },
  { id: "three-headed-dragon", name: "Three-Headed Dragon", file: "templates/three-headed-dragon.jpg", w: 680, h: 544, corpus: true,
    credit: "https://imgflip.com/memetemplate/187102311",
    slots: [
      { x: 0.18, y: 0.66, hint: "left head", example: "AI that drafts" },
      { x: 0.50, y: 0.64, hint: "middle head", example: "AI that codes" },
      { x: 0.77, y: 0.60, hint: "silly head", example: "AI that draws hands" },
      { x: 0.50, y: 0.93, hint: "the whole beast", example: "Generative AI" }
    ] },
  { id: "grant-gustin-grave", name: "Grant Gustin over Grave", file: "templates/grant-gustin-grave.png", w: 500, h: 475, corpus: true,
    credit: "https://imgflip.com/memetemplate/221578498",
    slots: [
      { x: 0.25, y: 0.42, hint: "the headstone", example: "Writing a cover letter from scratch" },
      { x: 0.66, y: 0.64, hint: "the man", example: "Me with ChatGPT" }
    ] },
  { id: "two-buttons", name: "Two Buttons", file: "templates/two-buttons.jpg", w: 600, h: 908, corpus: false,
    credit: "https://imgflip.com/memetemplate/87743020",
    slots: [
      { x: 0.31, y: 0.17, w: 0.34, hint: "left button", example: "Use AI and disclose it" },
      { x: 0.66, y: 0.11, w: 0.32, hint: "right button", example: "Use AI and say nothing" },
      { x: 0.50, y: 0.82, hint: "the sweating man", example: "Me reading the syllabus AI policy" }
    ] },
  { id: "bike-fall", name: "Bike Fall", file: "templates/bike-fall.jpg", w: 500, h: 680, corpus: false,
    credit: "https://imgflip.com/memetemplate/79132341",
    slots: [
      { x: 0.66, y: 0.16, hint: "rider (panel 1)", example: "Me writing a lit review" },
      { x: 0.66, y: 0.60, hint: "the stick (panel 2)", example: "Pasting AI citations unchecked" },
      { x: 0.62, y: 0.91, hint: "on the ground (panel 3)", example: "Me, meeting my advisor" }
    ] },
  { id: "epic-handshake", name: "Epic Handshake", file: "templates/epic-handshake.jpg", w: 900, h: 645, corpus: false,
    credit: "https://imgflip.com/memetemplate/135256802",
    slots: [
      { x: 0.14, y: 0.42, hint: "left arm", example: "Teachers" },
      { x: 0.84, y: 0.46, hint: "right arm", example: "Students" },
      { x: 0.40, y: 0.12, hint: "the handshake", example: "Not reading the terms of service" }
    ] },
  { id: "soldier-protecting-child", name: "Soldier Protecting Sleeping Child", file: "templates/soldier-protecting-child.jpg", w: 540, h: 440, corpus: false,
    credit: "https://imgflip.com/memetemplate/171305372",
    slots: [
      { x: 0.21, y: 0.30, hint: "the incoming weapons", example: "Hallucinated citations" },
      { x: 0.42, y: 0.55, hint: "the soldier", example: "The writing center" },
      { x: 0.74, y: 0.86, hint: "the sleeping child", example: "My first-year essay" }
    ] }
];

window.LABELIT_TOPICS = [
  "ChatGPT writing your essay",
  "AI art",
  "Hallucinated citations",
  "Reading the terms of service",
  "Your inbox's AI summary",
  "Grammarly",
  "Prompt engineering",
  "The syllabus AI policy",
  "AI detectors",
  "Autocomplete finishing your sentence",
  "Asking AI for a recipe",
  "AI meeting notes",
  "Machine translation",
  "AI-generated lesson plans",
  "Chatbot customer service",
  "\"As an AI language model...\"",
  "AI writing your cover letter",
  "AI search results at the top of the page",
  "Peer review in the age of AI",
  "Voice assistants mishearing you",
  "AI feedback on student writing",
  "Deepfakes",
  "Summarizing a reading you skipped",
  "Coding with an AI assistant"
];
