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
    {
      id: 'q6',
      type: 'multiple-choice',
      question: 'Which of these words is a common noun?',
      options: [
        { id: 'a', text: 'Michael' },
        { id: 'b', text: 'Mountain' },
        { id: 'c', text: 'Brazil' },
      ],
      correctAnswer: 'b',
      explanation: 'Mountain is a common noun because it names a general type of place, not a specific mountain.',
    },
    {
      id: 'q7',
      type: 'multiple-choice',
      question: "Identify the common nouns in this sentence: 'John has a new bicycle.'",
      options: [
        { id: 'a', text: 'John and new' },
        { id: 'b', text: 'Has and bicycle' },
        { id: 'c', text: 'Bicycle' },
      ],
      correctAnswer: 'c',
      explanation: 'Bicycle is a common noun because it names a general type of thing. John is a proper noun.',
    },
    {
      id: 'q8',
      type: 'multiple-choice',
      question: 'Which group contains only proper nouns?',
      options: [
        { id: 'a', text: 'Monday, Sarah, Canada' },
        { id: 'b', text: 'Teacher, Monday, city' },
        { id: 'c', text: 'School, London, doctor' },
      ],
      correctAnswer: 'a',
      explanation: 'Monday, Sarah, and Canada are proper nouns because they name a specific day, person, and country.',
    },
    {
      id: 'q9',
      type: 'multiple-choice',
      question: 'Which sentence contains a proper noun?',
      options: [
        { id: 'a', text: 'My sister has a cat.' },
        { id: 'b', text: 'We visited Madrid last summer.' },
        { id: 'c', text: 'The teacher is very kind.' },
      ],
      correctAnswer: 'b',
      explanation: 'Madrid is a proper noun because it is the specific name of a city.',
    },
    {
      id: 'q10',
      type: 'multiple-choice',
      question: 'Which sentence is written correctly?',
      options: [
        { id: 'a', text: 'I study English with my friend Anna.' },
        { id: 'b', text: 'I study english with my friend anna.' },
        { id: 'c', text: 'I study English with my Friend Anna.' },
      ],
      correctAnswer: 'a',
      explanation: 'English and Anna are proper nouns, so they begin with capital letters. Friend is a common noun.',
    },
  ],
}
