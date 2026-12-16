import type { Quiz } from '@features/quiz/types/quiz'

export const definiteArticleQuiz: Quiz = {
  lessonKey: 'definite-article',
  title: 'Definite Article Quiz',
  description: 'Test your knowledge of the definite article "the".',
  questions: [
    {
      id: 'q1',
      type: 'multiple-choice',
      question: 'When do we use the definite article "the"?',
      options: [
        { id: 'a', text: 'Before every noun' },
        { id: 'b', text: 'When we talk about a specific person, place, or thing' },
        { id: 'c', text: 'Only before plural nouns' },
      ],
      correctAnswer: 'b',
      explanation: 'We use "the" when the listener or reader knows which person, place, or thing we mean.',
    },
    {
      id: 'q2',
      type: 'multiple-choice',
      question: 'Choose the correct sentence.',
      options: [
        { id: 'a', text: 'The sun is bright today.' },
        { id: 'b', text: 'A sun is bright today.' },
        { id: 'c', text: 'An sun is bright today.' },
      ],
      correctAnswer: 'a',
      explanation: 'We use "the" with unique things, such as the sun and the moon.',
    },
    {
      id: 'q3',
      type: 'multiple-choice',
      question: 'Complete the sentence: "I have a dog. ___ dog is very friendly."',
      options: [
        { id: 'a', text: 'A' },
        { id: 'b', text: 'An' },
        { id: 'c', text: 'The' },
      ],
      correctAnswer: 'c',
      explanation:
        'We use "the" because the dog has already been mentioned. Now we know which dog we are talking about.',
    },
    {
      id: 'q4',
      type: 'multiple-choice',
      question: 'Complete the sentence: "This is ___ biggest house in the town."',
      options: [
        { id: 'a', text: 'A' },
        { id: 'b', text: 'The' },
        { id: 'c', text: 'An' },
      ],
      correctAnswer: 'b',
      explanation: 'We use "the" before superlative adjectives, such as "the biggest" and "the smallest".',
    },
    {
      id: 'q5',
      type: 'multiple-choice',
      question: 'Which sentence is correct?',
      options: [
        { id: 'a', text: 'The cats like the milk.' },
        { id: 'b', text: 'Cats like milk.' },
        { id: 'c', text: 'A cats like a milk.' },
      ],
      correctAnswer: 'b',
      explanation: 'We generally do not use "the" when talking about plural nouns or uncountable nouns in general.',
    },
  ],
}
