import { Suspense } from "react"
import { notFound } from "next/navigation"
import { mockApi } from "@/lib/mock-api"
import { SolutionDisplay } from "@/app/components/solutions/solution-display"
import { SolutionNavigator } from "@/app/components/solutions/solution-navigator"
import Script from "next/script"

interface PageProps {
  params: {
    year: string
    subject: string
    questionId: string
  }
}

export default async function QuestionReviewPage({ params }: PageProps) {
  const { year, subject, questionId } = params
  const questionNumber = Number.parseInt(questionId)

  if (isNaN(questionNumber)) {
    notFound()
  }

  const question = await mockApi.getDetailedQuestion(year, subject, questionNumber)
  const metadata = await mockApi.getPaperMetadata(year, subject)

  if (!question) {
    notFound()
  }

  const questionIds = Array.from({ length: metadata.totalQuestions }, (_, i) => i + 1)

  return (
    <>
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-mml-chtml.min.js" async />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 pb-32">
        <Suspense
          fallback={
            <div className="container mx-auto px-4 py-6 max-w-7xl">
              <div className="h-[600px] bg-muted animate-pulse rounded-2xl" />
            </div>
          }
        >
          <SolutionDisplay
            year={year}
            subject={subject}
            questionId={questionNumber}
            question={question}
            totalQuestions={metadata.totalQuestions}
          />
        </Suspense>
      </div>

      <SolutionNavigator
        year={year}
        subject={subject}
        prevQuestionId={questionNumber > 1 ? questionNumber - 1 : null}
        nextQuestionId={questionNumber < metadata.totalQuestions ? questionNumber + 1 : null}
        currentQuestion={questionNumber}
        totalQuestions={metadata.totalQuestions}
        questionIds={questionIds}
      />
    </>
  )
}
