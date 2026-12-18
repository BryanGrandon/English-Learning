import { useState } from 'react'

type LessonQuiz = {
  lessonId: string
}

const LessonQuiz = ({ lessonId }: LessonQuiz) => {
  const [isStartQuiz, setIsStartQuiz] = useState<boolean>(false)

  const clickButton = () => {
    setIsStartQuiz(!isStartQuiz)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <>
      <article className=' test'>
        <h2>Quiz</h2>
        <section>
          <button onClick={clickButton}>Start Quiz</button>
        </section>
      </article>

      {isStartQuiz ? (
        <article className='absolute w-full h-full bg-background'>
          <article className='p-4 rounded-2xl w-full bg-surface shadow flex flex-col gap-4'>
            <section className='flex justify-between'>
              <span className='flex py-1 px-3 gap-2 bg-brand/20 rounded-lg text-muted font-display'>
                Quiz: {lessonId}
              </span>
              <span className='text-muted'>Question 1 to 5 / progressBar </span>
            </section>
            <section>
              <h3 className='text-3xl font-semibold tracking-wide'>Choose the correct sentence.</h3>
              <p>Selecciona la oración correcta.</p>
            </section>

            <ul className='flex flex-col gap-2'>
              <li className='flex gap-3 border border-brand bg-brand/15 py-2 px-4 rounded-lg items-center'>
                <span
                  className={` size-3 shrink-0 rounded-full border-2 ${true ? 'border-brand bg-brand' : 'border-muted'}`}
                />
                This is a book
              </li>

              <li className='flex gap-3 border border-divider py-2 px-4 rounded-lg items-center'>
                <span
                  className={` size-3 shrink-0 rounded-full border-2 ${false ? 'border-brand bg-brand' : 'border-muted'}`}
                />
                This is a book
              </li>
            </ul>

            <section className='flex justify-between gap-4 items-center'>
              <button className='border border-divider text-muted px-4 py-2 rounded-xl min-w-30'>Previous</button>
              <button className='bg-brand px-4 py-2 rounded-xl min-w-30'>Next</button>
            </section>

            <button onClick={clickButton}>CLose Quiz</button>
          </article>
        </article>
      ) : null}
    </>
  )
}

export default LessonQuiz
