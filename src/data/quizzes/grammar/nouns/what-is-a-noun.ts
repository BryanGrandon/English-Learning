import type { Quiz } from '@features/quiz/types/quiz'

export const whatIsANounQuiz: Quiz = {
  lessonKey: 'what-is-a-noun',
  title: 'What Is a Noun? Quiz',
  description: 'Test your knowledge of nouns and their basic uses.',
  questions: [
    {
      id: 'q1',
      type: 'multiple-choice',
      question: 'What is a noun?',
      options: [
        { id: 'a', text: 'A word that describes an action.' },
        { id: 'b', text: 'A word that names a person, place, thing, or animal.' },
        { id: 'c', text: 'A word that describes a noun.' },
      ],
      correctAnswer: 'b',
      explanation: 'A noun is a word that names a person, place, thing, or animal.',
    },
    {
      id: 'q2',
      type: 'multiple-choice',
      question: 'Which of these words is a noun?',
      options: [
        { id: 'a', text: 'Beautiful' },
        { id: 'b', text: 'Run' },
        { id: 'c', text: 'Teacher' },
      ],
      correctAnswer: 'c',
      explanation: 'Teacher is a noun because it names a person.',
    },
    {
      id: 'q3',
      type: 'multiple-choice',
      question: 'Which word is a place?',
      options: [
        { id: 'a', text: 'School' },
        { id: 'b', text: 'Happy' },
        { id: 'c', text: 'Jump' },
      ],
      correctAnswer: 'a',
      explanation: 'School is a noun because it names a place.',
    },
    {
      id: 'q4',
      type: 'multiple-choice',
      question: "Identify the nouns in this sentence: 'The dog plays in the garden.'",
      options: [
        { id: 'a', text: 'Plays and in' },
        { id: 'b', text: 'Dog and garden' },
        { id: 'c', text: 'The and plays' },
      ],
      correctAnswer: 'b',
      explanation: 'Dog names an animal, and garden names a place. Both are nouns.',
    },
    {
      id: 'q5',
      type: 'multiple-choice',
      question: 'Which sentence contains a noun?',
      options: [
        { id: 'a', text: 'She is very happy.' },
        { id: 'b', text: 'They run quickly.' },
        { id: 'c', text: 'I have a book.' },
      ],
      correctAnswer: 'c',
      explanation: 'Book is a noun because it names a thing.',
    },
  ],
}
