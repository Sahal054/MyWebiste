"use client";

import React, { useRef, useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence, useDragControls } from 'framer-motion'
import {
    Bold, Italic, Underline,
    AlignLeft, AlignCenter, AlignRight,
    ChevronDown, Undo, Redo,
    X, Minus, Maximize2, Download,
} from 'lucide-react'
import { useApp } from '../../context/App'
import { WindowDragBoundary } from '../WindowDragBoundary'

const DEFAULT_CONTENT = `<h1 style="font-size:1.75rem;font-weight:800;margin:0 0 4px;text-align:center">SAHAL M</h1>
<p style="margin:0 0 18px;text-align:center;font-size:0.9rem">
  Bengaluru, Karnataka&nbsp;·&nbsp;+91 8848307694&nbsp;·&nbsp;sahalmsachu@gmail.com<br/>
  <a href="https://sahalm.page" style="color:#2563eb;text-decoration:underline">sahalm.page</a>&nbsp;·&nbsp;<a href="https://linkedin.com/in/sahal054" style="color:#2563eb;text-decoration:underline">linkedin.com/in/sahal054</a>
</p>

<h2 style="font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:18px 0 8px;padding-bottom:3px;border-bottom:1px solid rgba(128,128,128,.55)">Experience</h2>

<p style="margin:0"><strong>Tata Consultancy Services (TCS)</strong> <span style="float:right;opacity:.75;font-size:.9em">Bengaluru, Karnataka</span></p>
<p style="margin:2px 0 0"><em>Python Developer</em> <span style="float:right;opacity:.75;font-size:.9em">Dec 2026 – Present</span></p>
<ul style="margin:6px 0 10px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li>Mapped to the Aviva account as a Python developer on the HX pricing engines.</li>
</ul>
<p style="margin:0"><em>Assistant System Engineer</em> <span style="float:right;opacity:.75;font-size:.9em">Aug 2026 – Nov 2026</span></p>
<ul style="margin:6px 0 16px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li>Selected into TCS's Java and enterprise integration track, building technical foundations in Java, SQL, SAP Cloud Platform Integration (SAP CPI), and SAP Fiori.</li>
  <li>Training covered programming, relational database design, enterprise integration, and application development.</li>
</ul>

<p style="margin:0"><strong>CareStack (SaaS)</strong> <span style="float:right;opacity:.75;font-size:.9em">Thiruvananthapuram, Kerala</span></p>
<p style="margin:2px 0 0"><em>Product Analyst 1</em> <span style="float:right;opacity:.75;font-size:.9em">Nov 2025 – Jun 2026</span></p>
<ul style="margin:6px 0 16px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li>Built two C#/.NET migration tools in Microsoft Visual Studio with the LeadTools library, developed in a shared Git repository with the team, converting proprietary dental formats (.tig, .auto) to PNG through byte-level processing and validation while preserving 100% data integrity.</li>
  <li>Designed SQL workflows to validate, map, and cleanse patient records during onboarding for 30+ enterprise clients, supporting reliable data access and secure handling of records in the proprietary PMS.</li>
</ul>

<p style="margin:0"><strong>Tata Elxsi</strong> <span style="float:right;opacity:.75;font-size:.9em">Thiruvananthapuram, Kerala</span></p>
<p style="margin:2px 0 0"><em>Internship Trainee</em> <span style="float:right;opacity:.75;font-size:.9em">Jul 2024 – Aug 2024</span></p>
<ul style="margin:6px 0 16px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li>Built a real-time QA dashboard in Microsoft Power Apps tracking 15+ SDLC metrics across 50+ developers, improving visibility into development progress and software quality.</li>
</ul>

<p style="margin:0"><strong>Genpro Research (acquired clinical research technology firm)</strong> <span style="float:right;opacity:.75;font-size:.9em">Thiruvananthapuram, Kerala</span></p>
<p style="margin:2px 0 0"><em>Web Developer</em> <span style="float:right;opacity:.75;font-size:.9em">May 2023 – Aug 2023</span></p>
<ul style="margin:6px 0 16px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li>Engineered envstore, a Python/FastAPI backend with REST API endpoints, developed in a shared Git repository with the team; packaged it with Docker and deployed it on Linux to reduce environment setup cycles.</li>
</ul>

<h2 style="font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:20px 0 8px;padding-bottom:3px;border-bottom:1px solid rgba(128,128,128,.55)">Projects</h2>

<p style="margin:0"><strong>Travelling Salesman</strong> <span style="float:right;opacity:.75;font-size:.9em"><a href="https://github.com/Sahal054/Travel_app" style="color:#2563eb;text-decoration:underline">github.com/Sahal054/Travel_app</a></span></p>
<ul style="margin:6px 0 16px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li>Built a FastAPI service that ingests Instagram Reels with yt-dlp and uses Gemini multimodal extraction to pull candidate locations from the video, verifying each against the Google Places API.</li>
  <li>Stored verified places in PostGIS with a GIST index and served scenic route queries using spatial SQL and hash-based route caching, with a Next.js frontend and Docker packaging.</li>
</ul>

<p style="margin:0"><strong>Restaurant Booking System</strong> <span style="float:right;opacity:.75;font-size:.9em"><a href="https://github.com/Sahal054/Little-lemon-capstone-project" style="color:#2563eb;text-decoration:underline">github.com/Sahal054/Little-lemon-capstone-project</a></span></p>
<ul style="margin:6px 0 16px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li>Built a Python/Django and SQL booking application supporting concurrent users, with response times under 200 ms and 98.5% automated test coverage.</li>
</ul>

<p style="margin:0"><strong>Wahn Design</strong> <span style="float:right;opacity:.75;font-size:.9em"><em>Freelance</em></span></p>
<ul style="margin:6px 0 12px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li>Delivered six responsive web applications for four international and two domestic clients, running the full software development life cycle end to end and generating INR 100,000+ in revenue.</li>
</ul>

<h2 style="font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:20px 0 8px;padding-bottom:3px;border-bottom:1px solid rgba(128,128,128,.55)">Certifications</h2>
<ul style="margin:6px 0 12px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li>AWS Certified Developer - Associate; SAP Certified - Integration Developer; Meta Back-End Developer</li>
  <li>Anthropic Claude Certified Developer - Foundations; CompTIA Learning: Linux Command Line</li>
</ul>

<h2 style="font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:20px 0 8px;padding-bottom:3px;border-bottom:1px solid rgba(128,128,128,.55)">Technical Skills</h2>
<ul style="margin:6px 0 12px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li><strong>Programming Languages:</strong> Python, C#, Java, JavaScript, TypeScript, SQL</li>
  <li><strong>Backend &amp; API:</strong> .NET, FastAPI, Django, REST API Development</li>
  <li><strong>Databases:</strong> PostgreSQL, MySQL, Relational Databases</li>
  <li><strong>Frontend &amp; Full-Stack:</strong> React.js, Next.js, HTML5, CSS3, Tailwind CSS</li>
  <li><strong>Cloud &amp; DevOps:</strong> AWS, Docker, Linux, Git, GitHub, CI/CD</li>
  <li><strong>Enterprise Integration:</strong> SAP Cloud Platform Integration (SAP CPI), SAP Fiori, API Management</li>
  <li><strong>AI &amp; Generative AI:</strong> LLMs, RAG, Vector Embeddings, Gemini API, LLM Integration</li>
  <li><strong>Developer Tools:</strong> Microsoft Visual Studio, GitHub Copilot, Cursor, Claude, ChatGPT, Gemini</li>
</ul>

<h2 style="font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:20px 0 8px;padding-bottom:3px;border-bottom:1px solid rgba(128,128,128,.55)">Education</h2>
<p style="margin:0"><strong>TKM College of Engineering</strong> <span style="float:right;opacity:.75;font-size:.9em">Kollam, Kerala</span></p>
<p style="margin:2px 0 0"><em>B.Tech in Computer Science and Engineering</em> <span style="float:right;opacity:.75;font-size:.9em">Nov 2021 – Apr 2025</span></p>
<ul style="margin:6px 0 12px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li><strong>Relevant Coursework:</strong> Data Structures, Algorithms, Operating Systems, DBMS, Software Engineering, Artificial Intelligence</li>
</ul>

<h2 style="font-size:.8rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:20px 0 8px;padding-bottom:3px;border-bottom:1px solid rgba(128,128,128,.55)">Leadership</h2>
<ul style="margin:6px 0 12px 20px;padding:0;line-height:1.6;font-size:0.9rem">
  <li><strong>Founder &amp; President, Fashion Club TKMCE:</strong> raised INR 60,000 by writing to sponsors and partners, and ran 3+ major events.</li>
  <li><strong>Coordinator, IEDC TKMCE:</strong> wrote to sponsors and participant teams while organizing 3 national-level hackathons with 1,000+ registrations and INR 100,000+ in corporate funding.</li>
</ul>`

const MIN_W = 480
const MIN_H = 320
const STORAGE_KEY = 'doc-resume-content'

export default function DocumentWindow() {
    const { isDocOpen, setDocOpen, isDocMinimized, setDocMinimized } = useApp()
    const dragControls = useDragControls()
    const dragBoundaryRef = useRef<HTMLDivElement>(null)
    const editorRef = useRef<HTMLDivElement>(null)
    const windowRef = useRef<HTMLDivElement>(null)
    const [filename, setFilename] = useState('resume.mdx')
    const [editingFilename, setEditingFilename] = useState(false)
    const [isMaximized, setIsMaximized] = useState(false)
    const [size, setSize] = useState({ w: 800, h: 560 })
    const [isMobile, setIsMobile] = useState(false)
    const [saveIndicator, setSaveIndicator] = useState(false)
    const initializedRef = useRef(false)
    const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const indicatorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    // Detect mobile and respond to viewport changes
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 640)
        check()
        window.addEventListener('resize', check)
        return () => window.removeEventListener('resize', check)
    }, [])

    // Load the published resume with its original rich-text formatting.
    // Reopening restores it after any edits made in the browser.
    useEffect(() => {
        if (!isDocOpen) {
            initializedRef.current = false
            return
        }
        if (editorRef.current && !initializedRef.current) {
            editorRef.current.innerHTML = DEFAULT_CONTENT
            initializedRef.current = true
        }
    }, [isDocOpen])

    // Ctrl+S / Cmd+S → immediate save
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault()
                if (editorRef.current) {
                    localStorage.setItem(STORAGE_KEY, editorRef.current.innerHTML)
                    setSaveIndicator(true)
                    if (indicatorTimerRef.current) clearTimeout(indicatorTimerRef.current)
                    indicatorTimerRef.current = setTimeout(() => setSaveIndicator(false), 1500)
                }
            }
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [])

    // Debounced save whenever the user types
    const onEditorInput = useCallback(() => {
        if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
        saveTimerRef.current = setTimeout(() => {
            if (editorRef.current) {
                localStorage.setItem(STORAGE_KEY, editorRef.current.innerHTML)
                setSaveIndicator(true)
                if (indicatorTimerRef.current) clearTimeout(indicatorTimerRef.current)
                indicatorTimerRef.current = setTimeout(() => setSaveIndicator(false), 1500)
            }
        }, 600)
    }, [])

    // ── Resize logic ────────────────────────────────────────────────────────
    const startResize = useCallback((
        e: React.PointerEvent,
        edges: { right?: boolean; bottom?: boolean }
    ) => {
        e.preventDefault()
        e.stopPropagation()
        const startX = e.clientX
        const startY = e.clientY
        const startW = size.w
        const startH = size.h

        const onMove = (ev: PointerEvent) => {
            setSize(prev => ({
                w: edges.right  ? Math.max(MIN_W, startW + ev.clientX - startX) : prev.w,
                h: edges.bottom ? Math.max(MIN_H, startH + ev.clientY - startY) : prev.h,
            }))
        }
        const onUp = () => {
            window.removeEventListener('pointermove', onMove)
            window.removeEventListener('pointerup', onUp)
        }
        window.addEventListener('pointermove', onMove)
        window.addEventListener('pointerup', onUp)
    }, [size])

    const exec = (cmd: string, value?: string) => {
        document.execCommand(cmd, false, value)
        editorRef.current?.focus()
    }

    const isVisible = isDocOpen && !isDocMinimized
    const isFloating = !isMobile && !isMaximized

    return (
        <AnimatePresence>
            {isVisible && (
                <>
                <WindowDragBoundary ref={dragBoundaryRef} />
                <motion.div
                    ref={windowRef}
                    drag={isFloating}
                    dragControls={dragControls}
                    dragConstraints={dragBoundaryRef}
                    dragListener={false}
                    dragMomentum={false}
                    initial={{ scale: 0.95, opacity: 0, y: isMobile ? 40 : 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: isMobile ? 40 : 20 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className={`fixed z-50 flex flex-col overflow-hidden select-none ${
                        isMobile ? 'rounded-none' : 'rounded-xl'
                    }`}
                    style={
                        isMobile
                            ? { inset: 0 }
                            : isMaximized
                                ? { inset: '1rem' }
                                : { top: '6vh', left: 0, right: 0, margin: '0 auto', width: size.w, maxWidth: 'calc(100vw - 1rem)', height: size.h, maxHeight: 'calc(100dvh - 1rem)' }
                    }
                >
                    {/* Outer border — always visible against any background */}
                    <div className="absolute inset-0 rounded-xl border-2 border-black/60 dark:border-white/20 pointer-events-none z-10" />
                    {/* Drop shadow */}
                    <div className="absolute inset-0 rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] pointer-events-none" />

                    {/* ── Title bar ── */}
                    <div
                        className={`relative flex items-center justify-between px-3 h-9 bg-[#e8e6e2] dark:bg-[#2a2d3a] border-b border-black/20 dark:border-white/10 flex-shrink-0 ${
                            isFloating ? 'cursor-grab active:cursor-grabbing' : ''
                        }`}
                        onPointerDown={isFloating ? e => dragControls.start(e) : undefined}
                    >
                        {/* Traffic lights */}
                        <div className="flex items-center gap-1.5 group/lights">
                            {/* Red — Close */}
                            <button
                                onPointerDown={e => e.stopPropagation()}
                                onClick={() => setDocOpen(false)}
                                className="w-3.5 h-3.5 rounded-full bg-[#ff5f57] border border-[#e0443e] flex items-center justify-center transition-opacity hover:opacity-90 active:opacity-70"
                                aria-label="Close"
                            >
                                <X className="w-2 h-2 text-[#4d0000] opacity-100 transition-opacity sm:opacity-0 sm:group-hover/lights:opacity-100" strokeWidth={3} />
                            </button>
                            {/* Yellow — Minimize */}
                            <button
                                onPointerDown={e => e.stopPropagation()}
                                onClick={() => setDocMinimized(true)}
                                className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] border border-[#e0a21c] flex items-center justify-center transition-opacity hover:opacity-90 active:opacity-70"
                                aria-label="Minimize"
                            >
                                <Minus className="w-2 h-2 text-[#5a3800] opacity-100 transition-opacity sm:opacity-0 sm:group-hover/lights:opacity-100" strokeWidth={3} />
                            </button>
                            {/* Green — Fullscreen */}
                            <button
                                onPointerDown={e => e.stopPropagation()}
                                onClick={() => setIsMaximized(m => !m)}
                                className="w-3.5 h-3.5 rounded-full bg-[#28c840] border border-[#1aaa2f] flex items-center justify-center transition-opacity hover:opacity-90 active:opacity-70"
                                aria-label="Fullscreen"
                            >
                                <Maximize2 className="w-1.5 h-1.5 text-[#003d00] opacity-100 transition-opacity sm:opacity-0 sm:group-hover/lights:opacity-100" strokeWidth={3} />
                            </button>
                        </div>

                        {/* Filename */}
                        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-1 text-[13px] font-semibold text-gray-700 dark:text-gray-200">
                            {editingFilename ? (
                                <input
                                    autoFocus
                                    value={filename}
                                    onChange={e => setFilename(e.target.value)}
                                    onBlur={() => setEditingFilename(false)}
                                    onKeyDown={e => e.key === 'Enter' && setEditingFilename(false)}
                                    onPointerDown={e => e.stopPropagation()}
                                    className="bg-transparent border-b border-current outline-none w-36 text-center"
                                />
                            ) : (
                                <button
                                    onPointerDown={e => e.stopPropagation()}
                                    onClick={() => setEditingFilename(true)}
                                    className="flex items-center gap-0.5 hover:opacity-60 transition-opacity"
                                >
                                    {filename}
                                    <ChevronDown className="w-3 h-3 opacity-50" />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* ── Toolbar ── */}
                    <div className="flex items-center gap-0.5 px-2 py-1 bg-white dark:bg-[#1e2130] border-b border-gray-200 dark:border-white/10 flex-shrink-0 flex-wrap">
                        {[
                            { Icon: Undo,       cmd: 'undo',          title: 'Undo' },
                            { Icon: Redo,       cmd: 'redo',          title: 'Redo' },
                        ].map(({ Icon, cmd, title }) => (
                            <button key={cmd} onPointerDown={e => { e.preventDefault(); exec(cmd) }} title={title}
                                className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300">
                                <Icon className="w-3.5 h-3.5" />
                            </button>
                        ))}

                        <div className="w-px h-4 bg-gray-200 dark:bg-white/15 mx-0.5 flex-shrink-0" />

                        {[
                            { Icon: Bold,        cmd: 'bold',          title: 'Bold' },
                            { Icon: Italic,      cmd: 'italic',        title: 'Italic' },
                            { Icon: Underline,   cmd: 'underline',     title: 'Underline' },
                        ].map(({ Icon, cmd, title }) => (
                            <button key={cmd} onPointerDown={e => { e.preventDefault(); exec(cmd) }} title={title}
                                className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300">
                                <Icon className="w-3.5 h-3.5" />
                            </button>
                        ))}

                        <div className="w-px h-4 bg-gray-200 dark:bg-white/15 mx-0.5 flex-shrink-0" />

                        {[
                            { Icon: AlignLeft,   cmd: 'justifyLeft',   title: 'Left' },
                            { Icon: AlignCenter, cmd: 'justifyCenter', title: 'Center' },
                            { Icon: AlignRight,  cmd: 'justifyRight',  title: 'Right' },
                        ].map(({ Icon, cmd, title }) => (
                            <button key={cmd} onPointerDown={e => { e.preventDefault(); exec(cmd) }} title={title}
                                className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-300">
                                <Icon className="w-3.5 h-3.5" />
                            </button>
                        ))}

                        <div className="w-px h-4 bg-gray-200 dark:bg-white/15 mx-0.5 flex-shrink-0" />

                        <select onMouseDown={e => e.stopPropagation()} onChange={e => exec('formatBlock', e.target.value)} defaultValue="p"
                            className="text-xs border border-gray-200 dark:border-white/20 rounded px-1.5 py-0.5 bg-white dark:bg-[#1e2130] text-gray-700 dark:text-gray-300 outline-none cursor-pointer">
                            <option value="p">Paragraph</option>
                            <option value="h1">Heading 1</option>
                            <option value="h2">Heading 2</option>
                            <option value="h3">Heading 3</option>
                        </select>

                        <select onMouseDown={e => e.stopPropagation()} onChange={e => exec('fontSize', e.target.value)} defaultValue="3"
                            className="text-xs border border-gray-200 dark:border-white/20 rounded px-1.5 py-0.5 bg-white dark:bg-[#1e2130] text-gray-700 dark:text-gray-300 outline-none cursor-pointer">
                            <option value="1">8pt</option>
                            <option value="2">10pt</option>
                            <option value="3">12pt</option>
                            <option value="4">14pt</option>
                            <option value="5">18pt</option>
                            <option value="6">24pt</option>
                        </select>

                        <a
                            href="/resume.pdf"
                            download="Sahal-M-Resume.pdf"
                            className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-black px-3 py-1.5 text-xs font-semibold text-white hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:bg-white dark:text-black"
                        >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            Download resume
                        </a>
                    </div>

                    {/* ── Editor content ── */}
                    <div
                        ref={editorRef}
                        contentEditable
                        suppressContentEditableWarning
                        spellCheck
                        onInput={onEditorInput}
                        className={`flex-1 overflow-y-auto outline-none text-[14px] leading-relaxed bg-white dark:bg-[#1e2130] text-gray-900 dark:text-gray-100 [&_h1]:text-gray-900 dark:[&_h1]:text-white [&_h2]:text-gray-800 dark:[&_h2]:text-gray-200 [&_a]:text-blue-600 dark:[&_a]:text-blue-400 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mb-1 [&_hr]:border-gray-200 dark:[&_hr]:border-gray-600 ${
                            isMobile ? 'p-4' : 'p-8'
                        }`}
                    />

                    {/* ── Status bar ── */}
                    <div className="flex items-center justify-between px-4 py-1 bg-[#e8e6e2] dark:bg-[#2a2d3a] border-t border-black/10 dark:border-white/10 flex-shrink-0">
                        <span className={`text-[11px] transition-colors duration-300 ${
                            saveIndicator ? 'text-green-600 dark:text-green-400 font-medium' : 'text-gray-500 dark:text-gray-400'
                        }`}>
                            {saveIndicator ? '✓ Saved' : 'Click any text to edit'}
                        </span>
                        <span className="text-[11px] text-gray-500 dark:text-gray-400 font-mono">{filename}</span>
                    </div>

                    {/* ── Resize handles (desktop only) ── */}
                    {isFloating && (
                        <>
                            {/* Right edge */}
                            <div
                                className="absolute right-0 top-8 bottom-0 w-1.5 cursor-ew-resize z-20"
                                onPointerDown={e => startResize(e, { right: true })}
                            />
                            {/* Bottom edge */}
                            <div
                                className="absolute bottom-0 left-0 right-0 h-1.5 cursor-ns-resize z-20"
                                onPointerDown={e => startResize(e, { bottom: true })}
                            />
                            {/* Bottom-right corner */}
                            <div
                                className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize z-30 flex items-end justify-end pr-1 pb-1"
                                onPointerDown={e => startResize(e, { right: true, bottom: true })}
                            >
                                <svg width="8" height="8" viewBox="0 0 8 8" className="text-gray-400 dark:text-gray-500">
                                    <path d="M1 7 L7 1 M4 7 L7 4 M7 7 L7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                                </svg>
                            </div>
                        </>
                    )}
                </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
