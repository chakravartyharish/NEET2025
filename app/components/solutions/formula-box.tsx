"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Copy } from "lucide-react"

interface FormulaBoxProps {
  /** Preferred prop */
  formula?: string
  /** Back-compat alias (if someone passes `code`) */
  code?: string
}

const SyntaxHighlight = ({ text }: { text: string }) => {
  const parts = text.split(/(=|≈|:|>>|\*|\/|$$|$$|\+|-|\[|\]|,|%|√|→|╱|╲|—|·|°|Å|₂|₃|₄|₅|₆|₉|₁₀|₁₄)/g)

  return (
    <>
      {parts.map((part, i) => {
        if (part.match(/=|≈|:|>>|\*|\/|\+|-|→|╱|╲|—|·|°/)) {
          return (
            <span key={i} className="text-pink-500 dark:text-pink-400">
              {part}
            </span>
          )
        }
        if (part.match(/\d+(\.\d+)?|[₂₃₄₅₆₉₁₀₁₄]/)) {
          return (
            <span key={i} className="text-purple-600 dark:text-purple-300">
              {part}
            </span>
          )
        }
        if (part.match(/B|H|C|A|Pext|ΔV|W|T|V₁|V₂|Q|n|R|S|κ|ρ|g|y|x|LiH|BCl₃|B₂H₆|LiCl|NaH|BF₃|NaF|Al|Be|Cl|CH₃/)) {
          return (
            <span key={i} className="text-blue-600 dark:text-cyan-300">
              {part}
            </span>
          )
        }
        if (part.match(/sp³|sp²|L|bar|J|K|Å/)) {
          return (
            <span key={i} className="text-green-600 dark:text-green-400">
              {part}
            </span>
          )
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

export function FormulaBox({ formula, code }: FormulaBoxProps) {
  const content = formula ?? code ?? ""
  const [isCopied, setIsCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(content)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  return (
    <div className="group relative my-4 rounded-xl border bg-muted/50 font-mono text-sm text-foreground/80 shadow-inner dark:shadow-black/20 md:text-base">
      <Button
        size="icon"
        variant="ghost"
        className="absolute right-2 top-2 h-8 w-8 text-muted-foreground opacity-0 transition-all hover:bg-background/50 hover:text-foreground group-hover:opacity-100"
        onClick={handleCopy}
        aria-label="Copy formula"
      >
        {isCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
      </Button>
      <pre className="overflow-x-auto p-4">
        {content.split("\n").map((line, i) => (
          <div key={i}>
            <SyntaxHighlight text={line} />
          </div>
        ))}
      </pre>
    </div>
  )
}
