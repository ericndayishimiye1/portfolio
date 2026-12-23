import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../utils/motion.js'

const TYPE_SPEED = 95
const DELETE_SPEED = 45
const HOLD_FULL = 2200
const HOLD_EMPTY = 400

// Types and deletes each word in turn, starting with the first word fully shown.
export default function useTypewriter(words) {
  const [state, setState] = useState({ text: words[0], isTyping: false })

  useEffect(() => {
    if (words.length < 2 || prefersReducedMotion()) return

    let index = 0
    let text = words[0]
    let deleting = true
    let timer

    const tick = () => {
      const word = words[index]
      let delay

      if (deleting) {
        text = word.slice(0, text.length - 1)
        delay = DELETE_SPEED
        if (!text) {
          deleting = false
          index = (index + 1) % words.length
          delay = HOLD_EMPTY
        }
      } else {
        text = word.slice(0, text.length + 1)
        delay = TYPE_SPEED
        if (text === word) {
          deleting = true
          delay = HOLD_FULL
        }
      }

      setState({ text, isTyping: delay < HOLD_EMPTY })
      timer = setTimeout(tick, delay)
    }

    timer = setTimeout(tick, HOLD_FULL)
    return () => clearTimeout(timer)
  }, [words])

  return state
}
