import type { Quiz } from '@features/quiz/types/quiz'

export const commonAndProperNounsQuiz: Quiz = {
  lessonKey: 'common-and-proper-nouns',
  title: 'Common and Proper Nouns Quiz',
  description: 'Test your knowledge of common and proper nouns.',
  questions: [
    {
      id: 'q1',
      type: 'multiple-choice',
      question: 'What is a common noun?',
      options: [
        { id: 'a', text: 'A specific name of a person or place.' },
        { id: 'b', text: 'A general name for a person, place, thing, or animal.' },
        { id: 'c', text: 'A name that always starts with a capital letter.' },
      ],
      correctAnswer: 'b',
      explanation: 'A common noun is a general name for a person, place, thing, or animal.',
    },
    {
      id: 'q2',
      type: 'multiple-choice',
      question: 'Which of these words is a proper noun?',
      options: [
        { id: 'a', text: 'City' },
        { id: 'b', text: 'Teacher' },
        { id: 'c', text: 'London' },
      ],
      correctAnswer: 'c',
      explanation: 'London is a proper noun because it is the specific name of a city.',
    },
    {
      id: 'q3',
      type: 'multiple-choice',
      question: 'Which pair contains a common noun and a proper noun?',
      options: [
        { id: 'a', text: 'Dog and animal' },
        { id: 'b', text: 'Country and Chile' },
        { id: 'c', text: 'School and teacher' },
      ],
      correctAnswer: 'b',
      explanation: 'Country is a common noun, while Chile is a proper noun because it names a specific country.',
    },
    {
      id: 'q4',
      type: 'multiple-choice',
      question: "Identify the proper noun in this sentence: 'Sarah lives in a beautiful house.'",
      options: [
        { id: 'a', text: 'Sarah' },
        { id: 'b', text: 'House' },
        { id: 'c', text: 'Beautiful' },
      ],
      correctAnswer: 'a',
      explanation: 'Sarah is a proper noun because it is the specific name of a person.',
    },
    {
      id: 'q5',
      type: 'multiple-choice',
      question: 'Which sentence uses capitalization correctly?',
      options: [
        { id: 'a', text: 'My friend lives in paris.' },
        { id: 'b', text: 'My Friend lives in Paris.' },
        { id: 'c', text: 'My friend lives in Paris.' },
      ],
      correctAnswer: 'c',
      explanation:
        'Proper nouns like Paris always begin with a capital letter. Common nouns like friend do not need capitalization.',
    },
  ],
}
