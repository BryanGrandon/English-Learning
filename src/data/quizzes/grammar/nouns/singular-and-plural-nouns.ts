import type { Quiz } from '@features/quiz/types/quiz'

export const singularAndPluralNounsQuiz: Quiz = {
  lessonKey: 'singular-and-plural-nouns',
  title: 'Singular and Plural Nouns Quiz',
  description: 'Test your knowledge of singular and plural nouns.',
  questions: [
    {
      id: 'q1',
      type: 'multiple-choice',
      question: 'What is a singular noun?',
      options: [
        { id: 'a', text: 'A noun that names more than one person or thing.' },
        { id: 'b', text: 'A noun that names one person, place, thing, or animal.' },
        { id: 'c', text: 'A noun that names only animals.' },
      ],
      correctAnswer: 'b',
      explanation: 'A singular noun names one person, place, thing, or animal.',
    },
    {
      id: 'q2',
      type: 'multiple-choice',
      question: 'What is the plural form of "book"?',
      options: [
        { id: 'a', text: 'Bookes' },
        { id: 'b', text: 'Books' },
        { id: 'c', text: 'Bookies' },
      ],
      correctAnswer: 'b',
      explanation: 'Most nouns form their plural by adding -s. Book becomes books.',
    },
    {
      id: 'q3',
      type: 'multiple-choice',
      question: 'Which noun has an irregular plural form?',
      options: [
        { id: 'a', text: 'Car → Cars' },
        { id: 'b', text: 'Apple → Apples' },
        { id: 'c', text: 'Child → Children' },
      ],
      correctAnswer: 'c',
      explanation: 'Child has an irregular plural form. Its plural is children, not childs.',
    },
    {
      id: 'q4',
      type: 'multiple-choice',
      question: 'What is the correct plural form of "box"?',
      options: [
        { id: 'a', text: 'Boxs' },
        { id: 'b', text: 'Boxes' },
        { id: 'c', text: 'Boxies' },
      ],
      correctAnswer: 'b',
      explanation: 'Nouns ending in -x usually form their plural by adding -es. Box becomes boxes.',
    },
    {
      id: 'q5',
      type: 'multiple-choice',
      question: 'Choose the correct sentence.',
      options: [
        { id: 'a', text: 'There are three dogs in the garden.' },
        { id: 'b', text: 'There are three dog in the garden.' },
        { id: 'c', text: 'There is three dogs in the garden.' },
      ],
      correctAnswer: 'a',
      explanation:
        'Three indicates more than one dog, so the plural form dogs is needed. Are agrees with the plural subject.',
    },
    {
      id: 'q6',
      type: 'multiple-choice',
      question: 'What is the plural form of "baby"?',
      options: [
        { id: 'a', text: 'Babys' },
        { id: 'b', text: 'Babyes' },
        { id: 'c', text: 'Babies' },
      ],
      correctAnswer: 'c',
      explanation: 'When a noun ends in a consonant + y, we change y to -ies. Baby becomes babies.',
    },
    {
      id: 'q7',
      type: 'multiple-choice',
      question: 'Which word is singular?',
      options: [
        { id: 'a', text: 'Children' },
        { id: 'b', text: 'Women' },
        { id: 'c', text: 'Person' },
      ],
      correctAnswer: 'c',
      explanation: 'Person is singular. Its irregular plural form is people.',
    },
    {
      id: 'q8',
      type: 'multiple-choice',
      question: 'What is the plural form of "watch"?',
      options: [
        { id: 'a', text: 'Watchs' },
        { id: 'b', text: 'Watches' },
        { id: 'c', text: 'Watchies' },
      ],
      correctAnswer: 'b',
      explanation: 'Nouns ending in -ch usually form their plural by adding -es. Watch becomes watches.',
    },
    {
      id: 'q9',
      type: 'multiple-choice',
      question: 'Choose the correct sentence.',
      options: [
        { id: 'a', text: 'The children are playing.' },
        { id: 'b', text: 'The childs are playing.' },
        { id: 'c', text: 'The children is playing.' },
      ],
      correctAnswer: 'a',
      explanation: 'Children is the irregular plural of child, and we use are with plural subjects.',
    },
    {
      id: 'q10',
      type: 'multiple-choice',
      question: 'What is the plural form of "city"?',
      options: [
        { id: 'a', text: 'Citys' },
        { id: 'b', text: 'Cities' },
        { id: 'c', text: 'Cityes' },
      ],
      correctAnswer: 'b',
      explanation: 'When a noun ends in a consonant + y, we change y to -ies. City becomes cities.',
    },
  ],
}
