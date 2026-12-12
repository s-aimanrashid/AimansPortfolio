import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { answer, starters } from '../chat/answer'
import { profile } from '../data'

const Spark = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path fill="currentColor" d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9z" />
    <path fill="currentColor" opacity=".7" d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
  </svg>
)

const greeting = {
  from: 'bot',
  text: `Hi! I'm ${profile.short}'s AI assistant. Ask me anything about her experience, projects, skills or education.`,
  follow: starters,
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([greeting])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [msgs, typing, open])

  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 250)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { clearTimeout(t); window.removeEventListener('keydown', onKey) }
  }, [open])

  const ask = (text) => {
    const q = text.trim()
    if (!q || typing) return
    setInput('')
    setMsgs((m) => [...m, { from: 'me', text: q }])
    setTyping(true)
    const reply = answer(q)
    setTimeout(() => {
      setMsgs((m) => [...m, { from: 'bot', ...reply }])
      setTyping(false)
    }, 450 + Math.min(900, reply.text.length * 4))
  }

  const last = msgs[msgs.length - 1]

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="chat-panel"
            role="dialog"
            aria-label={`Chat with ${profile.short}'s assistant`}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          >
            <div className="chat-head">
              <span className="chat-avatar"><Spark /></span>
              <div>
                <b>Ask about {profile.short}</b>
                <small><i className="chat-dot" /> AI assistant · answers from her portfolio</small>
              </div>
              <button className="chat-x" onClick={() => setOpen(false)} aria-label="Close chat">×</button>
            </div>

            <div className="chat-list" ref={listRef} aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={`chat-msg ${m.from}`}>
                  <div className="bubble">
                    {m.text.split('\n').map((line, j) => <p key={j}>{line}</p>)}
                    {m.list && <ul>{m.list.map((li, j) => <li key={j}>{li}</li>)}</ul>}
                    {m.links && (
                      <div className="chat-links">
                        {m.links.map((l) => (
                          <a key={l.label} href={l.href} target={l.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener">{l.label} ↗</a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="chat-msg bot"><div className="bubble typing"><span /><span /><span /></div></div>
              )}
              {!typing && last.from === 'bot' && last.follow && (
                <div className="chat-suggest">
                  {last.follow.map((f) => <button key={f} onClick={() => ask(f)}>{f}</button>)}
                </div>
              )}
            </div>

            <form className="chat-form" onSubmit={(e) => { e.preventDefault(); ask(input) }}>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question…"
                aria-label="Your question"
                maxLength={300}
              />
              <button type="submit" disabled={!input.trim() || typing} aria-label="Send">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3.4 20.4l17.5-7.5a1 1 0 000-1.8L3.4 3.6a1 1 0 00-1.4 1.1L4 11l9 1-9 1-2 6.3a1 1 0 001.4 1.1z" /></svg>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className={`chat-fab${open ? ' is-open' : ''}`}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : `Ask ${profile.short}'s AI assistant`}
        aria-expanded={open}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 300, damping: 18 }}
      >
        {open ? <span className="chat-fab-x">×</span> : <><Spark /><span className="chat-fab-label">Ask AI</span></>}
      </motion.button>
    </>
  )
}
