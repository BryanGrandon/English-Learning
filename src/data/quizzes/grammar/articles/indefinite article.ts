import type { Quiz } from '@features/quiz/types/quiz'

export const indefiniteArticleQuiz: Quiz = {
  lessonKey: 'indefinite-article',
  title: 'Indefinite Articles Quiz',
  description: 'Test your knowledge of the indefinite articles a and an.',
  questions: [
    {
      id: 'q1',
      type: 'multiple-choice',
      question: 'When do we use the indefinite articles "a" and "an"?',
      options: [
        { id: 'a', text: 'Before plural nouns.' },
        { id: 'b', text: 'Before singular countable nouns.' },
        { id: 'c', text: 'Before uncountable nouns.' },
      ],
      correctAnswer: 'b',
      explanation: 'We use a and an before singular countable nouns when we talk about something non-specific.',
    },
    {
      id: 'q2',
      type: 'multiple-choice',
      question: 'Which article completes the sentence? "She has ___ apple."',
      options: [
        { id: 'a', text: 'A' },
        { id: 'b', text: 'An' },
        { id: 'c', text: 'The' },
      ],
      correctAnswer: 'b',
      explanation: 'We use an before words that begin with a vowel sound. Apple begins with a vowel sound.',
    },
    {
      id: 'q3',
      type: 'multiple-choice',
      question: 'Choose the correct article: "He is ___ teacher."',
      options: [
        { id: 'a', text: 'An' },
        { id: 'b', text: 'The' },
        { id: 'c', text: 'A' },
      ],
      correctAnswer: 'c',
      explanation: 'We use a before words that begin with a consonant sound. Teacher begins with a consonant sound.',
    },
    {
      id: 'q4',
      type: 'multiple-choice',
      question: 'Which sentence uses the indefinite article correctly?',
      options: [
        { id: 'a', text: 'I need an umbrella.' },
        { id: 'b', text: 'I need a umbrella.' },
        { id: 'c', text: 'I need an books.' },
      ],
      correctAnswer: 'a',
      explanation:
        'Umbrella begins with a vowel sound, so we use an. Indefinite articles are used with singular countable nouns.',
    },
    {
      id: 'q5',
      type: 'multiple-choice',
      question: 'Which sentence is correct?',
      options: [
        { id: 'a', text: 'She wants an university.' },
        { id: 'b', text: 'She wants a university.' },
        { id: 'c', text: 'She wants a water.' },
      ],
      correctAnswer: 'b',
      explanation:
        'University begins with a /juː/ consonant sound, so we use a. Water is generally uncountable, so we do not use a directly before it.',
    },
    {
      id: 'q6',
      type: 'multiple-choice',
      question: 'Which article completes the sentence? "He eats ___ orange every day."',
      options: [
        { id: 'a', text: 'A' },
        { id: 'b', text: 'An' },
        { id: 'c', text: 'No article' },
      ],
      correctAnswer: 'b',
      explanation: 'Orange begins with a vowel sound, so we use an.',
    },
    {
      id: 'q7',
      type: 'multiple-choice',
      question: 'Which word takes the article "a"?',
      options: [
        { id: 'a', text: 'Elephant' },
        { id: 'b', text: 'Hour' },
        { id: 'c', text: 'Uniform' },
      ],
      correctAnswer: 'c',
      explanation:
        'Uniform begins with a /juː/ consonant sound, so we use a. Elephant and hour begin with vowel sounds.',
    },
    {
      id: 'q8',
      type: 'multiple-choice',
      question: 'Choose the correct article: "My father is ___ engineer."',
      options: [
        { id: 'a', text: 'A' },
        { id: 'b', text: 'An' },
        { id: 'c', text: 'The' },
      ],
      correctAnswer: 'b',
      explanation: 'Engineer begins with a vowel sound, so we use an.',
    },
    {
      id: 'q9',
      type: 'multiple-choice',
      question: 'Which sentence is grammatically correct?',
      options: [
        { id: 'a', text: 'She has an cat.' },
        { id: 'b', text: 'He bought a new car.' },
        { id: 'c', text: 'I need a eggs.' },
      ],
      correctAnswer: 'b',
      explanation: 'Car begins with a consonant sound, so we use a. The noun is singular and countable.',
    },
    {
      id: 'q10',
      type: 'multiple-choice',
      question: 'Which sentence uses "an" correctly?',
      options: [
        { id: 'a', text: 'He is an honest man.' },
        { id: 'b', text: 'She has an dog.' },
        { id: 'c', text: 'I bought an book.' },
      ],
      correctAnswer: 'a',
      explanation: 'The h in honest is silent, so the word begins with a vowel sound. We use an.',
    },
  ],
}
