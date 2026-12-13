/**
 * Feste Bilderliste für den Startseiten-Slider.
 *
 * Die Bilddateien liegen in `public/assets/slider/`, sofern kein Work-Bild wiederverwendet wird.
 * Um ein Bild aus dem Slider zu entfernen: Eintrag hier löschen (Datei kann bleiben oder gelöscht werden).
 * Um ein neues Bild hinzuzufügen: Datei nach `public/assets/slider/` kopieren und hier einen neuen Eintrag ergänzen.
 * Die Reihenfolge hier bestimmt die Reihenfolge im Slider.
 */
export type SliderItem = {
  title: string
  date: Date
  style: string
  bodyPart: string
  /** Absolute URL or a path under public/ */
  image: string
  zoom?: number
  offsetY?: number
  mono?: boolean
}

export const sliderImages: SliderItem[] = [
  { title: 'Cocoon', date: new Date('2026-12-13'), style: 'Neo-Tribal', bodyPart: 'Flash design', image: '/assets/slider/neotribal-cocoon.png' },
  { title: 'Braid', date: new Date('2026-12-13'), style: 'Neo-Tribal', bodyPart: 'Flash design', image: '/assets/slider/neotribal-braid.png' },
  { title: 'Pike', date: new Date('2026-12-13'), style: 'Neo-Tribal', bodyPart: 'Flash design', image: '/assets/slider/neotribal-pike.png' },
  { title: 'Quill', date: new Date('2026-12-13'), style: 'Neo-Tribal', bodyPart: 'Flash design', image: '/assets/slider/neotribal-quill.png' },
  { title: 'Mast', date: new Date('2026-12-13'), style: 'Neo-Tribal', bodyPart: 'Flash design', image: '/assets/slider/neotribal-mast.png' },
  { title: 'Reed', date: new Date('2026-12-13'), style: 'Neo-Tribal', bodyPart: 'Flash design', image: '/assets/slider/neotribal-reed.png' },
  { title: 'Flare', date: new Date('2026-12-13'), style: 'Neo-Tribal', bodyPart: 'Flash design', image: '/assets/slider/neotribal-flare.png' },
]
