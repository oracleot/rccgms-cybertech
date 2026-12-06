export type WallpaperPreset = "none" | "christmas" | "easter" | "worship"
export type WallpaperMode = "automatic" | "manual" | "custom"

export interface TimerWallpaperSettings {
  enabled: boolean
  mode: WallpaperMode
  preset: WallpaperPreset
  customUrl: string | null
}

export const DEFAULT_TIMER_WALLPAPER_SETTINGS: TimerWallpaperSettings = {
  enabled: true,
  mode: "automatic",
  preset: "worship",
  customUrl: null,
}

export const wallpaperPresets: Array<{
  value: WallpaperPreset
  label: string
  description: string
  css: string
}> = [
  { value: "none", label: "No wallpaper", description: "Use the normal dashboard background", css: "linear-gradient(135deg, hsl(var(--card)), hsl(var(--background)))" },
  { value: "worship", label: "Worship night", description: "A calm violet and indigo atmosphere", css: "radial-gradient(circle at 18% 15%, rgba(139,92,246,.42), transparent 34%), radial-gradient(circle at 88% 80%, rgba(59,130,246,.34), transparent 38%), linear-gradient(135deg, #09051d, #171044 55%, #080b1e)" },
  { value: "christmas", label: "Christmas", description: "Warm red, green, and golden lights", css: "radial-gradient(circle at 18% 18%, rgba(250,204,21,.42), transparent 25%), radial-gradient(circle at 82% 78%, rgba(239,68,68,.4), transparent 32%), linear-gradient(135deg, #19090f, #123b2b 58%, #261109)" },
  { value: "easter", label: "Easter", description: "Soft spring colours with a sunrise glow", css: "radial-gradient(circle at 50% 0%, rgba(253,224,71,.42), transparent 34%), radial-gradient(circle at 10% 85%, rgba(244,114,182,.32), transparent 34%), linear-gradient(135deg, #21143b, #3b2450 52%, #172d46)" },
]

function dateOnly(value: Date) {
  return new Date(value.getFullYear(), value.getMonth(), value.getDate())
}

function addDays(value: Date, days: number) {
  const result = new Date(value)
  result.setDate(result.getDate() + days)
  return result
}

function easterSunday(year: number) {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31)
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return new Date(year, month - 1, day)
}

export function automaticWallpaperPreset(now = new Date()): WallpaperPreset {
  const today = dateOnly(now)
  if (today.getMonth() === 11) return "christmas"

  const easter = easterSunday(today.getFullYear())
  if (today >= addDays(easter, -7) && today <= addDays(easter, 1)) return "easter"
  return "worship"
}

export function resolveWallpaperPreset(settings: TimerWallpaperSettings, now = new Date()) {
  if (!settings.enabled) return "none" as WallpaperPreset
  if (settings.mode === "automatic") return automaticWallpaperPreset(now)
  return settings.preset
}

export function getWallpaperCss(preset: WallpaperPreset) {
  return wallpaperPresets.find((item) => item.value === preset)?.css ?? wallpaperPresets[0].css
}
