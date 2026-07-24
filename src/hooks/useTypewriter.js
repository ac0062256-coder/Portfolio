import { useEffect, useState } from 'react'

const DEFAULT_WORDS = ['Developer']

export function useTypewriter(words, typingSpeed = 80, pauseMs = 2000) {
  const wordList = words?.length ? words : DEFAULT_WORDS
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = wordList[wordIndex % wordList.length]
    let delay = isDeleting ? typingSpeed / 2 : typingSpeed

    if (!isDeleting && text === current) {
      delay = pauseMs
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const next = current.slice(0, text.length + 1)
        setText(next)
        if (next === current) setIsDeleting(true)
      } else {
        const next = current.slice(0, text.length - 1)
        setText(next)
        if (next === '') {
          setIsDeleting(false)
          setWordIndex((i) => (i + 1) % wordList.length)
        }
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [text, isDeleting, wordIndex, wordList, typingSpeed, pauseMs])

  return text
}
