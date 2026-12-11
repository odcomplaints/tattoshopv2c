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
  { title: 'Shard', date: new Date('2026-12-10'), style: 'Neo-Tribal', bodyPart: 'Flash design', image: '/assets/work/neotribal-767993.png' },
  { title: 'Briar', date: new Date('2026-11-04'), style: 'Tribal', bodyPart: 'Flash design', image: '/assets/work/IMG_8542%201.png' },
  { title: 'Splinter', date: new Date('2026-12-10'), style: 'Neo-Tribal', bodyPart: 'Flash design', image: '/assets/work/neotribal-767985.png' },
  { title: 'Ethereal', date: new Date('2026-11-20'), style: 'Fineline', bodyPart: 'Full body', image: '/assets/work/IMG_8999%201.png' },
]
