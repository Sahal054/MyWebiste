"use client";
import React, { useRef, useState, useEffect, useLayoutEffect, useCallback } from 'react'
import { motion, PanInfo, useAnimationControls, useMotionValue } from 'framer-motion'
import { AppIcon, AppItem } from '../OSIcons/AppIcon'
import { useApp } from '../../context/App'

interface DraggableDesktopIconProps {
    app: AppItem
    constraintsRef: React.RefObject<HTMLDivElement | null>
    onDropOnTrash?: (id: string) => void
    onDropOnFolder?: (docId: string, folderId: string) => void
}

export default function DraggableDesktopIcon({ app, constraintsRef, onDropOnTrash, onDropOnFolder }: DraggableDesktopIconProps) {
    const iconRef = useRef<HTMLDivElement>(null)
    const droppedPositionRef = useRef<{ left: number; top: number } | null>(null)
    const slotOffsetRef = useRef<{ left: number; top: number } | null>(null)
    const isDraggingRef = useRef(false)
    const { setIsHoveringTrash, wallpaper } = useApp();
    const isHoveringRef = useRef(false); // Tracks state without forcing re-renders
    const didDragRef = useRef(false)
    const pointerTypeRef = useRef('mouse')
    const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const [showHint, setShowHint] = useState(false)
    const dismissHint = () => {
        if (hintTimerRef.current !== null) clearTimeout(hintTimerRef.current)
        hintTimerRef.current = null
        setShowHint(false)
    }

    useEffect(() => () => {
        if (hintTimerRef.current !== null) clearTimeout(hintTimerRef.current)
    }, [])
    const controls = useAnimationControls()
    const x = useMotionValue(0)
    const y = useMotionValue(0)
    const DEFAULT_WALLPAPER = 'https://res.cloudinary.com/dyyfvzis2/image/upload/v1784807608/BgImageLight_xrzkez.png';
    const isCustomTheme = wallpaper !== null && wallpaper !== DEFAULT_WALLPAPER;
    const isFolder = app.isFolder === true


    const getDraggedRect = (event: unknown): DOMRect | null => {
        const target = (event as { currentTarget?: EventTarget | null }).currentTarget
        return target instanceof HTMLElement ? target.getBoundingClientRect() : null
    }

    // Treat a drop as a hit when the dragged icon overlaps a trash target.
    const checkTrashIntersection = (event: unknown, info: PanInfo) => {
        const dockTrash = document.getElementById('trash-dock');
        const desktopTrash = document.getElementById('trash-desktop');
        const trashWindow = document.getElementById('trash-window');
        const draggedRect = getDraggedRect(event)

        const isOver = (el: HTMLElement | null) => {
            if (!el) return false;
            const rect = el.getBoundingClientRect();
            if (draggedRect) {
                return draggedRect.left < rect.right && draggedRect.right > rect.left &&
                    draggedRect.top < rect.bottom && draggedRect.bottom > rect.top
            }
            return info.point.x >= rect.left && info.point.x <= rect.right &&
                info.point.y >= rect.top && info.point.y <= rect.bottom
        };

        return isOver(dockTrash) || isOver(desktopTrash) || isOver(trashWindow);
    };

    const updateDropTargetHighlight = (event: unknown, info: PanInfo, includeFolders = true) => {
        const draggedRect = getDraggedRect(event)
        const draggedElement = (event as { currentTarget?: EventTarget | null }).currentTarget
        const selector = includeFolders
            ? '[data-folder-id], #trash-desktop, #trash-dock, #trash-window'
            : '#trash-desktop, #trash-dock, #trash-window'
        const targets = document.querySelectorAll<HTMLElement>(selector)
        targets.forEach(target => {
            if (target === draggedElement) return
            const rect = target.getBoundingClientRect()
            const isOver = draggedRect
                ? draggedRect.left < rect.right && draggedRect.right > rect.left &&
                    draggedRect.top < rect.bottom && draggedRect.bottom > rect.top
                : info.point.x >= rect.left && info.point.x <= rect.right &&
                    info.point.y >= rect.top && info.point.y <= rect.bottom
            target.classList.toggle(
                target.id === 'trash-dock' ? 'drop-target-retro-trash' : 'drop-target-retro',
                isOver,
            )
        })
    }

    const clearDropTargetHighlight = () => {
        document.querySelectorAll<HTMLElement>('[data-folder-id], #trash-desktop, #trash-dock, #trash-window')
            .forEach(target => target.classList.remove('drop-target-retro', 'drop-target-retro-trash'))
    }

    // Fires continuously while dragging
    const handleDrag = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if (!app.isDeletable) {
            clearDropTargetHighlight()
            return
        }
        
        const isIntersecting = checkTrashIntersection(event, info);
        updateDropTargetHighlight(event, info, !isFolder)
        
        // Only update the global context if the state actually changes
        if (isIntersecting !== isHoveringRef.current) {
            isHoveringRef.current = isIntersecting;
            setIsHoveringTrash(isIntersecting);
        }
    };

    const [isMobile, setIsMobile] = useState(false)

    const fitIconToCanvas = useCallback(() => {
        if (isDraggingRef.current) return
        const icon = iconRef.current
        const slot = icon?.offsetParent
        const desktop = constraintsRef.current
        if (!icon || !(slot instanceof HTMLElement) || !desktop) return

        const position = droppedPositionRef.current
        if (!position) {
            // Icons that haven't been moved should follow their grid slots.
            x.set(0)
            y.set(0)
            return
        }

        const bounds = desktop.getBoundingClientRect()
        const slotRect = slot.getBoundingClientRect()
        const left = Math.max(0, Math.min(position.left, bounds.width - icon.offsetWidth))
        const top = Math.max(0, Math.min(position.top, bounds.height - icon.offsetHeight))
        x.set(bounds.left + left - slotRect.left)
        y.set(bounds.top + top - slotRect.top)
    }, [constraintsRef, x, y])

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 640)
        check()
        window.addEventListener('resize', check)
        window.addEventListener('blur', clearDropTargetHighlight)
        return () => {
            window.removeEventListener('resize', check)
            window.removeEventListener('blur', clearDropTargetHighlight)
            clearDropTargetHighlight()
        }
    }, [])

    useLayoutEffect(() => {
        const slot = iconRef.current?.offsetParent
        if (!(slot instanceof HTMLElement)) return
        const previous = slotOffsetRef.current
        if (previous?.left === slot.offsetLeft && previous.top === slot.offsetTop) return
        slotOffsetRef.current = { left: slot.offsetLeft, top: slot.offsetTop }
        fitIconToCanvas()
    })

    useEffect(() => {
        const desktop = constraintsRef.current
        if (!desktop) return
        let frame = 0
        const handleResize = () => {
            // Run after Motion has adjusted its own drag constraints.
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(fitIconToCanvas)
        }

        window.addEventListener('resize', handleResize)
        const resizeObserver = typeof ResizeObserver !== 'undefined'
            ? new ResizeObserver(handleResize)
            : null
        resizeObserver?.observe(desktop)

        return () => {
            window.removeEventListener('resize', handleResize)
            resizeObserver?.disconnect()
            cancelAnimationFrame(frame)
        }
    }, [constraintsRef, fitIconToCanvas])

    // Checks if the mouse coordinates intersect with the Trash icon
    const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        isDraggingRef.current = false
        isHoveringRef.current = false
        setIsHoveringTrash(false)
        clearDropTargetHighlight()

        if (app.isDeletable && app.id && checkTrashIntersection(event, info) && onDropOnTrash) {
            onDropOnTrash(app.id)
            return
        }

        // Folder drop detection — scans folder icons and open folder windows.
        if (app.id && onDropOnFolder) {
            const folderEls = document.querySelectorAll('[data-folder-id], [data-folder-window-id]')
            for (const el of Array.from(folderEls)) {
                                const draggedRect = getDraggedRect(event)
                                const r = el.getBoundingClientRect()
                                const hit = draggedRect
                                        ? draggedRect.left < r.right && draggedRect.right > r.left &&
                                            draggedRect.top < r.bottom && draggedRect.bottom > r.top
                                        : info.point.x >= r.left && info.point.x <= r.right &&
                                            info.point.y >= r.top && info.point.y <= r.bottom
                if (hit) {
                    const folderId = el.getAttribute('data-folder-id') ?? el.getAttribute('data-folder-window-id')
                    if (folderId) onDropOnFolder(app.id, folderId)
                    return
                }
            }
        }

        const iconId = app.id ?? app.label
        const draggedElement = document.querySelector(`[data-desktop-icon-id="${CSS.escape(iconId)}"]`)
        if (!(draggedElement instanceof HTMLElement)) return

        const draggedRect = draggedElement.getBoundingClientRect()
        const desktopRect = constraintsRef.current?.getBoundingClientRect()
        const slot = draggedElement.offsetParent
        if (!desktopRect || !(slot instanceof HTMLElement)) return

        const slotRect = slot.getBoundingClientRect()
        droppedPositionRef.current = {
            left: slotRect.left + x.get() - desktopRect.left,
            top: slotRect.top + y.get() - desktopRect.top,
        }

        const otherRects = Array.from(document.querySelectorAll('[data-desktop-icon-id]'))
            .filter(element => element !== draggedElement)
            .map(element => element.getBoundingClientRect())
        const overlaps = (rect: DOMRect) => otherRects.some(other =>
            rect.left < other.right &&
            rect.right > other.left &&
            rect.top < other.bottom &&
            rect.bottom > other.top
        )

        if (!overlaps(draggedRect)) return

        const gap = 8
        const clampPosition = (position: { left: number; top: number }) => ({
            left: Math.max(desktopRect.left, Math.min(position.left, desktopRect.right - draggedRect.width)),
            top: Math.max(desktopRect.top, Math.min(position.top, desktopRect.bottom - draggedRect.height)),
        })
        const candidates = otherRects.flatMap(other => [
            { left: other.right + gap, top: draggedRect.top },
            { left: other.left - draggedRect.width - gap, top: draggedRect.top },
            { left: draggedRect.left, top: other.bottom + gap },
            { left: draggedRect.left, top: other.top - draggedRect.height - gap },
        ]).map(clampPosition)
        const candidate = candidates
            .filter(position => !overlaps(new DOMRect(position.left, position.top, draggedRect.width, draggedRect.height)))
            .sort((a, b) => {
                const distanceA = Math.hypot(a.left - draggedRect.left, a.top - draggedRect.top)
                const distanceB = Math.hypot(b.left - draggedRect.left, b.top - draggedRect.top)
                return distanceA - distanceB
            })[0]

        if (candidate) {
            droppedPositionRef.current.left += candidate.left - draggedRect.left
            droppedPositionRef.current.top += candidate.top - draggedRect.top
            void controls.start({
                x: x.get() + candidate.left - draggedRect.left,
                y: y.get() + candidate.top - draggedRect.top,
                transition: { type: 'spring', stiffness: 500, damping: 35 },
            })
        }
    }

    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (didDragRef.current) {
            event.preventDefault()
            didDragRef.current = false
            return
        }
        if (pointerTypeRef.current === 'touch' || event.detail === 0) {
            app.onClick?.()
        } else {
            event.currentTarget.focus()
        }
    }


    return (
        <motion.div
            ref={iconRef}
            data-desktop-icon-id={app.id ?? app.label}
            data-folder-id={isFolder && app.id ? app.id : undefined}
            id={app.label === 'Trash' ? 'trash-desktop' : undefined}
            drag={!isMobile}
            dragConstraints={constraintsRef}
            dragElastic={0.1}
            dragMomentum={false}
            animate={controls}
            style={{ x, y }}
            onPointerEnter={event => {
                if (event.pointerType !== 'mouse' || event.buttons !== 0 || isMobile) return
                dismissHint()
                hintTimerRef.current = setTimeout(() => {
                    hintTimerRef.current = null
                    setShowHint(true)
                }, 1000)
            }}
            onPointerLeave={dismissHint}
            onPointerDown={event => {
                dismissHint()
                didDragRef.current = false
                pointerTypeRef.current = event.pointerType
            }}
            onDragStart={() => {
                didDragRef.current = true
                isDraggingRef.current = true
            }}
            onDrag={handleDrag}       //    Track drag in real time
            onDragEnd={handleDragEnd}
            onClick={handleClick}
            onDoubleClick={() => {
                if (!didDragRef.current && pointerTypeRef.current !== 'touch') app.onClick?.()
            }}
            role="button"
            tabIndex={0}
            aria-label={`Open ${app.label}`}
            onBlur={dismissHint}
            onKeyDown={event => {
                dismissHint()
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    app.onClick?.()
                }
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            whileDrag={{ zIndex: 50, scale: 1.05 }}
            // className={`flex flex-col items-center justify-center w-24 h-24 gap-2 cursor-pointer group active:cursor-grabbing transition-colors absolute z-10 ${isPlainImageIcon ? 'hover:bg-transparent' : 'hover:bg-black/5 rounded-lg'}`}
                    // className={`flex flex-col items-center justify-center w-24 h-24 gap-2 cursor-pointer group active:cursor-grabbing transition-colors absolute z-10 hover:bg-black/4 rounded-lg`}

            className="desktop-icon absolute z-10 flex h-24 w-24 flex-col items-center justify-center gap-2 rounded-sm border border-transparent touch-manipulation cursor-pointer group active:cursor-grabbing transition-colors focus-visible:outline-2 focus-visible:outline-dashed focus-visible:outline-offset-2"
        >
            {/* <div className={`flex items-center justify-center overflow-hidden ${isPlainImageIcon ? 'w-12 h-12 bg-transparent border-0 shadow-none rounded-none' : 'w-14 h-14 bg-white border-2 border-primary shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] rounded-xl group-hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow'}`}></div> */}
            <div className={`flex items-center justify-center overflow-hidden 'w-12 h-12 bg-transparent border-0 shadow-none rounded-none group-hover:shadow-[0.5px_0.5px_0.5px_0.5px_rgba(0,0,0,1)] transition-shadow'}`}>
                {app.iconUrl ? (
                    <img src={app.iconUrl} alt={app.label} className={ 'w-12 h-12 object-contain'} draggable={false} />
                ) : (
                    <AppIcon name={app.label} className="w-8 h-8 text-primary" />
                )}
            </div>
            {/* <span className={`text-xs font-bold text-primary truncate max-w-full text-center select-none border border-transparent ${isPlainImageIcon ? 'bg-transparent px-0 py-0 rounded-none' : 'bg-background/80 px-2 py-0.5 rounded backdrop-blur-sm group-hover:border-primary/20'}`}></span> */}
            {/* <span className={`text-xs font-bold text-primary truncate max-w-full text-center select-none border border-transparent 'bg-transparent px-0 py-0 rounded-none`}> */}
            <span 
                className={`text-[11px] font-bold tracking-wide truncate max-w-full text-center select-none px-1 ${
                    isCustomTheme ? 'text-white' : 'text-primary'
                }`}
                style={isCustomTheme ? { textShadow: '0px 1px 3px rgba(0,0,0,0.8), 0px 1px 1px rgba(0,0,0,0.8)' } : {}}
            >
                {app.label}
            </span>
            {!isMobile && (
                <span
                    aria-hidden="true"
                    className={`desktop-icon-hint pointer-events-none absolute top-full left-1/2 -translate-x-1/2 whitespace-nowrap border px-1.5 py-0.5 font-mono text-[10px] leading-3 select-none transition-opacity duration-150 ${showHint ? 'opacity-100' : 'opacity-0'}`}
                >
                    Double-click to open
                </span>
            )}
        </motion.div>
    )
}
