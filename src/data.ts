/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GrammarRule {
  type: 'polarity' | 'special' | 'verbs' | 'have';
  rule: string;
  condition: string;
  example: string;
  explanation: string;
}

export const GRAMMAR_RULES: GrammarRule[] = [
  // Rule A: Polarity
  { 
    type: 'polarity', 
    rule: 'Positive → Negative', 
    condition: 'Bejahter Hauptsatz', 
    example: "You're having a hard time, aren't you?",
    explanation: 'Bei bejahten Aussagen ist die Bestätigungsfrage verneint.'
  },
  { 
    type: 'polarity', 
    rule: 'Negative → Positive', 
    condition: 'Verneinter Hauptsatz', 
    example: "Jay isn't going to watch a match live, is he?",
    explanation: 'Bei verneinten Aussagen ist die Bestätigungsfrage bejaht.'
  },
  // Rule B: be, can, and "I am"
  { 
    type: 'verbs', 
    rule: 'be / can', 
    condition: 'Form von "be" oder "can"', 
    example: "Luke is an Arsenal fan, isn't he?",
    explanation: 'Formen von "be" oder "can" werden direkt übernommen.'
  },
  { 
    type: 'special', 
    rule: 'The "I am" catch', 
    condition: '1. Person Singular (am)', 
    example: "I'm late for football practice, aren't I?",
    explanation: 'Besonderheit: In der Bestätigungsfrage wird "aren\'t I" verwendet.'
  },
  // Rule C: Full verbs (do-form)
  { 
    type: 'verbs', 
    rule: 'Full Verbs', 
    condition: 'Kein Hilfsverb vorhanden', 
    example: "Luke knows a lot about football, doesn't he?",
    explanation: 'Bei Vollverben (knows, talked) nutzt man eine Form von "do" (do, does, did).'
  },
  // Rule D: have cases
  { 
    type: 'have', 
    rule: 'have as Full Verb', 
    condition: 'have = Vollverb', 
    example: "The team had a lot of bad luck, didn't they?",
    explanation: 'Wenn "have" allein steht, nutzt man "do/did".'
  },
  { 
    type: 'have', 
    rule: 'have as Auxiliary', 
    condition: 'have = Hilfsverb', 
    example: "They've just had a bad day, haven't they?",
    explanation: 'In zusammengesetzten Zeiten (Perfect) wird "have" übernommen.'
  }
];

export interface PracticeSentence {
  id: number;
  textBefore: string;
  options: string[];
  correct: string;
  textAfter: string;
  hint: string;
}

export const PRACTICE_SENTENCES: PracticeSentence[] = [
  // "Test Yourself" from Image 2
  {
    id: 1,
    textBefore: "Olivia: Miss Brown played an interesting song in class today,",
    options: ["didn't she", "wasn't she", "hasn't she"],
    correct: "didn't she",
    textAfter: "?",
    hint: "Simple Past (played) ohne Hilfsverb -> didn't. Miss Brown -> she."
  },
  {
    id: 2,
    textBefore: "Holly: Its title was 'Life before media technology',",
    options: ["isn't it", "wasn't it", "doesn't it"],
    correct: "wasn't it",
    textAfter: "?",
    hint: "Hauptsatz mit 'was' (be) -> was in Tag übernehmen. Title -> it."
  },
  {
    id: 3,
    textBefore: "Jay: Yes, and it's a really cool song,",
    options: ["isn't it", "hasn't it", "is it"],
    correct: "isn't it",
    textAfter: "?",
    hint: "it's = it is. Bejahter Hauptsatz -> verneinter Tag."
  },
  {
    id: 4,
    textBefore: "Luke: We're going to work on our media project this afternoon,",
    options: ["are we", "aren't we", "don't we"],
    correct: "aren't we",
    textAfter: "?",
    hint: "Present Progressive (we are going) -> Hilfsverb 'are' übernehmen + Polung ändern."
  },
  {
    id: 5,
    textBefore: "Luke: With Jamie and Irina it's always very noisy at our house,",
    options: ["isn't it", "doesn't it", "is it"],
    correct: "isn't it",
    textAfter: "?",
    hint: "it's = it is. Hauptsatz bejaht -> Tag verneint."
  },
  {
    id: 6,
    textBefore: "Luke: I'm not sure. We haven't worked on this kind of project before,",
    options: ["have we", "haven't we", "do we"],
    correct: "have we",
    textAfter: "?",
    hint: "Present Perfect (haven't worked). Hilfsverb ist 'haven't' -> Polung ändern zu 'have'."
  },
  {
    id: 7,
    textBefore: "Luke: So we don't really know how long it's going to take us,",
    options: ["do we", "don't we", "aren't we"],
    correct: "do we",
    textAfter: "?",
    hint: "Hauptsatz verneint (don't know) -> Tag bejaht (do)."
  },
  {
    id: 8,
    textBefore: "Dave: That's right. But you've already collected some ideas,",
    options: ["haven't you", "have you", "don't you"],
    correct: "haven't you",
    textAfter: "?",
    hint: "you've = you have. Present Perfect -> have übernehmen + Polung ändern."
  },
  // Extra sentences
  {
    id: 9,
    textBefore: "I'm late, ",
    options: ["aren't I", "amn't I", "am I"],
    correct: "aren't I",
    textAfter: "?",
    hint: "Spezialfall: 'I am' wird zu 'aren't I'."
  },
  {
    id: 10,
    textBefore: "Jay can play football, ",
    options: ["can't he", "doesn't he", "is he"],
    correct: "can't he",
    textAfter: "?",
    hint: "Modalverb 'can' wird übernommen + Polung geändert. Jay -> he."
  },
  {
    id: 11,
    textBefore: "You don't like Arsenal, ",
    options: ["do you", "don't you", "are you"],
    correct: "do you",
    textAfter: "?",
    hint: "Verneinter Hauptsatz mit 'don't' -> bejahter Tag 'do'."
  },
  {
    id: 12,
    textBefore: "They had a test yesterday, ",
    options: ["did they", "didn't they", "hadn't they"],
    correct: "didn't they",
    textAfter: "?",
    hint: "'had' ist hier Vollverb (Besitz/Erlebnis) -> Simple Past Form von 'do' nutzen."
  },
  {
    id: 13,
    textBefore: "Luke's never been to London, ",
    options: ["has he", "isn't he", "hasn't he"],
    correct: "has he",
    textAfter: "?",
    hint: "Luke's = Luke has (Present Perfect) + 'never' (verneint) -> bejahter Tag 'has'."
  },
  {
    id: 14,
    textBefore: "She's a great teacher, ",
    options: ["isn't she", "hasn't she", "doesn't she"],
    correct: "isn't she",
    textAfter: "?",
    hint: "She's = She is. Bejahter Hauptsatz -> verneinter Tag 'isn't'."
  },
  {
    id: 15,
    textBefore: "You often have parties, ",
    options: ["don't you", "haven't you", "aren't you"],
    correct: "don't you",
    textAfter: "?",
    hint: "'have' ist Vollverb im Simple Present -> don't."
  },
  {
    id: 16,
    textBefore: "We've finished our homework, ",
    options: ["haven't we", "have we", "don't we"],
    correct: "haven't we",
    textAfter: "?",
    hint: "Present Perfect 'we have finished' -> haven't we."
  },
  {
    id: 17,
    textBefore: "The bus wasn't on time, ",
    options: ["was it", "wasn't it", "did it"],
    correct: "was it",
    textAfter: "?",
    hint: "Hauptsatz verneint mit 'wasn't'. Bus -> it."
  },
  {
    id: 18,
    textBefore: "They can't speak German, ",
    options: ["can they", "can't they", "do they"],
    correct: "can they",
    textAfter: "?",
    hint: "Modalverb 'can't' -> can."
  },
  {
    id: 19,
    textBefore: "Your parents like football, ",
    options: ["don't they", "do they", "aren't they"],
    correct: "don't they",
    textAfter: "?",
    hint: "Simple Present 'like' (Vollverb) -> don't. Parents -> they."
  },
  {
    id: 20,
    textBefore: "It's raining, ",
    options: ["isn't it", "is it", "doesn't it"],
    correct: "isn't it",
    textAfter: "?",
    hint: "It is raining -> isn't it."
  }
];

export const VOCABULARY = [
  { word: "question tags", translation: "Bestätigungsfragen" },
  { word: "auxiliary verb", translation: "Hilfsverb" },
  { word: "full verb", translation: "Vollverb" },
  { word: "statement", translation: "Aussage / Aussagesatz" },
  { word: "personal pronoun", translation: "Personalpronomen" },
  { word: "polarity", translation: "Polung (positiv/negativ)" },
  { word: "confirm", translation: "bestätigen" },
  { word: "intonation", translation: "Satzmelodie / Betonung" },
  { word: "upset", translation: "aufgeregt / bestürzt" },
  { word: "pitch", translation: "Spielfeld" },
  { word: "fan", translation: "Fan / Anhänger" },
];
