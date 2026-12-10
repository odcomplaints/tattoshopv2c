import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Layout } from '../components/Layout'
import InfiniteMenu from '../components/InfiniteMenu'
import type { InfiniteMenuItem } from '../components/InfiniteMenu'
import { moodboardImages } from '../data/tattooStyles'
import { flashSettings } from '../data/flashSettings'
import { responsiveImage } from '../lib/image'
import { useLanguage } from '../context/LanguageContext'
import type { Language } from '../i18n/translations'

const FLASH_COPY: Record<Language, {
  empty: string
  back: string
  close: string
  hitMeUp: string
  useAsReference: string
  emailButton: string
  bookButton: string
  mailSubject: (title: string) => string
  mailBody: (url: string) => string
}> = {
  en: {
    empty: 'No flash designs available right now.',
    back: 'Back',
    close: 'Close',
    hitMeUp: 'Hit me up!',
    useAsReference: 'Use this design as a reference',
    emailButton: 'Request via email',
    bookButton: 'Book an appointment',
    mailSubject: (title) => `Flash design request${title ? `: ${title}` : ''}`,
    mailBody: (url) => `Hi, I'm interested in this flash design:\n${url}\n\nMy ideas:\n`,
  },
  de: {
    empty: 'Zurzeit sind keine Flash-Motive verfügbar.',
    back: 'Zurück',
    close: 'Schließen',
    hitMeUp: 'Hit me up!',
    useAsReference: 'Dieses Design als Referenz verwenden',
    emailButton: 'Anfrage per E-Mail',
    bookButton: 'Direkt Termin buchen',
    mailSubject: (title) => `Anfrage zu Flash-Design${title ? `: ${title}` : ''}`,
    mailBody: (url) => `Hi, ich interessiere mich für dieses Flash-Design:\n${url}\n\nMeine Wunschvorstellungen:\n`,
  },
}

const INTRO_TEXT = 'A growing collection of designs, flashes and references.'
const TYPE_SPEED_MS = 35
const HOLD_MS = 2400
const FADE_OUT_MS = 600
const STUDIO_EMAIL = 'od.complaints@gmail.com'

export function StylesPage() {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const copy = FLASH_COPY[language]
  const [introText, setIntroText] = useState('')
  const [introVisible, setIntroVisible] = useState(false)
  const [showIntro, setShowIntro] = useState(false)
  const [menuVisible, setMenuVisible] = useState(false)
  const [viewMode, setViewMode] = useState<'spin' | 'grid'>('spin')
  const [selectedItem, setSelectedItem] = useState<InfiniteMenuItem | null>(null)

  const menuItems: InfiniteMenuItem[] = useMemo(
    () => moodboardImages
      .filter((img) => !flashSettings.hidden.includes(img.src))
      .map((img) => ({ image: img.src, title: img.alt ?? '' })),
    [],
  )
  const headIndex = flashSettings.head ? menuItems.findIndex((item) => item.image === flashSettings.head) : -1

  useEffect(() => {
    setShowIntro(true)
    setIntroVisible(true)
    setMenuVisible(false)
    setIntroText('')

    let i = 0
    const typeInterval = setInterval(() => {
      i += 1
      setIntroText(INTRO_TEXT.slice(0, i))
      if (i >= INTRO_TEXT.length) {
        clearInterval(typeInterval)
      }
    }, TYPE_SPEED_MS)

    return () => clearInterval(typeInterval)
  }, [])

  useEffect(() => {
    if (introText !== INTRO_TEXT) return

    const holdTimeout = setTimeout(() => {
      setIntroVisible(false)
    }, HOLD_MS)

    return () => {
      clearTimeout(holdTimeout)
    }
  }, [introText])

  useEffect(() => {
    if (introVisible || !showIntro) return
    const revealTimeout = setTimeout(() => setMenuVisible(true), FADE_OUT_MS)
    const removeTimeout = setTimeout(() => setShowIntro(false), FADE_OUT_MS)
    return () => {
      clearTimeout(revealTimeout)
      clearTimeout(removeTimeout)
    }
  }, [introVisible, showIntro])

  return (
    <Layout
      title="Moodboard | OD COMPLAINTS"
      description="Ein gemeinsames Moodboard mit Designs, Flashes und Referenzen von OD COMPLAINTS."
      hideChrome
    >
      <div className="relative h-[100dvh] w-screen overflow-hidden bg-neutral-950">
        {viewMode === 'spin' && menuItems.length > 0 && (
          <div
            className={`h-full w-full [filter:invert(1)_brightness(1.1)] transition-opacity duration-[1400ms] ease-out ${menuVisible ? 'opacity-100' : 'opacity-0'}`}
          >
            <InfiniteMenu
              items={menuItems}
              backgroundColor="#ffffff"
              subdivisions={2}
              initialItemIndex={headIndex >= 0 ? headIndex : undefined}
              scale={1.2}
              showLabels={false}
              actionLabel="HMU!"
              onItemOpen={(item) => setSelectedItem(item)}
            />
          </div>
        )}

        {menuItems.length === 0 && (
          <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-neutral-300">
            {copy.empty}
          </p>
        )}

        {viewMode === 'grid' && (
          <div className="h-full w-full overflow-y-auto bg-neutral-950 px-4 pb-10 pt-24 sm:px-8">
            <div className="mx-auto grid max-w-5xl grid-cols-3 gap-2 sm:gap-4">
              {menuItems.map((menuItem, index) => (
                <button
                  key={`${menuItem.image}-${index}`}
                  type="button"
                  onClick={() => setSelectedItem(menuItem)}
                  className="group relative aspect-square overflow-hidden bg-neutral-950"
                >
                  {/* mix-blend-lighten: inverted white backgrounds (#000) take on the page black, like transparent flashes. */}
                  <img
                    {...responsiveImage(menuItem.image, '(min-width: 1024px) 330px, 33vw')}
                    alt={menuItem.title ?? ''}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover mix-blend-lighten [filter:invert(1)_brightness(1.1)] transition-transform duration-200 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            if (window.history.length > 1) {
              navigate(-1)
            } else {
              navigate('/')
            }
          }}
          aria-label={copy.back}
          className="absolute left-5 top-5 z-30 flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-100 transition-colors hover:text-accent sm:left-8 sm:top-8"
        >
          <span aria-hidden="true">&larr;</span> {copy.back}
        </button>

        {menuVisible && (
          <button
            type="button"
            onClick={() => setViewMode((mode) => (mode === 'grid' ? 'spin' : 'grid'))}
            className="absolute left-1/2 top-5 z-30 -translate-x-1/2 animate-[fade-in_0.6s_ease] border border-neutral-700 px-3 py-1.5 text-xs uppercase tracking-widest text-neutral-100 transition-colors hover:border-accent hover:text-accent sm:top-8 lg:left-auto lg:right-8 lg:translate-x-0"
          >
            {viewMode === 'grid' ? 'Spin' : 'Grid'}
          </button>
        )}

        {showIntro && (
          <div
            className={`pointer-events-none absolute inset-x-0 top-1/2 z-30 flex -translate-y-1/2 justify-center px-6 text-center transition-opacity duration-[600ms] ease-out ${introVisible ? 'opacity-100' : 'opacity-0'}`}
          >
            <p className="max-w-md text-sm uppercase tracking-widest text-neutral-100 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-base">
              {introText}
              <span className="inline-block w-[0.5ch] animate-pulse">|</span>
            </p>
          </div>
        )}

        {selectedItem && (
          <div
            className="fixed inset-0 z-40 flex items-center justify-center bg-neutral-950/90 p-6"
            onClick={() => setSelectedItem(null)}
          >
            <div
              className="relative flex w-full max-w-sm flex-col items-center gap-6 border border-neutral-800 bg-neutral-950 p-6 text-center"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                {...responsiveImage(selectedItem.image, '336px')}
                alt=""
                className="max-h-[40vh] w-full object-contain mix-blend-lighten [filter:invert(1)_brightness(1.1)]"
              />
              <div>
                <p className="text-lg font-black uppercase tracking-widest text-accent">{copy.hitMeUp}</p>
                <p className="mt-2 text-xs uppercase tracking-widest text-neutral-400">
                  {copy.useAsReference}
                </p>
              </div>

              <div className="flex w-full flex-col gap-3">
                <a
                  href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
                    copy.mailSubject(selectedItem.title ?? ''),
                  )}&body=${encodeURIComponent(
                    copy.mailBody(new URL(selectedItem.image, window.location.origin).href),
                  )}`}
                  className="w-full border border-accent px-5 py-3 text-xs uppercase tracking-widest text-neutral-100 transition-colors hover:border-neutral-100"
                >
                  {copy.emailButton}
                </a>
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/booking?ref=${encodeURIComponent(selectedItem.image)}&title=${encodeURIComponent(selectedItem.title ?? '')}`,
                    )
                  }
                  className="w-full border border-neutral-700 px-5 py-3 text-xs uppercase tracking-widest text-neutral-100 transition-colors hover:border-neutral-100"
                >
                  {copy.bookButton}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label={copy.close}
                className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full border border-neutral-700 bg-neutral-950 text-lg leading-none text-neutral-100 transition-colors hover:text-accent"
              >
                &times;
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
