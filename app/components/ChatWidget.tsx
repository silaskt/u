'use client'
import { useEffect, useState, useRef } from 'react'
import axios from 'axios'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi'
import { Sparkles } from 'lucide-react'

type Message = { role: 'user' | 'assistant' | 'system', content: string, meta?: any }

export default function ChatWidget() {
    const [open, setOpen] = useState(false)
    const [sessionId, setSessionId] = useState<string | null>(null)
    const [messages, setMessages] = useState<Message[]>([])
    const [text, setText] = useState('')
    const [loading, setLoading] = useState(false)
    const [isTyping, setIsTyping] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const deviceFingerprint = useMemoFingerprint()

    useEffect(() => {
        const seen = localStorage.getItem('ashila_bot_seen_v1')
        if (!seen) {
            setTimeout(() => setOpen(true), 1500)
            localStorage.setItem('ashila_bot_seen_v1', '1')
        }
    }, [])

    useEffect(() => {
        if (!open) return
        initSession()
    }, [open])

    useEffect(() => {
        scrollToBottom()
    }, [messages, isTyping, open])

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    async function initSession() {
        if (sessionId) return
        try {
            const res = await axios.post('/api/chat/init', { deviceFingerprint })
            setSessionId(res.data.sessionId)
            if (res.data.messages) setMessages(res.data.messages)
        } catch (err) {
            console.error(err)
        }
    }

    async function send() {
        if (!text.trim() || !sessionId) return
        const content = text.trim()
        setText('')
        const userMsg: Message = { role: 'user', content }
        setMessages(prev => [...prev, userMsg])
        setLoading(true)
        setIsTyping(true)

        try {
            const res = await axios.post('/api/chat/message', { sessionId, content })

            await new Promise(r => setTimeout(r, 500))

            setMessages(prev => [...prev, {
                role: 'assistant',
                content: res.data.reply,
                meta: res.data.recommended ? { recommended: res.data.recommended } : undefined
            }])

            if (res.data.recommended) {
                setMessages(prev => [...prev, { role: 'system', content: `Recommendation: ${res.data.recommended} Package` }])
            }
        } catch (err: any) {
            console.error(err)
            setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered a communication error. Please try again.' }])
        } finally {
            setLoading(false)
            setIsTyping(false)
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            send()
        }
    }

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.25 }}
                        className="w-[370px] sm:w-[400px] h-[580px] max-h-[82vh] flex flex-col bg-[#0a0a0c]/95 backdrop-blur-2xl border border-white/15 shadow-2xl overflow-hidden font-sans text-white"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-white/[0.08] bg-[#050505] flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className="relative flex h-9 w-9 items-center justify-center overflow-hidden border border-white/15 bg-white/[0.04] p-1">
                                    <Image
                                        src="/ashilaweb.png"
                                        alt="Ashilaweb AI"
                                        width={36}
                                        height={36}
                                        className="h-full w-full object-contain"
                                    />
                                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-cyan-400 border-2 border-[#0a0a0c] rounded-full"></span>
                                </div>
                                <div>
                                    <h3 className="font-medium text-white text-sm tracking-tight flex items-center gap-1.5">
                                        Ashilaweb AI
                                        <Sparkles size={12} className="text-cyan-300" />
                                    </h3>
                                    <p className="text-[10px] uppercase tracking-[0.14em] text-cyan-300/70">Online • System Assistant</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setOpen(false)}
                                className="flex h-8 w-8 items-center justify-center border border-white/10 bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                            >
                                <FiX className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Messages Container */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                            {messages.map((m, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className={`
                                            max-w-[85%] px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-sm
                                            ${m.role === 'user'
                                                ? 'bg-cyan-300/15 border border-cyan-300/30 text-cyan-100 rounded-2xl rounded-tr-xs'
                                                : m.role === 'system'
                                                    ? 'bg-cyan-300/10 border border-cyan-300/30 text-cyan-200 w-full text-center text-xs py-2 uppercase tracking-[0.12em]'
                                                    : 'bg-white/[0.03] border border-white/[0.08] text-white/90 rounded-2xl rounded-tl-xs'
                                            }
                                        `}
                                    >
                                        {m.content}
                                    </div>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-white/[0.03] border border-white/[0.08] px-4 py-3 rounded-2xl rounded-tl-xs flex gap-1.5 items-center h-[38px]">
                                        <span className="w-1.5 h-1.5 bg-cyan-300 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                        <span className="w-1.5 h-1.5 bg-cyan-300 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                        <span className="w-1.5 h-1.5 bg-cyan-300 rounded-full animate-bounce"></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Form */}
                        <div className="p-4 border-t border-white/[0.08] bg-[#050505]/80">
                            <div className="relative flex items-center gap-2">
                                <input
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder="Ask about tools, services, or architecture..."
                                    className="w-full border border-white/10 bg-white/[0.03] py-3 pl-4 pr-12 text-xs text-white placeholder-white/30 focus:outline-none focus:border-cyan-300/50 transition-all"
                                    disabled={loading}
                                />
                                <button
                                    onClick={send}
                                    disabled={!text.trim() || loading}
                                    className="absolute right-2 flex h-8 w-8 items-center justify-center border border-cyan-300 bg-cyan-300 text-black hover:bg-white disabled:opacity-40 transition-colors"
                                >
                                    <FiSend className="w-3.5 h-3.5" />
                                </button>
                            </div>
                            <div className="text-center mt-2">
                                <p className="text-[9px] uppercase tracking-[0.16em] text-white/30">
                                    Powered by Ashilaweb AI Engine
                                </p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {!open && (
                <motion.button
                    onClick={() => setOpen(true)}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative flex items-center justify-center w-13 h-13 border border-cyan-300/40 bg-[#0a0a0c] text-cyan-300 shadow-[0_0_25px_rgba(103,232,249,0.2)] hover:bg-cyan-300 hover:text-black transition-all"
                    title="Open Ashilaweb AI Assistant"
                >
                    <span className="absolute inset-0 border border-cyan-300/30 bg-cyan-300/10 animate-ping opacity-30"></span>
                    <FiMessageSquare className="w-5 h-5 relative z-10" />

                    <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-cyan-400 border-2 border-[#0a0a0c] rounded-full z-20"></span>
                </motion.button>
            )}
        </div>
    )
}

function useMemoFingerprint() {
    const [fp, setFp] = useState<string | null>(null)
    useEffect(() => {
        const existing = localStorage.getItem('ashila_device_fp')
        if (existing) { setFp(existing); return }
        const nav = typeof navigator !== 'undefined' ? `${navigator.userAgent}-${navigator.platform}` : 'unknown'
        const hash = btoa(nav).slice(0, 20) + '-' + Math.random().toString(36).slice(2, 8)
        localStorage.setItem('ashila_device_fp', hash)
        setFp(hash)
    }, [])
    return fp
}
