import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { Observer } from 'gsap/Observer'
import { useEffect, useMemo, useState } from 'react'

import { CyberFrame } from '../ui/cyber-frame'

import { email } from '@/constants/info'
import { splitFull, splitWords } from '@/lib/motion'

gsap.registerPlugin(Observer)

/** How many shapes to show on small screens (12 per row → 4 rows). */
const MOBILE_SHAPES = 48

/** From lg the 100 shapes sit in a square-ish 10 × 10 grid that always fits the section. */
const DESKTOP_COLS = 10

/** True from the `lg` breakpoint (1024px) and up. */
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setIsDesktop(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return isDesktop
}

export function Contact() {
  const isDesktop = useIsDesktop()

  const fills = useMemo(() => {
    const total = 100
    const whiteCount = Math.floor((total * 4) / 7)
    const blackCount = Math.floor((total * 2) / 7)
    const accentCount = total - whiteCount - blackCount
    const arr: string[] = [
      ...Array(whiteCount).fill('white'),
      ...Array(blackCount).fill('black'),
      ...Array(accentCount).fill('var(--accent)'),
    ]
    let seed = 12345
    const rand = (): number => {
      seed = (seed * 9301 + 29297) % 233280
      return seed / 233280
    }
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1))
      ;[arr[i], arr[j]] = [arr[j], arr[i]]
    }
    for (let row = 6; row < 8; row++) {
      for (let col = 0; col < 4; col++) {
        const idx = row * DESKTOP_COLS + col
        if (idx < arr.length) arr[idx] = 'white'
      }
    }
    return arr
  }, [])

  useGSAP(
    () => {
      const p = document.querySelector<HTMLElement>('#contact p')
      const frames = gsap.utils.toArray<HTMLElement>('#contact .size-1\\/12')
      const h1 = document.querySelector<HTMLElement>('#contact h1')
      if (!p || !h1 || frames.length === 0) return

      const splitP = splitWords(p)

      const splitH1 = splitFull(h1)

      gsap.set(splitP.chars, { opacity: 0, y: 20 })
      gsap.set(frames, { opacity: 0, scale: 0.96 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 90%',
          end: 'bottom 120%',
          scrub: true,
          toggleActions: 'play none none reverse',
        },
      })

      tl.to(splitP.chars, {
        opacity: 1,
        y: 0,
        stagger: 0.02,
        duration: 0.6,
        ease: 'steps(1)',
      }).to(
        frames,
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: { amount: 0.9, from: 'random' },
          ease: 'none',
        },
        '<0.15'
      )

      gsap.set(splitH1.chars, { opacity: 0, y: 20 })

      gsap.to(splitH1.chars, {
        opacity: 1,
        y: 0,
        stagger: 0.02,
        duration: 0.8,
        ease: 'steps(1)',
        scrollTrigger: {
          trigger: h1,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      })

      const observers = frames.map((frame) =>
        Observer.create({
          target: frame,
          type: 'pointer',
          onHover: () =>
            gsap.to(frame, {
              scale: 0.75,
              duration: 0.01,
              ease: 'steps(1)',
              overwrite: 'auto',
            }),
          onHoverEnd: () =>
            gsap.to(frame, {
              scale: 1,
              duration: 0.01,
              ease: 'steps(1)',
              overwrite: 'auto',
            }),
        })
      )

      return () => {
        splitP.revert()
        splitH1.revert()
        observers.forEach((o) => o.kill())
      }
    },
    { dependencies: [isDesktop] }
  )

  return (
    <section
      id="contact"
      data-section="contact"
      className="relative z-70 flex min-h-svh grid-cols-2 items-center justify-center gap-3 px-6 max-lg:flex-col max-lg:items-stretch max-lg:justify-center max-lg:gap-6 max-lg:py-10 lg:grid"
    >
      <div className="start-0 bottom-0 z-20 flex flex-col flex-1 justify-between gap-6 lg:h-full lg:gap-0">
        <div className="h-auto w-full bg-white p-4 sm:p-6 lg:h-2/3 lg:w-4/6 lg:p-8">
          <p className="max-w-4xl text-start text-[1.0625rem] sm:text-xl lg:text-2xl xl:text-4xl">
            You bring the vision, I’ll own the build. From architecture to launch, turning your
            project into a live service that holds, scales, and ships.
          </p>
        </div>
        <div className="lg:m-10">
          <div
            aria-hidden="true"
            className="contact-cta-hint mb-2 inline-flex items-start gap-2 select-none sm:mb-3"
          >
            <span className="font-ticking text-xs font-semibold tracking-[0.22em] text-accent uppercase sm:text-sm">
              Click Here
            </span>
            <svg
              viewBox="0 0 40 28"
              width={40}
              height={28}
              fill="none"
              className="mt-1 shrink-0 text-accent"
            >
              <rect x="0.5" y="4.5" width="3" height="3" fill="currentColor" />
              <path
                d="M3.5 6H23L31 14V25"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                d="M26 20L31 25L36 20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
          </div>
          <h1 className="max-w-7xl text-start text-foreground max-sm:text-5xl sm:max-lg:text-6xl lg:text-7xl xl:text-8xl">
            <a
              href={`mailto:${email}`}
              aria-label={`Email ${email}`}
              className="relative inline-block max-w-full cursor-pointer decoration-accent decoration-2 underline-offset-8 hover:underline focus-visible:underline"
            >
              <span className="contact-base-text outer-stroke-fill-2 block max-lg:[filter:none]!">
                Let’s Work Together
              </span>
              <span aria-hidden="true" className="contact-ray-mask">
                <span className="contact-ray-text">Let’s Work Together</span>
              </span>
            </a>
          </h1>
        </div>
      </div>

      {/*
        Small screens: the shapes fill the full width below the text (12 per row, no gaps).
        lg and up: a 10 × 10 grid inside a box that fills its column. The grid is 4:5 and as wide as
        the column or as tall as the section allows (container units), so it scales down to fit
        and never overflows. From lg up to xl the chamfers use a smaller scale (xl+ keeps the
        global --ui-scale), because the cells are narrower there.
      */}
      <div className="flex h-auto w-full flex-wrap content-start gap-0 p-0 max-lg:order-first lg:size-full lg:content-center lg:items-center lg:justify-center lg:p-10 lg:[container-type:size]">
        <div className="contents lg:grid lg:aspect-[4/5] lg:w-[min(100cqw,80cqh)] lg:grid-cols-10 lg:grid-rows-10 lg:gap-2 max-xl:lg:[--ui-scale:0.7] xl:gap-3">
          {(isDesktop ? fills : fills.slice(0, MOBILE_SHAPES)).map((fill, i) => (
            <CyberFrame
              key={i}
              className="size-1/12 hover:scale-75 max-lg:aspect-square max-lg:h-auto lg:size-full"
              chamferX={isDesktop ? 40 : 14}
              chamferY={isDesktop ? 30 : 12}
              strokeWidth={0}
              stroke="transparent"
              fill={fill}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
