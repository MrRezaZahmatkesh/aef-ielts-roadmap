/**
 * Complete American English File (Starter -> Level 5) + IELTS Academic Curriculum.
 * Easily editable: you can add, rename, or remove books/units without modifying app.js.
 */
window.CURRICULUM_DATA = [
  {
    id: "starter",
    title: "AEF Starter",
    shortTitle: "Starter",
    cefr: "A1",
    description: "12 Units (Lessons A & B) with Practical English and Review checkpoints every 2 units.",
    units: [
      {
        unit: 1,
        title: "Unit 1 — Hello & Where Are You From?",
        lessons: [
          { id: "st-1a", code: "1A", title: "A cappuccino, please (Verb be: I and you)" },
          { id: "st-1b", code: "1B", title: "World music (Verb be: he, she, it)" }
        ]
      },
      {
        unit: 2,
        title: "Unit 2 — People, Numbers & Personal Info",
        lessons: [
          { id: "st-2a", code: "2A", title: "Are you on vacation? (Verb be: we, you, they)" },
          { id: "st-2b", code: "2B", title: "That's my bus! (Wh- and How questions with be)" },
          { id: "st-pe1", code: "PE 1", title: "Practical English 1: Checking into a hotel" },
          { id: "st-rev1", code: "Rev 1&2", title: "Review & Check: Units 1 & 2" }
        ]
      },
      {
        unit: 3,
        title: "Unit 3 — Everyday Objects & Shopping",
        lessons: [
          { id: "st-3a", code: "3A", title: "Where are my keys? (Singular and plural nouns)" },
          { id: "st-3b", code: "3B", title: "Souvenirs (this / that / these / those)" }
        ]
      },
      {
        unit: 4,
        title: "Unit 4 — Family & Colors",
        lessons: [
          { id: "st-4a", code: "4A", title: "Meet the family (Possessive adjectives & possessive 's)" },
          { id: "st-4b", code: "4B", title: "The perfect car (Adjectives)" },
          { id: "st-pe2", code: "PE 2", title: "Practical English 2: Understanding prices & buying lunch" },
          { id: "st-rev2", code: "Rev 3&4", title: "Review & Check: Units 3 & 4" }
        ]
      },
      {
        unit: 5,
        title: "Unit 5 — Food, Drink & Routines",
        lessons: [
          { id: "st-5a", code: "5A", title: "A big breakfast? (Simple present: I, you, we, they)" },
          { id: "st-5b", code: "5B", title: "A very long flight (Simple present questions)" }
        ]
      },
      {
        unit: 6,
        title: "Unit 6 — Jobs & Daily Schedules",
        lessons: [
          { id: "st-6a", code: "6A", title: "A school reunion (Simple present: he, she, it)" },
          { id: "st-6b", code: "6B", title: "Good morning, goodnight (Adverbs of frequency)" },
          { id: "st-pe3", code: "PE 3", title: "Practical English 3: Telling the time" },
          { id: "st-rev3", code: "Rev 5&6", title: "Review & Check: Units 5 & 6" }
        ]
      },
      {
        unit: 7,
        title: "Unit 7 — Free Time & Entertainment",
        lessons: [
          { id: "st-7a", code: "7A", title: "Have a nice weekend! (Word order in questions)" },
          { id: "st-7b", code: "7B", title: "Lights, camera, action! (Imperatives; object pronouns)" }
        ]
      },
      {
        unit: 8,
        title: "Unit 8 — Abilities & Hobbies",
        lessons: [
          { id: "st-8a", code: "8A", title: "Can I park here? (can / can't)" },
          { id: "st-8b", code: "8B", title: "I love cooking (like / love / hate + verb -ing)" },
          { id: "st-pe4", code: "PE 4", title: "Practical English 4: Saying the date" },
          { id: "st-rev4", code: "Rev 7&8", title: "Review & Check: Units 7 & 8" }
        ]
      },
      {
        unit: 9,
        title: "Unit 9 — Traveling & Clothes",
        lessons: [
          { id: "st-9a", code: "9A", title: "Everything's fine! (Present continuous)" },
          { id: "st-9b", code: "9B", title: "Working undercover (Present continuous vs. simple present)" }
        ]
      },
      {
        unit: 10,
        title: "Unit 10 — Places & Past Locations",
        lessons: [
          { id: "st-10a", code: "10A", title: "A room with a view (there's a / there are some)" },
          { id: "st-10b", code: "10B", title: "Where were you? (Simple past: be)" },
          { id: "st-pe5", code: "PE 5", title: "Practical English 5: Asking for and giving directions" },
          { id: "st-rev5", code: "Rev 9&10", title: "Review & Check: Units 9 & 10" }
        ]
      },
      {
        unit: 11,
        title: "Unit 11 — Past Experiences",
        lessons: [
          { id: "st-11a", code: "11A", title: "A new life in the US (Simple past: regular verbs)" },
          { id: "st-11b", code: "11B", title: "How was your day? (Simple past irregular: get, go, have, do)" }
        ]
      },
      {
        unit: 12,
        title: "Unit 12 — Stories & Future Plans",
        lessons: [
          { id: "st-12a", code: "12A", title: "Strangers on a train (Simple past: regular & irregular)" },
          { id: "st-12b", code: "12B", title: "Review the past (Simple past consolidation)" },
          { id: "st-pe6", code: "PE 6", title: "Practical English 6: Making plans & invitations" },
          { id: "st-rev6", code: "Rev 11&12", title: "Review & Check: Units 11 & 12" }
        ]
      }
    ]
  },
  {
    id: "level1",
    title: "AEF Level 1",
    shortTitle: "Level 1",
    cefr: "A1–A2",
    description: "12 Units (Lessons A, B, C) building foundational grammar, vocabulary, and everyday fluency.",
    units: [
      { unit: 1, title: "Unit 1 — Introductions & Classroom Language", lessons: [
        { id: "l1-1a", code: "1A", title: "Welcome to the class (Verb be: subject pronouns)" },
        { id: "l1-1b", code: "1B", title: "One world (Verb be: negative & questions)" },
        { id: "l1-1c", code: "1C", title: "What's your email? (Possessive adjectives)" }
      ]},
      { unit: 2, title: "Unit 2 — Things, Feelings & Instructions", lessons: [
        { id: "l1-2a", code: "2A", title: "Are you neat or messy? (Singular & plural nouns)" },
        { id: "l1-2b", code: "2B", title: "Made in America (Adjectives)" },
        { id: "l1-2c", code: "2C", title: "Slow down! (Imperatives & let's)" }
      ]},
      { unit: 3, title: "Unit 3 — Daily Life & Jobs", lessons: [
        { id: "l1-3a", code: "3A", title: "America: the good and the bad (Simple present + / -)" },
        { id: "l1-3b", code: "3B", title: "9 to 5 (Simple present questions)" },
        { id: "l1-3c", code: "3C", title: "Love me, love my dog (Word order in questions)" }
      ]},
      { unit: 4, title: "Unit 4 — Family & Lifestyle", lessons: [
        { id: "l1-4a", code: "4A", title: "Family photos (Possessive 's & Whose...?)" },
        { id: "l1-4b", code: "4B", title: "From morning to night (Prepositions of time & place)" },
        { id: "l1-4c", code: "4C", title: "Blue Zones (Adverbs & expressions of frequency)" }
      ]},
      { unit: 5, title: "Unit 5 — Abilities, Neighbors & Weather", lessons: [
        { id: "l1-5a", code: "5A", title: "Vote for me! (can / can't)" },
        { id: "l1-5b", code: "5B", title: "A quiet life? (Present continuous: be + verb -ing)" },
        { id: "l1-5c", code: "5C", title: "A city for all seasons (Simple present vs. continuous)" }
      ]},
      { unit: 6, title: "Unit 6 — Reading, Dates & Music", lessons: [
        { id: "l1-6a", code: "6A", title: "A North African story (Object pronouns)" },
        { id: "l1-6b", code: "6B", title: "The third Friday in June (like + verb -ing)" },
        { id: "l1-6c", code: "6C", title: "Making music (Review: be or do?)" }
      ]},
      { unit: 7, title: "Unit 7 — History & Memorable Nights", lessons: [
        { id: "l1-7a", code: "7A", title: "Selfies (Simple past of be: was / were)" },
        { id: "l1-7b", code: "7B", title: "Wrong name, wrong place (Simple past: regular verbs)" },
        { id: "l1-7c", code: "7C", title: "Happy New Year? (Simple past: irregular verbs)" }
      ]},
      { unit: 8, title: "Unit 8 — Mystery, Homes & Rooms", lessons: [
        { id: "l1-8a", code: "8A", title: "A murder mystery (Simple past: regular & irregular)" },
        { id: "l1-8b", code: "8B", title: "A house with a history (there is / there are, some / any)" },
        { id: "l1-8c", code: "8C", title: "Room 333 (there was / there were)" }
      ]},
      { unit: 9, title: "Unit 9 — Food, Cooking & Comparisons", lessons: [
        { id: "l1-9a", code: "9A", title: "#mydinnerlastnight (Countable/uncountable; a/an, some/any)" },
        { id: "l1-9b", code: "9B", title: "White gold (Quantifiers: how much / how many, a lot of)" },
        { id: "l1-9c", code: "9C", title: "Facts and figures (Comparative adjectives)" }
      ]},
      { unit: 10, title: "Unit 10 — Superlatives & Future Plans", lessons: [
        { id: "l1-10a", code: "10A", title: "The most dangerous place... (Superlative adjectives)" },
        { id: "l1-10b", code: "10B", title: "Five continents in a day (be going to: plans)" },
        { id: "l1-10c", code: "10C", title: "The fortune teller (be going to: predictions)" }
      ]},
      { unit: 11, title: "Unit 11 — Culture, Bucket Lists & Digital Life", lessons: [
        { id: "l1-11a", code: "11A", title: "Culture shock (Adverbs of manner and modifiers)" },
        { id: "l1-11b", code: "11B", title: "Experiences or things? (Verbs + infinitive)" },
        { id: "l1-11c", code: "11C", title: "How smart is your phone? (Definite article: the or no the)" }
      ]},
      { unit: 12, title: "Unit 12 — Movies, Experiences & Review", lessons: [
        { id: "l1-12a", code: "12A", title: "I've seen it ten times! (Present perfect)" },
        { id: "l1-12b", code: "12B", title: "He's been everywhere! (Present perfect vs. simple past)" },
        { id: "l1-12c", code: "12C", title: "The American English File interview (Grammar review)" }
      ]}
    ]
  },
  {
    id: "level2",
    title: "AEF Level 2",
    shortTitle: "Level 2",
    cefr: "A2–B1",
    description: "12 Units (Lessons A, B, C) expanding into intermediate tenses, conditionals, and passive voice.",
    units: [
      { unit: 1, title: "Unit 1 — Relationships & Appearance", lessons: [
        { id: "l2-1a", code: "1A", title: "Where are you from? (Word order in questions)" },
        { id: "l2-1b", code: "1B", title: "Charlotte's choice (Simple present)" },
        { id: "l2-1c", code: "1C", title: "Mr. and Mrs. Clark and Percy (Present continuous)" }
      ]},
      { unit: 2, title: "Unit 2 — Vacations & Storytelling", lessons: [
        { id: "l2-2a", code: "2A", title: "Right place, wrong person (Simple past)" },
        { id: "l2-2b", code: "2B", title: "The story behind the photo (Past continuous)" },
        { id: "l2-2c", code: "2C", title: "One dark October evening (Time sequencers & connectors)" }
      ]},
      { unit: 3, title: "Unit 3 — Airports, Plans & Definitions", lessons: [
        { id: "l2-3a", code: "3A", title: "TripAside (be going to: plans and predictions)" },
        { id: "l2-3b", code: "3B", title: "Put it in your calendar! (Present continuous: future arrangements)" },
        { id: "l2-3c", code: "3C", title: "Word games (Defining relative clauses)" }
      ]},
      { unit: 4, title: "Unit 4 — Housework, Shopping & Weekends", lessons: [
        { id: "l2-4a", code: "4A", title: "Who does what? (Present perfect + yet, already)" },
        { id: "l2-4b", code: "4B", title: "In your cart (Present perfect vs. simple past)" },
        { id: "l2-4c", code: "4C", title: "#greatweekend (something, anything, nothing, etc.)" }
      ]},
      { unit: 5, title: "Unit 5 — Modern Pace, Cities & Health", lessons: [
        { id: "l2-5a", code: "5A", title: "I want it NOW! (Comparative adjectives & adverbs, as...as)" },
        { id: "l2-5b", code: "5B", title: "Twelve lost wallets (Superlatives + ever + present perfect)" },
        { id: "l2-5c", code: "5C", title: "How much is enough? (Quantifiers: too, not enough)" }
      ]},
      { unit: 6, title: "Unit 6 — Optimism, Promises & Dreams", lessons: [
        { id: "l2-6a", code: "6A", title: "Think positive — or negative? (will / won't: predictions)" },
        { id: "l2-6b", code: "6B", title: "I'll always love you (will / won't: decisions, offers, promises)" },
        { id: "l2-6c", code: "6C", title: "The meaning of dreaming (Review of verb forms)" }
      ]},
      { unit: 7, title: "Unit 7 — First Days, Happiness & Languages", lessons: [
        { id: "l2-7a", code: "7A", title: "First day nerves (Uses of the infinitive)" },
        { id: "l2-7b", code: "7B", title: "Happiness is... (Uses of the gerund)" },
        { id: "l2-7c", code: "7C", title: "Could you pass the test? (have to, don't have to, must, must not)" }
      ]},
      { unit: 8, title: "Unit 8 — Advice, Murphy's Law & Literature", lessons: [
        { id: "l2-8a", code: "8A", title: "Should I stay or should I go? (should)" },
        { id: "l2-8b", code: "8B", title: "Murphy's Law (First conditional: if + present, will)" },
        { id: "l2-8c", code: "8C", title: "Who is Vivienne? (Possessive pronouns)" }
      ]},
      { unit: 9, title: "Unit 9 — Hypotheticals, Fears & Biographies", lessons: [
        { id: "l2-9a", code: "9A", title: "Beware of the dog (Second conditional: if + past, would)" },
        { id: "l2-9b", code: "9B", title: "Fearof.net (Present perfect + for and since)" },
        { id: "l2-9c", code: "9C", title: "Scream queens (Present perfect vs. simple past)" }
      ]},
      { unit: 10, title: "Unit 10 — Sports, Habits & Inventions", lessons: [
        { id: "l2-10a", code: "10A", title: "Into the net (Expressing movement)" },
        { id: "l2-10b", code: "10B", title: "Early birds (Word order of phrasal verbs)" },
        { id: "l2-10c", code: "10C", title: "International inventions (The passive)" }
      ]},
      { unit: 11, title: "Unit 11 — School, Indecision & Twins", lessons: [
        { id: "l2-11a", code: "11A", title: "Ask the teacher (used to)" },
        { id: "l2-11b", code: "11B", title: "Help! I can't decide! (might)" },
        { id: "l2-11c", code: "11C", title: "Twinstrangers.net (so, neither + auxiliaries)" }
      ]},
      { unit: 12, title: "Unit 12 — News, Gossip & Quizzes", lessons: [
        { id: "l2-12a", code: "12A", title: "Unbelievable! (Past perfect)" },
        { id: "l2-12b", code: "12B", title: "Think before you speak (Reported speech)" },
        { id: "l2-12c", code: "12C", title: "The American English File quiz (Questions without auxiliaries)" }
      ]}
    ]
  },
  {
    id: "level3",
    title: "AEF Level 3",
    shortTitle: "Level 3",
    cefr: "B1–B1+",
    description: "10 Units (Lessons A & B) transitioning from general English to structured intermediate expression.",
    units: [
      { unit: 1, title: "Unit 1 — Food & Family Dynamics", lessons: [
        { id: "l3-1a", code: "1A", title: "Eating in... and out (Simple present & continuous, action/nonaction)" },
        { id: "l3-1b", code: "1B", title: "Modern families (Future forms: present continuous, be going to, will)" }
      ]},
      { unit: 2, title: "Unit 2 — Money & Life Changes", lessons: [
        { id: "l3-2a", code: "2A", title: "Spending money (Present perfect and simple past)" },
        { id: "l3-2b", code: "2B", title: "Changing lives (Present perfect + for/since, present perfect continuous)" }
      ]},
      { unit: 3, title: "Unit 3 — Transportation & Stereotypes", lessons: [
        { id: "l3-3a", code: "3A", title: "Survive the drive (Choosing between comparatives and superlatives)" },
        { id: "l3-3b", code: "3B", title: "Men, women, and children (Articles: a/an, the, no article)" }
      ]},
      { unit: 4, title: "Unit 4 — Etiquette & Determination", lessons: [
        { id: "l3-4a", code: "4A", title: "Bad manners? (Obligation and prohibition: have to, must, should)" },
        { id: "l3-4b", code: "4B", title: "Yes, I can! (Ability and possibility: can, could, be able to)" }
      ]},
      { unit: 5, title: "Unit 5 — Sports & Relationships", lessons: [
        { id: "l3-5a", code: "5A", title: "Sporting superstitions (Past tenses: simple, continuous, perfect)" },
        { id: "l3-5b", code: "5B", title: "#thewaywemet (Past and present habits and states)" }
      ]},
      { unit: 6, title: "Unit 6 — Cinema & First Impressions", lessons: [
        { id: "l3-6a", code: "6A", title: "Behind the scenes (Passive: all tenses)" },
        { id: "l3-6b", code: "6B", title: "Every picture tells a story (Modals of deduction: might, can't, must)" }
      ]},
      { unit: 7, title: "Unit 7 — Education & Dream Homes", lessons: [
        { id: "l3-7a", code: "7A", title: "Live and learn (First conditional and future time clauses)" },
        { id: "l3-7b", code: "7B", title: "The hotel of Mom and Dad (Second conditional)" }
      ]},
      { unit: 8, title: "Unit 8 — Work & Consumer Rights", lessons: [
        { id: "l3-8a", code: "8A", title: "The right job for you (Choosing between gerunds and infinitives)" },
        { id: "l3-8b", code: "8B", title: "Have a nice day! (Reported speech: sentences and questions)" }
      ]},
      { unit: 9, title: "Unit 9 — Luck & Digital Overload", lessons: [
        { id: "l3-9a", code: "9A", title: "Lucky encounters (Third conditional)" },
        { id: "l3-9b", code: "9B", title: "Digital detox (Quantifiers)" }
      ]},
      { unit: 10, title: "Unit 10 — Icons & Crime", lessons: [
        { id: "l3-10a", code: "10A", title: "Idols and icons (Relative clauses: defining and nondefining)" },
        { id: "l3-10b", code: "10B", title: "And the murderer is... (Tag questions)" }
      ]}
    ]
  },
  {
    id: "level4",
    title: "AEF Level 4",
    shortTitle: "Level 4",
    cefr: "B2",
    description: "10 Units (Lessons A & B) targeting Upper-Intermediate fluency and academic precision.",
    units: [
      { unit: 1, title: "Unit 1 — Interviews & Intuition", lessons: [
        { id: "l4-1a", code: "1A", title: "Questions and answers (Question formation)" },
        { id: "l4-1b", code: "1B", title: "It's a mystery (Auxiliary verbs, the...the... + comparatives)" }
      ]},
      { unit: 2, title: "Unit 2 — Health & Fashion", lessons: [
        { id: "l4-2a", code: "2A", title: "Doctor, doctor! (Present perfect simple and continuous)" },
        { id: "l4-2b", code: "2B", title: "Act your age (Using adjectives as nouns, adjective order)" }
      ]},
      { unit: 3, title: "Unit 3 — Air Travel & Storytelling", lessons: [
        { id: "l4-3a", code: "3A", title: "Fasten your seat belts (Narrative tenses, past perfect continuous)" },
        { id: "l4-3b", code: "3B", title: "A really good ending? (Position of adverbs and adverbial phrases)" }
      ]},
      { unit: 4, title: "Unit 4 — Climate & Risk", lessons: [
        { id: "l4-4a", code: "4A", title: "Stormy weather (Future perfect and future continuous)" },
        { id: "l4-4b", code: "4B", title: "A risky business (Zero and first conditionals, future time clauses)" }
      ]},
      { unit: 5, title: "Unit 5 — Survival & Regrets", lessons: [
        { id: "l4-5a", code: "5A", title: "I'm a survivor (Unreal conditionals)" },
        { id: "l4-5b", code: "5B", title: "Wish you were here (wish for present/future & past regrets)" }
      ]},
      { unit: 6, title: "Unit 6 — Sleep & Music", lessons: [
        { id: "l4-6a", code: "6A", title: "Night night (used to, be used to, get used to)" },
        { id: "l4-6b", code: "6B", title: "Music to my ears (Gerunds and infinitives)" }
      ]},
      { unit: 7, title: "Unit 7 — Arguments & Body Language", lessons: [
        { id: "l4-7a", code: "7A", title: "Let's not argue (Past modals: must have, might have, should have)" },
        { id: "l4-7b", code: "7B", title: "It's all an act (Verbs of the senses)" }
      ]},
      { unit: 8, title: "Unit 8 — Crime & Media Literacy", lessons: [
        { id: "l4-8a", code: "8A", title: "Cutting crime (The passive: all forms, have something done)" },
        { id: "l4-8b", code: "8B", title: "Fake news (Reporting verbs)" }
      ]},
      { unit: 9, title: "Unit 9 — Advertising & Megacities", lessons: [
        { id: "l4-9a", code: "9A", title: "Good business? (Clauses of contrast and purpose)" },
        { id: "l4-9b", code: "9B", title: "Super cities (Uncountable and plural nouns)" }
      ]},
      { unit: 10, title: "Unit 10 — Science & Public Speaking", lessons: [
        { id: "l4-10a", code: "10A", title: "Science fact, science-fiction (Quantifiers: all, every, both, etc.)" },
        { id: "l4-10b", code: "10B", title: "Free speech (Articles)" }
      ]}
    ]
  },
  {
    id: "level5",
    title: "AEF Level 5",
    shortTitle: "Level 5",
    cefr: "C1",
    description: "10 Units (Lessons A & B) mastering Advanced C1 nuance, inversion, and discourse markers.",
    units: [
      { unit: 1, title: "Unit 1 — Careers & Identity", lessons: [
        { id: "l5-1a", code: "1A", title: "We are family (have: lexical and grammatical uses)" },
        { id: "l5-1b", code: "1B", title: "A job for life? (Discourse markers: linkers)" }
      ]},
      { unit: 2, title: "Unit 2 — Language & Childhood Memories", lessons: [
        { id: "l5-2a", code: "2A", title: "Do you remember...? (The past: habitual events and specific incidents)" },
        { id: "l5-2b", code: "2B", title: "On the tip of my tongue (Pronouns)" }
      ]},
      { unit: 3, title: "Unit 3 — Emotions & History", lessons: [
        { id: "l5-3a", code: "3A", title: "A love-hate relationship (get)" },
        { id: "l5-3b", code: "3B", title: "Dramatic license (Discourse markers: adverbs & adverbial expressions)" }
      ]},
      { unit: 4, title: "Unit 4 — Silence & Money", lessons: [
        { id: "l5-4a", code: "4A", title: "An open book (Adding emphasis: inversion)" },
        { id: "l5-4b", code: "4B", title: "The sound of silence (Speculation and deduction)" }
      ]},
      { unit: 5, title: "Unit 5 — Time & Travel", lessons: [
        { id: "l5-5a", code: "5A", title: "No time for anything (Distancing)" },
        { id: "l5-5b", code: "5B", title: "Not for profit? (Unreal uses of past tenses)" }
      ]},
      { unit: 6, title: "Unit 6 — Psychology & Technology", lessons: [
        { id: "l5-6a", code: "6A", title: "Help, I need somebody! (Verb + object + infinitive or gerund)" },
        { id: "l5-6b", code: "6B", title: "Can't give it up (Conditional sentences)" }
      ]},
      { unit: 7, title: "Unit 7 — Ethics & Art", lessons: [
        { id: "l5-7a", code: "7A", title: "As a matter of fact... (Permission, obligation, and necessity)" },
        { id: "l5-7b", code: "7B", title: "A masterpiece? (Perception and sensation)" }
      ]},
      { unit: 8, title: "Unit 8 — Medicine & Alternative Travel", lessons: [
        { id: "l5-8a", code: "8A", title: "The best medicine? (Advanced gerunds and infinitives)" },
        { id: "l5-8b", code: "8B", title: "A 'must-see' attraction (Expressing future plans and arrangements)" }
      ]},
      { unit: 9, title: "Unit 9 — Nature & Gastronomy", lessons: [
        { id: "l5-9a", code: "9A", title: "Pet hates (Ellipsis)" },
        { id: "l5-9b", code: "9B", title: "How to cook, how to eat (Nouns: compound and possessive forms)" }
      ]},
      { unit: 10, title: "Unit 10 — Sports & Perspectives", lessons: [
        { id: "l5-10a", code: "10A", title: "On your marks, get set, go! (Relative clauses)" },
        { id: "l5-10b", code: "10B", title: "No direction home (Adding emphasis: cleft sentences)" }
      ]}
    ]
  },
  {
    id: "ielts",
    title: "IELTS Academic",
    shortTitle: "IELTS",
    cefr: "Band 7.0+",
    description: "Targeted exam strategy, timed skill modules, and full simulated Academic IELTS tests.",
    units: [
      { unit: 1, title: "Module 1 — Academic Reading", lessons: [
        { id: "ie-r1", code: "R1", title: "Skimming, Scanning & True / False / Not Given" },
        { id: "ie-r2", code: "R2", title: "Matching Headings, Features & Information" },
        { id: "ie-r3", code: "R3", title: "Summary Completion, Multiple Choice & Timed 60-Min Drill" }
      ]},
      { unit: 2, title: "Module 2 — Academic Writing Task 1", lessons: [
        { id: "ie-w1a", code: "W1A", title: "Line Graphs, Bar Charts & Trend Vocabulary" },
        { id: "ie-w1b", code: "W1B", title: "Pie Charts, Tables & Data Comparisons" },
        { id: "ie-w1c", code: "W1C", title: "Process Diagrams & Map Comparisons" }
      ]},
      { unit: 3, title: "Module 3 — Academic Writing Task 2", lessons: [
        { id: "ie-w2a", code: "W2A", title: "Opinion & Discussion Essays (Thesis & Cohesion)" },
        { id: "ie-w2b", code: "W2B", title: "Problem/Solution & Advantages/Disadvantages Essays" },
        { id: "ie-w2c", code: "W2C", title: "Band 7.5+ Lexical Resource, Complex Structures & Proofreading" }
      ]},
      { unit: 4, title: "Module 4 — Listening Practice", lessons: [
        { id: "ie-l1", code: "L1", title: "Parts 1 & 2: Form Completion, Maps & Distractors" },
        { id: "ie-l2", code: "L2", title: "Parts 3 & 4: Academic Discussions & Lecture Note-Taking" }
      ]},
      { unit: 5, title: "Module 5 — Speaking Parts 1–3", lessons: [
        { id: "ie-s1", code: "S1", title: "Part 1: Fluency, Natural Extensions & Everyday Topics" },
        { id: "ie-s2", code: "S2", title: "Part 2: 2-Minute Cue Card Structuring & Storytelling" },
        { id: "ie-s3", code: "S3", title: "Part 3: Abstract Analysis, Hedging & Opinion Justification" }
      ]},
      { unit: 6, title: "Module 6 — Full Mock Tests (Cambridge IELTS)", lessons: [
        { id: "ie-m1", code: "Mock 1", title: "Full Timed Simulation #1 + Error Log Review" },
        { id: "ie-m2", code: "Mock 2", title: "Full Timed Simulation #2 + Writing Self-Audit" },
        { id: "ie-m3", code: "Mock 3", title: "Full Timed Simulation #3 + Speaking Recording Review" },
        { id: "ie-m4", code: "Mock 4", title: "Final Dress Rehearsal Simulation #4 (Target Band Check)" }
      ]}
    ]
  }
];