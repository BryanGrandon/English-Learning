import { definiteArticleQuiz } from './articles/definite-article'
import { indefiniteArticleQuiz } from './articles/indefinite article'
import { commonAndProperNounsQuiz } from './nouns/common-and-proper-nouns'
import { singularAndPluralNounsQuiz } from './nouns/singular-and-plural-nouns'
import { whatIsANounQuiz } from './nouns/what-is-a-noun'

export const QUIZZES_LESSONS = {
  // ----- Nouns ----- // A1
  'basic-nouns': whatIsANounQuiz,
  'common-and-proper-nouns': commonAndProperNounsQuiz,
  'singular-and-plural-nouns': singularAndPluralNounsQuiz,

  // ----- Articles ----- // A1
  'indefinite-article': indefiniteArticleQuiz,
  'definite-article': definiteArticleQuiz,

  // ----- Pronouns ----- // A1
  // Add quizzes
  // Create componentes
  // Create Hook engine
}
