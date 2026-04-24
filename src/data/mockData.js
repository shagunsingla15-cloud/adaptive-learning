// ─── STUDENTS ───────────────────────────────────────────────────────────────
export const STUDENTS = [
  {
    id: 1, name: 'Aisha Khan', email: 'aisha@learn.edu', password: 'password123',
    avatar: 'AK', color: '#6366f1', grade: 7, disability: 'dyslexia',
    speed: 'slow', style: 'visual', points: 840, level: 5, streak: 12,
    progress: { math: 72, reading: 58, science: 85, social: 67 },
    completed: ['L1', 'L2', 'L3', 'L5', 'L7'],
    badges: ['first_step', 'week_streak', 'quiz_ace', 'visual_learner', 'math_star'],
    weeklyActivity: [20, 35, 50, 30, 45, 60, 40],
    monthlyProgress: [45, 52, 61, 72],
  },
  {
    id: 2, name: 'Ravi Sharma', email: 'ravi@learn.edu', password: 'password123',
    avatar: 'RS', color: '#10b981', grade: 8, disability: 'ADHD',
    speed: 'fast', style: 'interactive', points: 1240, level: 8, streak: 5,
    progress: { math: 88, reading: 74, science: 91, social: 80 },
    completed: ['L1', 'L2', 'L3', 'L4', 'L5', 'L6', 'L7', 'L8'],
    badges: ['first_step', 'week_streak', 'quiz_ace', 'speed_reader', 'science_star', 'perfect_week'],
    weeklyActivity: [60, 70, 80, 55, 90, 75, 85],
    monthlyProgress: [60, 72, 85, 91],
  },
  {
    id: 3, name: 'Priya Patel', email: 'priya@learn.edu', password: 'password123',
    avatar: 'PP', color: '#f59e0b', grade: 6, disability: 'visual_impairment',
    speed: 'medium', style: 'audio', points: 620, level: 4, streak: 3,
    progress: { math: 65, reading: 80, science: 70, social: 75 },
    completed: ['L1', 'L2', 'L4', 'L6'],
    badges: ['first_step', 'audio_master'],
    weeklyActivity: [30, 40, 20, 50, 35, 45, 30],
    monthlyProgress: [40, 55, 62, 75],
  },
]

// ─── TEACHERS ────────────────────────────────────────────────────────────────
export const TEACHERS = [
  {
    id: 100, name: 'Dr. Meera Singh', email: 'teacher@learn.edu', password: 'teacher123',
    avatar: 'MS', color: '#8b5cf6', subject: 'All Subjects',
  },
]

// ─── LESSONS ─────────────────────────────────────────────────────────────────
export const LESSONS = [
  {
    id: 'L1', title: 'Numbers & Patterns', subject: 'Math', format: 'visual',
    difficulty: 'easy', icon: '🔢', bgColor: '#eef2ff', duration: 20, points: 50,
    tags: ['visual', 'beginner'],
    desc: 'Explore number patterns through colorful visual charts and interactive exercises.',
    content: `Numbers are everywhere around us! In this lesson, we will explore fascinating patterns that numbers make.

Visual learners will love our colorful charts showing multiplication patterns, Fibonacci sequences, and geometric progressions. We start with simple counting patterns, then move to skip counting, and finally explore magical sequences found in nature.

Key concepts:
• Counting patterns (2s, 5s, 10s)
• Fibonacci sequence: 1, 1, 2, 3, 5, 8, 13...
• Even and odd number patterns
• Number pyramids and triangles

Remember: Patterns are the language of mathematics. Once you see them, math becomes much easier!`,
    tip: 'Try drawing the patterns on paper — visual representation helps with dyslexia!',
  },
  {
    id: 'L2', title: 'Reading Comprehension', subject: 'Reading', format: 'audio',
    difficulty: 'easy', icon: '📖', bgColor: '#ecfdf5', duration: 25, points: 60,
    tags: ['audio', 'text'],
    desc: 'Build reading skills with text-to-speech support and guided comprehension.',
    content: `Reading is a superpower! This lesson uses audio support to help you understand stories better.

We have short, engaging passages with questions that help you practice finding the main idea, understanding characters, and making inferences.

Strategies we use:
• Read-aloud with highlighted text
• Chunking: breaking text into small parts
• Visualizing: picture what you read
• Connecting: relate story to your own life
• Questioning: ask "why" and "how"

Tip: If a word is hard, use the text-to-speech button — hearing words helps your brain recognize them faster!`,
    tip: 'Use the 🔊 Read Aloud button — hearing and reading together strengthens comprehension!',
  },
  {
    id: 'L3', title: 'Solar System', subject: 'Science', format: 'interactive',
    difficulty: 'medium', icon: '🪐', bgColor: '#f0fdfa', duration: 30, points: 80,
    tags: ['interactive', 'visual'],
    desc: 'Explore planets with interactive diagrams and fun quizzes.',
    content: `Journey through our Solar System! Explore 8 amazing planets, the Sun, moons, and asteroids.

Our Solar System:
☀️ Sun — the star at the center
🌍 Earth — our home, 3rd from the Sun
♂️ Mars — the red planet, 4th from the Sun
♃ Jupiter — largest planet, 5th from the Sun
♄ Saturn — famous for its rings, 6th from the Sun

Fun facts:
• Jupiter has 95 known moons!
• Saturn's rings are made of ice and rock
• A day on Venus is longer than its year
• Mars has the tallest volcano in the solar system

Each planet has unique characteristics — size, distance, atmosphere, and possible life.`,
    tip: 'Use the interactive diagram to click each planet — interactive learning helps ADHD students stay engaged!',
  },
  {
    id: 'L4', title: 'Creative Writing', subject: 'Reading', format: 'text',
    difficulty: 'easy', icon: '✍️', bgColor: '#fef9ee', duration: 20, points: 55,
    tags: ['text', 'creative'],
    desc: 'Express yourself through guided creative writing with voice input support.',
    content: `Stories begin with imagination! This lesson guides you through the elements of creative writing.

The 5 Elements of a Story:
1. Characters — Who is in your story?
2. Setting — Where and when does it happen?
3. Plot — What happens? (Beginning, Middle, End)
4. Conflict — What problem needs solving?
5. Theme — What message does your story carry?

Writing prompts to try:
• "One day I discovered I could..."
• "The old house at the end of the street..."
• "My best day ever began when..."

Remember: There is no wrong answer in creative writing. Your imagination is your superpower!`,
    tip: 'Use voice input if typing is difficult — speak your story and we will write it for you!',
  },
  {
    id: 'L5', title: 'Fractions & Decimals', subject: 'Math', format: 'visual',
    difficulty: 'medium', icon: '🍕', bgColor: '#eef2ff', duration: 35, points: 90,
    tags: ['visual', 'math'],
    desc: 'Learn fractions using pizza slices, pie charts, and real-world examples.',
    content: `Fractions made delicious! Using pizza slices and pie charts, we make fractions easy to understand.

What is a fraction?
A fraction represents a PART of a WHOLE.
🍕 Pizza with 8 slices: eat 3 slices = 3/8

Key concepts:
• Numerator (top) = how many parts you have
• Denominator (bottom) = total number of parts
• 1/2 = 2/4 = 4/8 = 0.5 (all equal!)

Converting fractions to decimals:
• 1/2 = 0.5
• 1/4 = 0.25
• 3/4 = 0.75
• 1/10 = 0.1

Real-world fractions:
Half an hour = 30 minutes, Quarter past = 15 minutes`,
    tip: 'Visual pizza diagrams make fractions concrete — perfect for visual learners!',
  },
  {
    id: 'L6', title: 'Weather & Climate', subject: 'Science', format: 'interactive',
    difficulty: 'medium', icon: '🌦️', bgColor: '#f0fdfa', duration: 28, points: 75,
    tags: ['interactive', 'science'],
    desc: 'Understand weather patterns with animated diagrams and prediction games.',
    content: `What makes weather happen? Explore the water cycle, cloud formations, and climate zones.

The Water Cycle:
1. Evaporation — Sun heats water, it turns to vapor
2. Condensation — Vapor cools, forms clouds
3. Precipitation — Water falls as rain or snow
4. Collection — Water gathers in rivers and oceans

Types of clouds:
☁️ Cumulus — fluffy, fair weather
🌧️ Nimbus — dark, brings rain
🌫️ Stratus — low, grey layers
❄️ Cirrus — high, wispy ice crystals

Climate vs Weather:
Weather = what's happening TODAY
Climate = what usually happens over many years`,
    tip: 'Interactive animations help all learning styles — especially great for ADHD and visual learners!',
  },
  {
    id: 'L7', title: 'World Geography', subject: 'Social', format: 'visual',
    difficulty: 'hard', icon: '🗺️', bgColor: '#fff9eb', duration: 40, points: 100,
    tags: ['visual', 'geography'],
    desc: 'Discover continents, countries, and cultures through visual maps.',
    content: `Our world is amazing and diverse! This lesson covers all 7 continents and major countries.

The 7 Continents:
🌎 North America — 23 countries, includes USA, Canada, Mexico
🌎 South America — 12 countries, includes Brazil, Argentina
🌍 Europe — 44 countries, includes UK, France, Germany
🌍 Africa — 54 countries, most diverse continent
🌏 Asia — 48 countries, most populous continent
🌏 Australia/Oceania — includes Australia, New Zealand
❄️ Antarctica — no countries, only research stations

India facts:
• 7th largest country by area
• 1.4 billion+ people
• 22 official languages
• Capital: New Delhi`,
    tip: 'Color-coded maps help with visual impairment — high contrast mode recommended!',
  },
  {
    id: 'L8', title: 'Advanced Algebra', subject: 'Math', format: 'text',
    difficulty: 'hard', icon: '📐', bgColor: '#eef2ff', duration: 45, points: 120,
    tags: ['math', 'advanced'],
    desc: 'Master algebraic equations and functions through step-by-step guides.',
    content: `Ready for a challenge? Algebra uses letters to represent unknown numbers!

Core concepts:
• Variable — a letter (x, y, n) that represents an unknown number
• Expression — 3x + 5 (no equals sign)
• Equation — 3x + 5 = 14 (has equals sign)
• Solving — finding the value of the variable

Step-by-step: Solve 3x + 5 = 14
1. Subtract 5 from both sides: 3x = 9
2. Divide both sides by 3: x = 3
3. Check: 3(3) + 5 = 14 ✓

Real-world algebra:
"You have ₹100. Each pencil costs ₹12. How many can you buy?"
→ 12x ≤ 100 → x ≤ 8.33 → Answer: 8 pencils`,
    tip: 'Step-by-step breakdown helps students with dyscalculia and ADHD follow complex problems!',
  },
]

// ─── QUIZZES ─────────────────────────────────────────────────────────────────
export const QUIZZES = [
  {
    lessonId: 'L1', title: 'Numbers & Patterns Quiz',
    questions: [
      { q: 'What is 7 × 8?', opts: ['48', '54', '56', '64'], ans: 2, diff: 'easy' },
      { q: 'What comes next: 2, 4, 8, 16, __?', opts: ['24', '28', '30', '32'], ans: 3, diff: 'easy' },
      { q: 'Which is a prime number?', opts: ['9', '15', '17', '21'], ans: 2, diff: 'medium' },
      { q: 'If 3x = 21, what is x?', opts: ['5', '6', '7', '8'], ans: 2, diff: 'hard' },
    ],
  },
  {
    lessonId: 'L3', title: 'Solar System Quiz',
    questions: [
      { q: 'Which planet is closest to the Sun?', opts: ['Venus', 'Mercury', 'Mars', 'Earth'], ans: 1, diff: 'easy' },
      { q: 'How many planets are in our Solar System?', opts: ['7', '8', '9', '10'], ans: 1, diff: 'easy' },
      { q: 'Which planet has the most moons?', opts: ['Jupiter', 'Saturn', 'Uranus', 'Neptune'], ans: 1, diff: 'medium' },
      { q: 'What is the largest planet?', opts: ['Saturn', 'Neptune', 'Jupiter', 'Uranus'], ans: 2, diff: 'medium' },
    ],
  },
  {
    lessonId: 'L5', title: 'Fractions Quiz',
    questions: [
      { q: 'What is 1/2 as a decimal?', opts: ['0.1', '0.2', '0.5', '1.2'], ans: 2, diff: 'easy' },
      { q: 'Which fraction is bigger: 3/4 or 2/3?', opts: ['2/3', '3/4', 'They are equal', 'Cannot tell'], ans: 1, diff: 'medium' },
      { q: '3/5 + 1/5 = ?', opts: ['4/5', '4/10', '3/10', '6/5'], ans: 0, diff: 'easy' },
      { q: 'What is 0.75 as a fraction?', opts: ['1/4', '7/10', '3/4', '5/8'], ans: 2, diff: 'hard' },
    ],
  },
]

// ─── BADGES ──────────────────────────────────────────────────────────────────
export const BADGES = {
  first_step:     { name: 'First Step',     icon: '👣', desc: 'Completed your first lesson', color: 'bg-blue-50 text-blue-700' },
  week_streak:    { name: 'Week Streak',    icon: '🔥', desc: '7 days in a row', color: 'bg-orange-50 text-orange-700' },
  quiz_ace:       { name: 'Quiz Ace',       icon: '🎯', desc: 'Perfect quiz score', color: 'bg-purple-50 text-purple-700' },
  visual_learner: { name: 'Visual Star',    icon: '👁️', desc: 'Mastered visual lessons', color: 'bg-indigo-50 text-indigo-700' },
  math_star:      { name: 'Math Star',      icon: '⭐', desc: 'Excellence in math', color: 'bg-yellow-50 text-yellow-700' },
  speed_reader:   { name: 'Speed Reader',   icon: '⚡', desc: '3 lessons in one day', color: 'bg-amber-50 text-amber-700' },
  science_star:   { name: 'Science Star',   icon: '🔬', desc: 'Excellence in science', color: 'bg-teal-50 text-teal-700' },
  perfect_week:   { name: 'Perfect Week',   icon: '🏆', desc: 'All tasks done in a week', color: 'bg-emerald-50 text-emerald-700' },
  audio_master:   { name: 'Audio Master',   icon: '🎧', desc: 'Mastered audio lessons', color: 'bg-pink-50 text-pink-700' },
  explorer:       { name: 'Explorer',       icon: '🗺️', desc: 'Tried all 4 subjects', color: 'bg-green-50 text-green-700' },
}

// ─── AI REPLIES ──────────────────────────────────────────────────────────────
export const AI_REPLIES = {
  math: [
    "Great math question! Let's break it down step by step. First, identify what you know, then apply the right operation. For multiplication, think of it as repeated addition! 🔢",
    "Math becomes easier when you visualize it. Try drawing a picture or using real objects. For fractions, imagine slicing a pizza! 🍕",
    "Practice makes perfect with math. Try 5 problems a day — your brain builds new pathways each time you practice! 📈",
  ],
  reading: [
    "For better comprehension, read each paragraph twice — once quickly for the idea, once slowly for details. Then ask: What? Who? Why? 📚",
    "If a word is hard, try the text-to-speech button! Hearing words while you read them strengthens your brain's recognition much faster. 🔊",
    "Connect what you read to your own life. Ask: 'Does this remind me of anything I've experienced?' This makes memories stick! 💡",
  ],
  science: [
    "Science is all about asking 'Why?' and 'How?' Never stop being curious! Every experiment — even a failed one — teaches something new. 🔬",
    "Try visualizing science at the tiny level — imagine atoms and molecules bouncing around. It makes abstract concepts feel real! ⚛️",
    "Real science is happening around you right now! The next time it rains, think about the water cycle we studied. Look for science everywhere. 🌧️",
  ],
  help: [
    "I'm here to help! You can ask me to explain any lesson, give you practice questions, or just chat. Learning together is always better! 😊",
    "Don't worry if something is confusing — confusion is the first step to understanding. Every expert was once a beginner! 💪",
    "Take your time. Learning at your own pace is perfectly fine. What topic would you like to revisit or explore today?",
  ],
  default: [
    "That's a great question! Let me think about that with you. Learning is a journey, and every question brings you closer to understanding. 🌟",
    "I love your curiosity! The best learners always ask questions. Keep asking — it's how all the great scientists and thinkers got started! 🚀",
    "You're doing amazing! Remember: every day you learn something new, your brain gets stronger. What shall we explore today? 🧠",
  ],
}

// ─── HELPERS ─────────────────────────────────────────────────────────────────
export function getRecommendedLessons(student) {
  const styleMatch = (l) => l.format === student.style || l.tags.includes(student.style)
  const diffMatch = (l) => {
    if (student.speed === 'slow') return l.difficulty === 'easy'
    if (student.speed === 'fast') return l.difficulty !== 'easy'
    return l.difficulty !== 'hard'
  }
  const notDone = (l) => !student.completed.includes(l.id)
  const scored = LESSONS.map(l => ({
    l,
    score: (styleMatch(l) ? 3 : 0) + (diffMatch(l) ? 2 : 0) + (notDone(l) ? 4 : 0),
  }))
  return scored.sort((a, b) => b.score - a.score).map(x => x.l)
}

export function getDiffColor(d) {
  return d === 'easy' ? 'badge-green' : d === 'medium' ? 'badge-amber' : 'badge-red'
}

export function capitalize(s) {
  if (!s) return ''
  return s.charAt(0).toUpperCase() + s.slice(1).replace(/_/g, ' ')
}

export function subjectKey(subj) {
  const m = { Math: 'math', Reading: 'reading', Science: 'science', Social: 'social' }
  return m[subj] || 'math'
}

export function getAIReply(msg) {
  const m = msg.toLowerCase()
  if (m.includes('math') || m.includes('number') || m.includes('fraction') || m.includes('algebra'))
    return AI_REPLIES.math[Math.floor(Math.random() * 3)]
  if (m.includes('read') || m.includes('word') || m.includes('book') || m.includes('writing'))
    return AI_REPLIES.reading[Math.floor(Math.random() * 3)]
  if (m.includes('science') || m.includes('planet') || m.includes('solar') || m.includes('weather'))
    return AI_REPLIES.science[Math.floor(Math.random() * 3)]
  if (m.includes('help') || m.includes('stuck') || m.includes('confused') || m.includes('understand'))
    return AI_REPLIES.help[Math.floor(Math.random() * 3)]
  return AI_REPLIES.default[Math.floor(Math.random() * 3)]
}
