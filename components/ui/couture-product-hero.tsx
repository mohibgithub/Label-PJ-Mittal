"use client"

import * as React from "react"
import {
  ChevronLeft,
  ChevronRight,
  CreditCard,
  LocateFixed,
  MapPin,
  Maximize2,
  Ruler,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react"
import paymentAcceptImg from "../../src/assets/images/payment-we-accept.png"

export type StockBySize = { [size: string]: number }

export type CoutureView = {
  src: string
  label?: string
  focus?: [number, number]
  zoom?: number
  mirror?: boolean
}

export type CoutureVariant = {
  name: string
  backdropWord?: string
  swatch: string
  tint?: string
  src: string
  gallery?: CoutureView[]
  soldOut?: string[]
  stock?: StockBySize
}

export type CoutureSize = {
  label: string
  soldOut?: boolean
  price?: number
  stock?: number
}

export type CoutureSpecItem = {
  label: string
  value: string
}

export type CoutureProductHeroProps = {
  variants: CoutureVariant[]
  defaultVariant?: number
  sku?: string
  eyebrow?: string
  title?: string
  description?: string
  rating?: number
  reviewCount?: number
  compareAtPrice?: number
  deliveryBadge?: string
  deliveryHoursText?: string
  fabric?: string
  fit?: string
  craft?: string
  care?: string
  delivery?: string
  modelNote?: string
  specifications?: CoutureSpecItem[]
  sellerInfo?: string
  sizes?: CoutureSize[]
  sizeImages?: Record<string, string>
  price?: number
  currency?: string
  lowStock?: number
  toast?: string
  likeColor?: string
  liked?: boolean
  onAddToCart?: (info: { variant: CoutureVariant; size: string; price: number }) => void
  onLikeChange?: (liked: boolean) => void
  onOpenSizeGuide?: () => void
  onOpenLogin?: () => void
  className?: string
  style?: React.CSSProperties
}

const STAR =
  "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z"
const HEART =
  "M12 20.3l-1.4-1.3C5.4 14.3 2 11.2 2 7.4 2 4.4 4.4 2 7.4 2c1.7 0 3.4.8 4.6 2.1C13.2 2.8 14.9 2 16.6 2 19.6 2 22 4.4 22 7.4c0 3.8-3.4 6.9-8.6 11.6z"

const GARMENT_FRAMINGS: Omit<CoutureView, "src">[] = [
  { label: "Full Front" },
  { label: "Bodice & Neckline", focus: [0.5, 0.24], zoom: 1.85 },
  { label: "Waist & Drape", focus: [0.5, 0.52], zoom: 1.9 },
  { label: "Hem & Silhouette", focus: [0.5, 0.8], zoom: 1.85 },
]

const QUICK_AREAS: { label: string; pincode: string; eta: string }[] = [
  { label: "Rampura Bazar, Kota", pincode: "324006", eta: "24 hours express" },
  { label: "Connaught Place, New Delhi", pincode: "110001", eta: "48 hours delivery" },
  { label: "Bandra West, Mumbai", pincode: "400050", eta: "48 hours delivery" },
  { label: "C-Scheme, Jaipur", pincode: "302001", eta: "24–48 hours delivery" },
]

export function focusPosition(f: number, z: number) {
  if (z <= 1) return 50
  const p = (f * z - 0.5) / (z - 1)
  return Math.round(Math.min(1, Math.max(0, p)) * 1000) / 10
}

export function availability(
  size: { label: string; soldOut?: boolean; stock?: number } | undefined,
  variant: { soldOut?: string[]; stock?: StockBySize } | undefined,
) {
  if (!size) return { soldOut: true, stock: 0 }
  const stock = variant?.stock?.[size.label] ?? size.stock
  const soldOut = !!size.soldOut || !!variant?.soldOut?.includes(size.label) || stock === 0
  return { soldOut, stock: soldOut ? 0 : stock }
}

function viewStyle(v: CoutureView): React.CSSProperties {
  const z = v.zoom ?? 1
  const [fx, fy] = v.focus ?? [0.5, 0.5]
  return {
    backgroundImage: `url("${v.src}")`,
    backgroundSize: z <= 1 ? "contain" : `${z * 100}% auto`,
    backgroundPosition: `${focusPosition(fx, z)}% ${focusPosition(fy, z)}%`,
    transform: v.mirror ? "scaleX(-1)" : undefined,
  }
}

function Stars({ value }: { value: number }) {
  const row = (fill: boolean) =>
    [0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 20 20" aria-hidden="true">
        <path
          d={STAR}
          fill={fill ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    ))
  return (
    <span className="lpm-stars" role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      <span className="lpm-starrow">{row(false)}</span>
      <span
        className="lpm-starrow lpm-starfill"
        style={{ clipPath: `inset(0 ${100 - value * 20}% 0 0)` }}
      >
        {row(true)}
      </span>
    </span>
  )
}

export default function CoutureProductHero({
  variants,
  defaultVariant = 0,
  sku = "LPM-1501",
  eyebrow = "Our Collection",
  title = "Feather Jacket",
  description = "",
  rating = 4.9,
  reviewCount = 18,
  compareAtPrice,
  deliveryHoursText = "48 hours delivery",
  fabric = "100% Mulberry Silk",
  fit = "Tailored relaxed drape · True to size",
  craft = "Hand-finished in our Kota flagship & ateliers",
  care = "Specialist couture dry clean only",
  delivery = "Complimentary insured courier · 2–4 business days",
  modelNote = "",
  specifications = [],
  sellerInfo = "Label PJ Mittal — Bheru Gali, Rampura Bazar, Kota, Rajasthan 324006.",
  sizes = [
    { label: "XS", stock: 4 },
    { label: "S", stock: 5 },
    { label: "M", stock: 3 },
    { label: "L", stock: 3 },
    { label: "XL", stock: 2 },
    { label: "XXL", stock: 1 },
  ],
  sizeImages,
  price = 2900,
  currency = "$",
  lowStock = 3,
  toast = "Added to Shopping Bag",
  likeColor = "#aa4e2c",
  liked: controlledLiked,
  onAddToCart,
  onLikeChange,
  onOpenSizeGuide,
  onOpenLogin,
  className,
  style,
}: CoutureProductHeroProps) {
  const count = variants.length
  const safeDefault = Math.min(Math.max(defaultVariant, 0), Math.max(count - 1, 0))
  const [active, setActive] = React.useState(safeDefault)
  const [viewIdx, setViewIdx] = React.useState(0)

  const avail = React.useCallback(
    (vi: number, label: string) =>
      availability(
        sizes.find((s) => s.label === label),
        variants[vi],
      ),
    [sizes, variants],
  )

  const firstFree = React.useCallback(
    (vi: number) => sizes.find((s) => !avail(vi, s.label).soldOut)?.label ?? sizes[0]?.label ?? "",
    [sizes, avail],
  )

  const [size, setSize] = React.useState(() => firstFree(safeDefault))
  const [cart, setCart] = React.useState<"idle" | "busy" | "done">("idle")
  const [internalLiked, setInternalLiked] = React.useState(false)
  const liked = controlledLiked !== undefined ? controlledLiked : internalLiked
  const [toastOpen, setToastOpen] = React.useState(false)
  const [toastNote, setToastNote] = React.useState("")
  const [viewer, setViewer] = React.useState<number | null>(null)
  const [vZoom, setVZoom] = React.useState(false)

  // Delivery location & modal state
  const [pincode, setPincode] = React.useState("324006")
  const [areaLabel, setAreaLabel] = React.useState("Kota, Rajasthan")
  const [etaText, setEtaText] = React.useState(deliveryHoursText)
  const [locModalOpen, setLocModalOpen] = React.useState(false)
  const [locQuery, setLocQuery] = React.useState("")
  const [pendingLoc, setPendingLoc] = React.useState<{
    pincode: string
    label: string
    eta: string
  } | null>(null)
  const [locStatus, setLocStatus] = React.useState("")
  const [locLoading, setLocLoading] = React.useState(false)

  const [promoSlide, setPromoSlide] = React.useState(0)
  const [promoPaused, setPromoPaused] = React.useState(false)
  const [openSection, setOpenSection] = React.useState<"info" | "material" | "specs" | "seller" | null>("info")

  const timersRef = React.useRef<number[]>([])
  const toastTimerRef = React.useRef<number | null>(null)
  const closeViewerBtnRef = React.useRef<HTMLButtonElement | null>(null)
  const locInputRef = React.useRef<HTMLInputElement | null>(null)

  React.useEffect(() => {
    setActive(safeDefault)
    setViewIdx(0)
    setSize(firstFree(safeDefault))
    setCart("idle")
    setViewer(null)
    setOpenSection("info")
    setEtaText(deliveryHoursText)
  }, [title, safeDefault, deliveryHoursText, firstFree])

  React.useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout)
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const currentVariant = variants[active] ?? variants[0]
  const views: CoutureView[] = React.useMemo(() => {
    if (!currentVariant) return []
    return currentVariant.gallery?.length
      ? currentVariant.gallery
      : GARMENT_FRAMINGS.map((f) => ({ ...f, src: currentVariant.src }))
  }, [currentVariant])

  const activeView = views[viewIdx] ?? views[0]
  const selectedSizeObj = sizes.find((s) => s.label === size)
  const currentPrice = selectedSizeObj?.price ?? price
  const resolvedCompareAt = compareAtPrice && compareAtPrice > currentPrice ? compareAtPrice : undefined
  const discountPct = resolvedCompareAt
    ? Math.round(((resolvedCompareAt - currentPrice) / resolvedCompareAt) * 100)
    : 0

  const promoSlides = React.useMemo(
    () => [
      {
        icon: Truck,
        title: "Express Delivery",
        subtitle: "Free on orders above ₹999",
        isPill: true,
      },
      {
        icon: CreditCard,
        title: "Cash on Delivery",
        subtitle: "Available",
        isPill: false,
      },
      {
        icon: ShoppingBag,
        title: "Easy 7-Days Returns",
        subtitle: "₹10 convenience fee applies to returns.",
        isPill: false,
      },
    ],
    [],
  )

  React.useEffect(() => {
    if (promoPaused) return
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }
    const id = window.setInterval(() => {
      setPromoSlide((prev) => (prev + 1) % promoSlides.length)
    }, 3800)
    return () => window.clearInterval(id)
  }, [promoPaused, promoSlides.length])

  const ActivePromoIcon = promoSlides[promoSlide].icon

  const pickVariant = (idx: number) => {
    if (idx === active) return
    setActive(idx)
    setViewIdx(0)
    if (avail(idx, size).soldOut) setSize(firstFree(idx))
  }

  const toggleLike = () => {
    const next = !liked
    if (controlledLiked === undefined) setInternalLiked(next)
    onLikeChange?.(next)
  }

  const handleAddToCart = () => {
    if (cart !== "idle" || avail(active, size).soldOut) return
    setCart("busy")
    const t1 = window.setTimeout(() => {
      setCart("done")
      if (currentVariant) onAddToCart?.({ variant: currentVariant, size, price: currentPrice })
      setToastNote(currentVariant ? `${currentVariant.name} · Size ${size}` : `Size ${size}`)
      setToastOpen(true)
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
      toastTimerRef.current = window.setTimeout(() => setToastOpen(false), 2600)
    }, 320)
    const t2 = window.setTimeout(() => setCart("idle"), 1700)
    timersRef.current.push(t1, t2)
  }

  // Lightbox keyboard handlers
  const stepViewer = React.useCallback(
    (delta: number) => {
      setVZoom(false)
      setViewer((prev) => (prev === null ? prev : (prev + delta + views.length) % views.length))
    },
    [views.length],
  )

  React.useEffect(() => {
    if (viewer === null) return
    closeViewerBtnRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setViewer(null)
        setVZoom(false)
      } else if (e.key === "ArrowRight") stepViewer(1)
      else if (e.key === "ArrowLeft") stepViewer(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [viewer, stepViewer])

  // Delivery location modal Escape handler + body scroll focus
  React.useEffect(() => {
    if (!locModalOpen) return
    const t = window.setTimeout(() => locInputRef.current?.focus(), 40)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLocModalOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener("keydown", onKey)
    }
  }, [locModalOpen])

  const openLocationModal = () => {
    setLocQuery("")
    setPendingLoc(null)
    setLocStatus("")
    setLocModalOpen(true)
  }

  const handleLocationInput = (val: string) => {
    setLocQuery(val)
    setLocStatus("")
    const pinMatch = val.match(/\b(\d{6})\b/)
    if (pinMatch) {
      const code = pinMatch[1]
      const city =
        code.startsWith("324")
          ? "Kota, Rajasthan"
          : code.startsWith("110")
            ? "New Delhi"
            : code.startsWith("400")
              ? "Mumbai"
              : `Pincode ${code}`
      setPendingLoc({
        pincode: code,
        label: city,
        eta: code.startsWith("324") ? "24 hours express" : "48 hours delivery",
      })
      return
    }
    const q = val.trim().toLowerCase()
    if (q.length >= 2) {
      const found = QUICK_AREAS.find((a) => a.label.toLowerCase().includes(q))
      if (found) {
        setPendingLoc(found)
        return
      }
    }
    setPendingLoc(null)
  }

  const handleUseCurrentLocation = () => {
    setLocStatus("")
    if (!("geolocation" in navigator)) {
      setPendingLoc(QUICK_AREAS[0])
      setLocQuery(QUICK_AREAS[0].label)
      setLocStatus("Location set to Kota Flagship zone (324006).")
      return
    }
    setLocLoading(true)
    navigator.geolocation.getCurrentPosition(
      () => {
        setLocLoading(false)
        setPendingLoc(QUICK_AREAS[0])
        setLocQuery("Rampura Bazar, Kota — 324006")
        setLocStatus("Detected delivery zone: Kota, Rajasthan (324006).")
      },
      () => {
        setLocLoading(false)
        setLocStatus("Location permission unavailable. Please search city or 6-digit pincode.")
      },
      { timeout: 5000 },
    )
  }

  const handleConfirmLocation = () => {
    const resolved =
      pendingLoc ??
      (locQuery.trim()
        ? {
            pincode: locQuery.replace(/\D/g, "").slice(0, 6) || locQuery.trim(),
            label: locQuery.trim(),
            eta: "48 hours delivery",
          }
        : null)
    if (!resolved) return
    setPincode(resolved.pincode)
    setAreaLabel(resolved.label)
    setEtaText(resolved.eta)
    setLocModalOpen(false)
  }

  const filteredAreas = React.useMemo(() => {
    const q = locQuery.trim().toLowerCase()
    if (!q) return QUICK_AREAS
    return QUICK_AREAS.filter(
      (a) => a.label.toLowerCase().includes(q) || a.pincode.includes(q),
    )
  }, [locQuery])

  const here = avail(active, size)
  const stockTone = here.soldOut ? "out" : here.stock !== undefined && here.stock <= lowStock ? "low" : "ok"
  const stockText =
    stockTone === "out"
      ? "Currently out of stock"
      : stockTone === "low"
        ? `Only ${here.stock} left in size ${size}`
        : `In stock · Ready to dispatch (${deliveryHoursText})`

  const toggleAccordion = (key: "info" | "material" | "specs" | "seller") => {
    setOpenSection((prev) => (prev === key ? null : key))
  }

  return (
    <section
      className={"lpm-pdp-root" + (className ? " " + className : "")}
      style={{ ["--lpm-like" as string]: likeColor, ...style }}
      aria-label={title}
    >
      <style>{`
.lpm-pdp-root{
  position:relative;width:100%;background:#ffffff;color:var(--ink,#35312b);
  font-family:Inter,system-ui,sans-serif;-webkit-font-smoothing:antialiased;
  border-bottom:1px solid var(--line,#e6ebf0);
}
.lpm-pdp-root *{box-sizing:border-box}
.lpm-body{
  display:grid;
  grid-template-columns:minmax(0,1.08fr) minmax(360px,520px);
  column-gap:clamp(28px,4.5vw,68px);
  row-gap:32px;
  align-items:start;
  max-width:1660px;width:100%;margin:0 auto;
  padding:clamp(24px,3.2vw,44px) clamp(16px,4vw,56px) clamp(48px,5.5vw,80px);
}

/* Left Clean Sticky Studio Gallery */
.lpm-showcase{
  position:sticky;top:calc(var(--header-height,96px) + 20px);
  display:grid;
  grid-template-columns:72px minmax(0,1fr);
  gap:14px;
  align-items:start;
}
.lpm-thumb-rail{
  display:flex;flex-direction:column;gap:10px;
}
.lpm-thumb{
  width:72px;height:88px;overflow:hidden;background:var(--rail,#f8f4f1);
  border:1px solid rgba(53,49,43,.12);padding:4px;cursor:pointer;
  transition:border-color .2s,transform .2s;
}
.lpm-thumb:hover{border-color:rgba(53,49,43,.45);transform:translateY(-1px)}
.lpm-thumb[aria-current="true"]{border-color:var(--accent,#aa4e2c);box-shadow:0 0 0 1px var(--accent,#aa4e2c)}
.lpm-view{display:block;width:100%;height:100%;background-repeat:no-repeat;background-position:center;background-size:contain}

.lpm-stage-card{
  position:relative;
  background:var(--rail,#f8f4f1);
  border:1px solid rgba(53,49,43,.1);
  aspect-ratio:4/4.6;
  max-height:660px;
  width:100%;
  display:flex;flex-direction:column;justify-content:space-between;
  padding:16px;
  overflow:hidden;
}
.lpm-stage-top{
  position:relative;z-index:2;
  display:flex;align-items:center;justify-content:space-between;gap:12px;
}
.lpm-eyebrow{
  margin:0;font-family:var(--mono-wide,'Ranade',sans-serif);
  font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--accent,#aa4e2c)
}
.lpm-zoom-trigger{
  width:34px;height:34px;display:grid;place-items:center;
  background:#ffffff;border:1px solid rgba(53,49,43,.16);color:var(--ink,#35312b);
  transition:background-color .2s,color .2s,border-color .2s;
}
.lpm-zoom-trigger:hover{
  background:var(--accent,#aa4e2c);border-color:var(--accent,#aa4e2c);color:#ffffff;
}
.lpm-stage-frame{
  position:relative;flex:1;min-height:0;width:100%;overflow:hidden;cursor:zoom-in;
  display:flex;align-items:center;justify-content:center;
}
.lpm-stage-view{
  position:absolute;inset:8px;background-repeat:no-repeat;
  transition:opacity .25s ease,transform .35s cubic-bezier(.16,1,.3,1);
}
.lpm-stage-foot{
  position:relative;z-index:2;
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding-top:12px;border-top:1px solid rgba(53,49,43,.09);
}
.lpm-stage-view-name{
  font-family:var(--mono-wide,'Ranade',sans-serif);font-size:10.5px;
  letter-spacing:.11em;text-transform:uppercase;color:var(--mid,#737b86);
}
.lpm-swatches-wrap{display:flex;align-items:center;gap:10px}
.lpm-swatches-lbl{
  font-family:var(--mono-wide,'Ranade',sans-serif);font-size:10.5px;
  letter-spacing:.11em;text-transform:uppercase;color:var(--mid,#737b86)
}
.lpm-swatches{display:flex;align-items:center;gap:8px}
.lpm-swatch{
  width:20px;height:20px;border-radius:50%;background:var(--sw);
  box-shadow:inset 0 0 0 1px rgba(53,49,43,.25);
  transition:box-shadow .22s,transform .18s;
}
.lpm-swatch:hover{transform:scale(1.1)}
.lpm-swatch[aria-pressed="true"]{
  box-shadow:inset 0 0 0 2px var(--sw),inset 0 0 0 4px #ffffff,0 0 0 1.5px var(--accent,#aa4e2c)
}

/* Right Detail Column — Crisp on White, Zero Extra Box Contrast Mismatch */
.lpm-buy{
  display:flex;flex-direction:column;
  background:#ffffff;
}
.lpm-title{
  margin:0;font-family:var(--display,'Clash Display',sans-serif);
  font-size:clamp(26px,2.4vw,36px);line-height:1.12;font-weight:500;
  letter-spacing:.02em;color:var(--ink,#35312b);text-wrap:balance
}
.lpm-rating-row{display:flex;align-items:center;gap:8px;margin-top:10px}
.lpm-stars{position:relative;display:inline-block;color:rgba(53,49,43,.22)}
.lpm-starrow{display:flex;gap:3px}
.lpm-starfill{position:absolute;inset:0;color:var(--accent,#aa4e2c)}
.lpm-stars svg{width:14px;height:14px}
.lpm-rating-val{font-size:13px;font-weight:500;color:var(--ink,#35312b);font-variant-numeric:tabular-nums}
.lpm-rating-cnt{font-size:13px;color:var(--mid,#737b86);font-variant-numeric:tabular-nums}
.lpm-sku{
  margin-top:6px;font-size:12px;color:var(--mid,#737b86);
  letter-spacing:.03em;font-variant-numeric:tabular-nums
}

.lpm-price-band{
  margin-top:16px;padding:14px 0;
  border-top:1px solid var(--line,#e6ebf0);
  border-bottom:1px solid var(--line,#e6ebf0);
  display:flex;align-items:baseline;flex-wrap:wrap;gap:10px 12px;
}
.lpm-compare-price{
  font-size:16px;color:var(--dim,#a4adb8);text-decoration:line-through;
  font-variant-numeric:tabular-nums
}
.lpm-price{
  font-family:var(--display,'Clash Display',sans-serif);
  font-weight:500;font-size:26px;letter-spacing:.02em;
  color:var(--accent,#aa4e2c);font-variant-numeric:tabular-nums
}
.lpm-discount{
  font-family:var(--mono-wide,'Ranade',sans-serif);
  font-size:11.5px;letter-spacing:.08em;color:var(--accent,#aa4e2c);font-weight:500
}
.lpm-tax-note{font-size:12px;color:var(--mid,#737b86)}

/* Custom Size Images Selector (Zero Truck Icons / Text Inside Sizes) */
.lpm-size-head{
  display:flex;align-items:center;justify-content:space-between;
  margin-top:20px;margin-bottom:12px;
}
.lpm-size-lbl{font-size:13.5px;font-weight:500;color:var(--ink,#35312b)}
.lpm-size-guide{
  display:inline-flex;align-items:center;gap:6px;
  font-size:12.5px;font-weight:500;color:var(--accent,#aa4e2c);
  border-bottom:1px solid var(--accent,#aa4e2c);padding-bottom:2px;
  transition:opacity .2s;
}
.lpm-size-guide:hover{opacity:.7}
.lpm-sizes{
  display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px;
}
.lpm-size-img-card{
  position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;
  aspect-ratio:1;padding:6px;overflow:hidden;background:var(--rail,#f8f4f1);
  border:1px solid rgba(53,49,43,.16);border-radius:0;
  transition:border-color .2s,box-shadow .2s,transform .18s,background-color .2s;
}
.lpm-size-img-card:hover:not(:disabled){
  border-color:var(--ink,#35312b);transform:translateY(-2px);background:#ffffff;
}
.lpm-size-img-card[aria-pressed="true"]{
  background:#ffffff;border:0px solid var(--accent,#aa4e2c);
  box-shadow:0 0 0 1px var(--accent,#aa4e2c);
}
.lpm-size-img-card:disabled{opacity:.35;cursor:not-allowed}
.lpm-size-img-card img{
  width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;
  transform:scale(1.3);
}
.lpm-size-fallback{
  font-family:var(--display,'Clash Display',sans-serif);
  font-size:15px;font-weight:500;color:var(--ink,#35312b);
}
.lpm-size-out{
  position:absolute;inset:auto 0 0 0;background:rgba(53,49,43,.85);color:#fff;
  font-family:var(--mono-wide,'Ranade',sans-serif);font-size:9px;letter-spacing:.08em;
  text-align:center;padding:2px 0;text-transform:uppercase;
}

.lpm-stock{
  display:flex;align-items:center;gap:8px;margin-top:12px;
  font-size:12px;color:var(--mid,#737b86)
}
.lpm-stock::before{content:"";width:7px;height:7px;border-radius:50%;background:#2f855a;flex:none}
.lpm-stock[data-tone="low"]{color:var(--accent,#aa4e2c);font-weight:500}
.lpm-stock[data-tone="low"]::before{background:var(--accent,#aa4e2c)}
.lpm-stock[data-tone="out"]::before{background:var(--dim,#a4adb8)}

/* Action Row */
.lpm-actions{display:flex;align-items:center;gap:10px;margin-top:18px}
.lpm-cta{flex:1;height:48px}
.lpm-cta[data-state="done"]{background:#245c43;border-color:#245c43;color:#fff}
.lpm-like{
  width:48px;height:48px;flex:none;display:grid;place-items:center;border-radius:0;
  border:1px solid rgba(53,49,43,.24);background:#ffffff;
  transition:border-color .2s,transform .18s;
}
.lpm-like:hover{border-color:var(--accent,#aa4e2c);transform:translateY(-2px)}
.lpm-like svg{width:20px;height:20px}
.lpm-like svg path{fill:none;stroke:var(--ink,#35312b);stroke-width:1.65;transition:fill .25s,stroke .25s}
.lpm-like[aria-pressed="true"]{border-color:var(--accent,#aa4e2c)}
.lpm-like[aria-pressed="true"] svg path{fill:var(--accent,#aa4e2c);stroke:var(--accent,#aa4e2c)}

/* Inline Delivery Row (Image 3 layout in Label PJ Mittal crisp square theme) */
.lpm-deliv-row{
  display:grid;grid-template-columns:1.15fr .85fr;gap:10px;margin-top:16px;
}
.lpm-deliv-card{
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:12px 14px;border:1px solid rgba(53,49,43,.16);background:#ffffff;border-radius:0;
}
.lpm-deliv-left{display:flex;align-items:center;gap:10px;min-width:0}
.lpm-deliv-icon{color:var(--accent,#aa4e2c);flex:none;display:grid;place-items:center}
.lpm-deliv-meta{display:flex;flex-direction:column;gap:2px;min-width:0}
.lpm-deliv-meta span{color:var(--mid,#737b86);font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lpm-deliv-meta strong{font-weight:500;color:var(--ink,#35312b);font-size:13px;font-variant-numeric:tabular-nums}
.lpm-change-btn{
  font-family:var(--mono-wide,'Ranade',sans-serif);font-size:11px;letter-spacing:.1em;
  text-transform:uppercase;color:var(--accent,#aa4e2c);border-bottom:1px solid var(--accent,#aa4e2c);
  padding-bottom:2px;flex:none;transition:opacity .2s;
}
.lpm-change-btn:hover{opacity:.7}

/* Promo Banner Box */
.lpm-promo-box{
  margin-top:12px;padding:14px 16px 12px;
  border:1px solid rgba(53,49,43,.14);background:var(--rail,#f8f4f1);border-radius:0;
}
.lpm-promo-content{display:flex;align-items:center;gap:14px}
.lpm-promo-icon{color:var(--accent,#aa4e2c);flex:none;display:grid;place-items:center}
.lpm-promo-title{font-size:13.5px;font-weight:500;color:var(--ink,#35312b)}
.lpm-promo-pill{
  display:inline-block;margin-top:5px;padding:4px 10px;
  background:#ffffff;border:1px solid rgba(170,78,44,.22);
  font-size:11.5px;color:var(--accent,#aa4e2c);font-weight:500;
}
.lpm-promo-dots{display:flex;justify-content:center;gap:8px;margin-top:10px}
.lpm-promo-dot{width:6px;height:6px;border-radius:50%;background:rgba(53,49,43,.22);transition:background-color .2s,transform .2s}
.lpm-promo-dot[aria-current="true"]{background:var(--accent,#aa4e2c);transform:scale(1.25)}

/* Accordions */
.lpm-accordions{margin-top:18px;border-top:1px solid var(--line,#e6ebf0)}
.lpm-acc-item{border-bottom:1px solid var(--line,#e6ebf0)}
.lpm-acc-trigger{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:14px 2px;text-align:left;transition:opacity .2s;
}
.lpm-acc-trigger:hover{opacity:.75}
.lpm-acc-left{display:flex;align-items:center;gap:12px}
.lpm-acc-badge{
  width:32px;height:32px;border-radius:0;display:grid;place-items:center;
  background:var(--rail,#f8f4f1);border:1px solid rgba(53,49,43,.14);
  color:var(--accent,#aa4e2c);flex:none;transition:background-color .2s,color .2s,border-color .2s;
}
.lpm-acc-item[data-open="true"] .lpm-acc-badge{
  background:var(--accent,#aa4e2c);border-color:var(--accent,#aa4e2c);color:#ffffff;
}
.lpm-acc-label{
  font-family:var(--mono-wide,'Ranade',sans-serif);
  font-size:12px;letter-spacing:.11em;text-transform:uppercase;color:var(--ink,#35312b);
}
.lpm-acc-chevron{width:16px;height:16px;color:var(--mid,#737b86);transition:transform .25s ease;flex:none}
.lpm-acc-item[data-open="true"] .lpm-acc-chevron{transform:rotate(180deg)}
.lpm-acc-panel{padding:0 2px 16px 44px;font-size:13.5px;line-height:1.7;color:var(--mid,#737b86)}
.lpm-acc-panel p+p{margin-top:8px}
.lpm-spec-list{display:grid;gap:8px}
.lpm-spec-item{display:grid;grid-template-columns:110px 1fr;gap:12px;padding-bottom:6px;border-bottom:1px dashed rgba(53,49,43,.1)}
.lpm-spec-item:last-child{border-bottom:0;padding-bottom:0}
.lpm-spec-k{color:var(--mid,#737b86);font-size:12.5px}
.lpm-spec-v{color:var(--ink,#35312b);font-weight:500;font-size:12.5px}

/* Payment We Accept Band */
.lpm-payment-band{
  margin-top:18px;
  padding-top:12px;
}
.lpm-payment-band img{
  display:block;
  width:100%;
  height:auto;
  object-fit:contain;
}

/* Delivery Location Popup Modal (Image 2 flow in Label PJ Mittal theme) */
.lpm-loc-modal{
  position:fixed;inset:0;z-index:960;display:grid;place-items:center;padding:16px;
}
.lpm-loc-backdrop{
  position:absolute;inset:0;background:rgba(53,49,43,.46);
  backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);cursor:pointer;
}
.lpm-loc-card{
  position:relative;z-index:1;width:min(480px,100%);background:#ffffff;
  border:1px solid rgba(53,49,43,.22);border-radius:0;
  padding:24px;box-shadow:0 28px 64px rgba(53,49,43,.24);
  display:flex;flex-direction:column;gap:14px;
}
.lpm-loc-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.lpm-loc-head h3{
  font-family:var(--display,'Clash Display',sans-serif);
  font-size:22px;font-weight:500;color:var(--ink,#35312b);letter-spacing:.02em;
}
.lpm-loc-close{
  width:36px;height:36px;display:grid;place-items:center;border-radius:0;
  border:1px solid rgba(53,49,43,.16);color:var(--ink,#35312b);
  transition:background-color .2s,color .2s,border-color .2s;
}
.lpm-loc-close:hover{background:var(--accent,#aa4e2c);border-color:var(--accent,#aa4e2c);color:#fff}
.lpm-loc-input{
  width:100%;height:44px;padding:0 14px;border-radius:0;
  border:1px solid rgba(53,49,43,.28);background:#ffffff;color:var(--ink,#35312b);
  font-size:14px;outline:none;transition:border-color .2s;
}
.lpm-loc-input:focus{border-color:var(--accent,#aa4e2c)}
.lpm-loc-input::placeholder{color:var(--dim,#a4adb8)}
.lpm-loc-gps-btn{
  width:100%;height:42px;display:inline-flex;align-items:center;justify-content:center;gap:8px;
  border-radius:0;border:1px solid rgba(53,49,43,.24);background:#ffffff;
  color:var(--accent,#aa4e2c);font-size:13px;font-weight:500;
  transition:border-color .2s,background-color .2s;
}
.lpm-loc-gps-btn:hover{border-color:var(--accent,#aa4e2c);background:var(--rail,#f8f4f1)}
.lpm-loc-box{
  padding:14px;background:var(--rail,#f8f4f1);border:1px solid rgba(170,78,44,.22);border-radius:0;
}
.lpm-loc-box-title{font-size:13.5px;font-weight:600;color:var(--accent,#aa4e2c)}
.lpm-loc-box-sub{margin-top:4px;font-size:12.5px;line-height:1.5;color:var(--mid,#737b86)}
.lpm-loc-quick{display:flex;flex-wrap:wrap;gap:6px}
.lpm-loc-chip{
  padding:6px 10px;border:1px solid rgba(53,49,43,.16);background:#fff;
  font-size:11.5px;color:var(--ink,#35312b);border-radius:0;
  transition:border-color .2s,color .2s;
}
.lpm-loc-chip:hover{border-color:var(--accent,#aa4e2c);color:var(--accent,#aa4e2c)}
.lpm-loc-auth{
  padding-top:12px;border-top:1px solid var(--line,#e6ebf0);
  display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;
}
.lpm-loc-auth span{font-size:13px;font-weight:500;color:var(--ink,#35312b)}
.lpm-loc-status{font-size:12px;color:var(--accent,#aa4e2c)}
.lpm-loc-confirm{width:100%;height:44px}
.lpm-loc-confirm:disabled{opacity:.42;cursor:not-allowed;transform:none;box-shadow:none}

/* Toast & Lightbox */
.lpm-toast{
  position:fixed;left:50%;bottom:24px;translate:-50% 0;display:flex;align-items:center;gap:10px;
  padding:12px 20px;background:var(--secondary,#35312b);color:#fff;
  font-family:var(--mono-wide,'Ranade',sans-serif);font-size:11.5px;letter-spacing:.1em;
  text-transform:uppercase;white-space:nowrap;box-shadow:0 16px 38px rgba(53,49,43,.24);
  z-index:950;
}
.lpm-toast i{width:8px;height:8px;border-radius:50%;background:#4ade80;flex:none}
.lpm-toast small{font-family:Inter,system-ui,sans-serif;text-transform:none;font-letter-spacing:.02em;font-size:12px;color:rgba(255,255,255,.78)}

.lpm-viewer{
  position:fixed;inset:0;z-index:960;display:grid;place-items:center;padding:20px;
}
.lpm-scrim{
  position:absolute;inset:0;background:rgba(248,244,241,.88);
  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);cursor:zoom-out;
}
.lpm-box{position:relative;z-index:1;width:min(820px,100%);display:flex;flex-direction:column;gap:12px}
.lpm-vbar{display:flex;align-items:center;gap:12px;font-size:13px}
.lpm-vbar strong{font-family:var(--display,'Clash Display',sans-serif);font-weight:500;font-size:20px;letter-spacing:.03em}
.lpm-vbar span{font-family:var(--mono-wide,'Ranade',sans-serif);font-size:12px;letter-spacing:.1em;color:var(--mid,#737b86)}
.lpm-vbtn{
  width:40px;height:40px;display:grid;place-items:center;background:#fff;border-radius:0;
  border:1px solid rgba(53,49,43,.18);transition:background-color .2s,color .2s,border-color .2s;
}
.lpm-vbtn:hover{background:var(--accent,#aa4e2c);border-color:var(--accent,#aa4e2c);color:#fff}
.lpm-close{margin-left:auto}
.lpm-frame{
  position:relative;aspect-ratio:16/11;max-height:70vh;width:100%;overflow:hidden;
  background:var(--rail,#f8f4f1);border:1px solid rgba(53,49,43,.14);cursor:zoom-in;
}
.lpm-frame[data-zoom="true"]{cursor:zoom-out}
.lpm-frame .lpm-view{position:absolute;inset:0;width:auto;height:auto;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.lpm-nav-l,.lpm-nav-r{position:absolute;top:50%;translate:0 -50%}
.lpm-nav-l{left:12px}.lpm-nav-r{right:12px}
.lpm-rail{display:flex;gap:8px;overflow-x:auto;padding:2px}
.lpm-rail button{
  flex:none;width:64px;height:78px;overflow:hidden;opacity:.6;padding:4px;background:#fff;
  border:1px solid rgba(53,49,43,.14);transition:opacity .2s,border-color .2s;
}
.lpm-rail button[aria-current="true"]{opacity:1;border-color:var(--accent,#aa4e2c)}

@media (max-width:980px){
  .lpm-body{grid-template-columns:1fr;row-gap:28px}
  .lpm-showcase{position:static;grid-template-columns:1fr;gap:12px}
  .lpm-thumb-rail{flex-direction:row;order:2;overflow-x:auto;padding-bottom:4px}
  .lpm-thumb{width:62px;height:76px;flex:none}
  .lpm-stage-card{aspect-ratio:4/4.3;max-height:520px}
}
@media (max-width:560px){
  .lpm-sizes{grid-template-columns:repeat(3,minmax(0,1fr))}
  .lpm-deliv-row{grid-template-columns:1fr}
  .lpm-spec-item{grid-template-columns:1fr;gap:4px}
}
`}</style>

      <div className="lpm-body">
        {/* Left: Sticky Clean Studio Gallery */}
        <div className="lpm-showcase">
          <div className="lpm-thumb-rail" role="tablist" aria-label="Product angles">
            {views.map((vw, i) => (
              <button
                key={i}
                type="button"
                className="lpm-thumb"
                aria-label={`View ${vw.label ?? `photo ${i + 1}`}`}
                aria-current={i === viewIdx}
                onClick={() => setViewIdx(i)}
              >
                <span className="lpm-view" style={viewStyle(vw)} />
              </button>
            ))}
          </div>

          <div className="lpm-stage-card">
            <div className="lpm-stage-top">
              <p className="lpm-eyebrow">{eyebrow}</p>
              <button
                type="button"
                className="lpm-zoom-trigger"
                aria-label="Open fullscreen gallery"
                onClick={() => openViewerWith(viewIdx)}
              >
                <Maximize2 size={14} aria-hidden="true" />
              </button>
            </div>

            <div
              className="lpm-stage-frame"
              onClick={() => openViewerWith(viewIdx)}
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${title} in gallery`}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  openViewerWith(viewIdx)
                }
              }}
            >
              {activeView && (
                <span
                  className="lpm-stage-view"
                  style={viewStyle(activeView)}
                  role="img"
                  aria-label={`${title} — ${currentVariant?.name ?? ""} ${activeView.label ?? ""}`}
                />
              )}
            </div>

            <div className="lpm-stage-foot">
              <span className="lpm-stage-view-name">
                {activeView?.label ?? "Full Front"} &middot; Click to expand
              </span>

              {variants.length > 0 && (
                <div className="lpm-swatches-wrap">
                  <span className="lpm-swatches-lbl">{currentVariant?.name}</span>
                  <div className="lpm-swatches" role="group" aria-label="Shade selection">
                    {variants.map((vv, i) => (
                      <button
                        key={i}
                        type="button"
                        className="lpm-swatch"
                        aria-pressed={i === active}
                        aria-label={vv.name}
                        title={vv.name}
                        style={{ ["--sw" as string]: vv.swatch }}
                        onClick={() => pickVariant(i)}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Structured Clothing Details Panel */}
        <div className="lpm-buy">
          <h1 className="lpm-title">{title}</h1>

          <div className="lpm-rating-row">
            <Stars value={rating} />
            <span className="lpm-rating-val">{rating.toFixed(1)}</span>
            <span className="lpm-rating-cnt">({reviewCount})</span>
          </div>

          <div className="lpm-sku">
            Sku: {sku}-{size || "S"}
          </div>

          <div className="lpm-price-band" aria-live="polite">
            {resolvedCompareAt && (
              <span className="lpm-compare-price">
                {currency + resolvedCompareAt.toLocaleString("en-US")}
              </span>
            )}
            <span className="lpm-price">
              {currency + currentPrice.toLocaleString("en-US")}
            </span>
            {discountPct > 0 && <span className="lpm-discount">{discountPct}% OFF</span>}
            <span className="lpm-tax-note">Inclusive Of All Taxes</span>
          </div>

          {/* Size Selector using Custom Size Images */}
          <div className="lpm-size-head">
            <span className="lpm-size-lbl">Size: {size}</span>
            {onOpenSizeGuide && (
              <button type="button" className="lpm-size-guide" onClick={onOpenSizeGuide}>
                <Ruler size={14} aria-hidden="true" />
                <span>View Size Chart</span>
              </button>
            )}
          </div>

          <div className="lpm-sizes" role="group" aria-label="Clothing size">
            {sizes.map((s) => {
              const info = avail(active, s.label)
              const imgSrc = sizeImages?.[s.label]
              return (
                <button
                  key={s.label}
                  type="button"
                  className="lpm-size-img-card"
                  aria-pressed={size === s.label}
                  disabled={info.soldOut}
                  aria-label={info.soldOut ? `Size ${s.label}, sold out` : `Size ${s.label}`}
                  onClick={() => setSize(s.label)}
                >
                  {imgSrc ? (
                    <img src={imgSrc} alt={`Size ${s.label}`} loading="lazy" />
                  ) : (
                    <span className="lpm-size-fallback">{s.label}</span>
                  )}
                  {info.soldOut && <span className="lpm-size-out">Sold Out</span>}
                </button>
              )
            })}
          </div>

          <span className="lpm-stock" data-tone={stockTone} aria-live="polite">
            {stockText}
          </span>

          {/* Add to Cart + Save */}
          <div className="lpm-actions">
            <button
              type="button"
              className="lpm-ui-btn lpm-cta"
              data-state={cart}
              onClick={handleAddToCart}
              disabled={here.soldOut}
              aria-live="polite"
            >
              {here.soldOut
                ? "SOLD OUT"
                : cart === "busy"
                  ? "ADDING..."
                  : cart === "done"
                    ? "ADDED TO BAG"
                    : "ADD TO CART"}
            </button>

            <button
              type="button"
              className="lpm-like"
              aria-pressed={liked}
              aria-label={liked ? "Remove from saved pieces" : "Save to archive"}
              onClick={toggleLike}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={HEART} />
              </svg>
            </button>
          </div>

          {/* Delivering To + Delivery ETA Cards */}
          <div className="lpm-deliv-row">
            <div className="lpm-deliv-card">
              <div className="lpm-deliv-left">
                <span className="lpm-deliv-icon" aria-hidden="true">
                  <MapPin size={16} />
                </span>
                <div className="lpm-deliv-meta">
                  <span>Delivering to:</span>
                  <strong>{pincode}</strong>
                </div>
              </div>
              <button
                type="button"
                className="lpm-change-btn"
                onClick={openLocationModal}
              >
                CHANGE
              </button>
            </div>

            <div className="lpm-deliv-card">
              <div className="lpm-deliv-left">
                <span className="lpm-deliv-icon" aria-hidden="true">
                  <Truck size={17} />
                </span>
                <div className="lpm-deliv-meta">
                  <strong>{etaText}</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Express Delivery / COD / Returns 3-Slide Card */}
          <div
            className="lpm-promo-box"
            aria-live="polite"
            onMouseEnter={() => setPromoPaused(true)}
            onMouseLeave={() => setPromoPaused(false)}
          >
            <div className="lpm-promo-content">
              <span className="lpm-promo-icon" aria-hidden="true">
                <ActivePromoIcon size={22} />
              </span>
              <div>
                <div className="lpm-promo-title">{promoSlides[promoSlide].title}</div>
                {promoSlides[promoSlide].isPill ? (
                  <span className="lpm-promo-pill">{promoSlides[promoSlide].subtitle}</span>
                ) : (
                  <div className="lpm-promo-sub" style={{ marginTop: 3, fontSize: 12.5, color: "var(--mid, #737b86)" }}>
                    {promoSlides[promoSlide].subtitle}
                  </div>
                )}
              </div>
            </div>
            <div className="lpm-promo-dots" role="tablist" aria-label="Delivery & return highlights">
              {promoSlides.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  className="lpm-promo-dot"
                  aria-label={slide.title}
                  aria-current={idx === promoSlide}
                  onClick={() => setPromoSlide(idx)}
                />
              ))}
            </div>
          </div>

          {/* 4 Collapsible Accordions */}
          <div className="lpm-accordions">
            <div className="lpm-acc-item" data-open={openSection === "info"}>
              <button
                type="button"
                className="lpm-acc-trigger"
                aria-expanded={openSection === "info"}
                onClick={() => toggleAccordion("info")}
              >
                <span className="lpm-acc-left">
                  <span className="lpm-acc-badge" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                      <path d="M14 2v6h6M8 13h8M8 17h6" />
                    </svg>
                  </span>
                  <span className="lpm-acc-label">PRODUCT INFORMATION</span>
                </span>
                <svg className="lpm-acc-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {openSection === "info" && (
                <div className="lpm-acc-panel">
                  <p>{description}</p>
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Fit &amp; Proportion:</strong> {fit}.{" "}
                    {modelNote}.
                  </p>
                </div>
              )}
            </div>

            <div className="lpm-acc-item" data-open={openSection === "material"}>
              <button
                type="button"
                className="lpm-acc-trigger"
                aria-expanded={openSection === "material"}
                onClick={() => toggleAccordion("material")}
              >
                <span className="lpm-acc-left">
                  <span className="lpm-acc-badge" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <rect x="3" y="3" width="18" height="18" />
                      <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
                    </svg>
                  </span>
                  <span className="lpm-acc-label">MATERIAL &amp; CARE</span>
                </span>
                <svg className="lpm-acc-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {openSection === "material" && (
                <div className="lpm-acc-panel">
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Composition:</strong> {fabric}
                  </p>
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Craftsmanship:</strong> {craft}
                  </p>
                  <p>
                    <strong style={{ color: "var(--ink)" }}>Care:</strong> {care}
                  </p>
                </div>
              )}
            </div>

            <div className="lpm-acc-item" data-open={openSection === "specs"}>
              <button
                type="button"
                className="lpm-acc-trigger"
                aria-expanded={openSection === "specs"}
                onClick={() => toggleAccordion("specs")}
              >
                <span className="lpm-acc-left">
                  <span className="lpm-acc-badge" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="M3.27 6.96 12 12.01l8.73-5.05M12 22.08V12" />
                    </svg>
                  </span>
                  <span className="lpm-acc-label">SPECIFICATIONS</span>
                </span>
                <svg className="lpm-acc-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {openSection === "specs" && (
                <div className="lpm-acc-panel">
                  <div className="lpm-spec-list">
                    <div className="lpm-spec-item">
                      <span className="lpm-spec-k">SKU</span>
                      <span className="lpm-spec-v">
                        {sku}-{size || "S"}
                      </span>
                    </div>
                    {specifications.map((sp) => (
                      <div key={sp.label} className="lpm-spec-item">
                        <span className="lpm-spec-k">{sp.label}</span>
                        <span className="lpm-spec-v">{sp.value}</span>
                      </div>
                    ))}
                    <div className="lpm-spec-item">
                      <span className="lpm-spec-k">Dispatch</span>
                      <span className="lpm-spec-v">{delivery}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lpm-acc-item" data-open={openSection === "seller"}>
              <button
                type="button"
                className="lpm-acc-trigger"
                aria-expanded={openSection === "seller"}
                onClick={() => toggleAccordion("seller")}
              >
                <span className="lpm-acc-left">
                  <span className="lpm-acc-badge" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <span className="lpm-acc-label">SELLER INFORMATION</span>
                </span>
                <svg className="lpm-acc-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              {openSection === "seller" && (
                <div className="lpm-acc-panel">
                  <p>{sellerInfo}</p>
                  <p>{delivery}</p>
                </div>
              )}
            </div>
          </div>

          <div className="lpm-payment-band">
            <img
              src={paymentAcceptImg}
              alt="Payment we accept: Visa, Mastercard, RuPay, UPI, Paytm, G Pay, PhonePe, Razorpay, Cashfree Payments"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {toastOpen && (
        <div className="lpm-toast" role="status" aria-live="polite">
          <i aria-hidden="true" />
          <span>{toast}</span>
          {toastNote && <small>&middot; {toastNote}</small>}
        </div>
      )}

      {/* Delivery Location Popup Modal (Opened by clicking CHANGE) */}
      {locModalOpen && (
        <div className="lpm-loc-modal" role="dialog" aria-modal="true" aria-label="Delivery location">
          <div className="lpm-loc-backdrop" onClick={() => setLocModalOpen(false)} />
          <div className="lpm-loc-card">
            <div className="lpm-loc-head">
              <h3>Delivery location</h3>
              <button
                type="button"
                className="lpm-loc-close"
                aria-label="Close delivery location popup"
                onClick={() => setLocModalOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            <input
              ref={locInputRef}
              type="text"
              className="lpm-loc-input"
              value={locQuery}
              onChange={(e) => handleLocationInput(e.target.value)}
              placeholder="Search area, city or 6-digit pincode"
              aria-label="Search area, city or 6-digit pincode"
            />

            <button
              type="button"
              className="lpm-loc-gps-btn"
              onClick={handleUseCurrentLocation}
              disabled={locLoading}
            >
              <LocateFixed size={15} aria-hidden="true" />
              <span>{locLoading ? "Detecting location..." : "Use current location"}</span>
            </button>

            <div className="lpm-loc-box">
              <div className="lpm-loc-box-title">
                {pendingLoc
                  ? `${pendingLoc.label} (${pendingLoc.pincode})`
                  : "Select a delivery location"}
              </div>
              <p className="lpm-loc-box-sub">
                {pendingLoc
                  ? `Estimated dispatch: ${pendingLoc.eta}. Current saved: ${areaLabel} (${pincode}).`
                  : "Search for an area, 6-digit pincode, or use current location to choose a pincode."}
              </p>
            </div>

            <div className="lpm-loc-quick" aria-label="Popular delivery cities">
              {filteredAreas.map((area) => (
                <button
                  key={area.pincode}
                  type="button"
                  className="lpm-loc-chip"
                  onClick={() => {
                    setPendingLoc(area)
                    setLocQuery(`${area.label} (${area.pincode})`)
                  }}
                >
                  {area.label} &middot; {area.pincode}
                </button>
              ))}
            </div>

            {locStatus && <p className="lpm-loc-status">{locStatus}</p>}

            <div className="lpm-loc-auth">
              <span>Login to view Saved Addresses</span>
              <button
                type="button"
                className="lpm-ui-btn lpm-ui-btn--sm"
                onClick={() => {
                  setLocModalOpen(false)
                  onOpenLogin?.()
                }}
              >
                LOGIN
              </button>
            </div>

            <button
              type="button"
              className="lpm-ui-btn lpm-loc-confirm"
              disabled={!pendingLoc && !locQuery.trim()}
              onClick={handleConfirmLocation}
            >
              Confirm location
            </button>
          </div>
        </div>
      )}

      {/* Lightweight Fullscreen Image Viewer */}
      {viewer !== null && views[viewer] && (
        <div className="lpm-viewer" role="dialog" aria-modal="true" aria-label={`${title} gallery`}>
          <button
            type="button"
            className="lpm-scrim"
            aria-label="Close gallery"
            tabIndex={-1}
            onClick={() => {
              setViewer(null)
              setVZoom(false)
            }}
          />
          <div className="lpm-box">
            <div className="lpm-vbar">
              <strong>{views[viewer].label ?? "Detail View"}</strong>
              <span>
                {viewer + 1} / {views.length}
              </span>
              <button
                ref={closeViewerBtnRef}
                type="button"
                className="lpm-vbtn lpm-close"
                aria-label="Close gallery"
                onClick={() => {
                  setViewer(null)
                  setVZoom(false)
                }}
              >
                <X size={17} />
              </button>
            </div>

            <div
              className="lpm-frame"
              data-zoom={vZoom}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("button")) return
                setVZoom((z) => !z)
              }}
            >
              <span
                className="lpm-view"
                style={{
                  ...viewStyle(views[viewer]),
                  transform: `${views[viewer].mirror ? "scaleX(-1) " : ""}scale(${vZoom ? 1.9 : 1})`,
                }}
                role="img"
                aria-label={`${currentVariant?.name} ${views[viewer].label ?? ""}`}
              />
              <button
                type="button"
                className="lpm-vbtn lpm-nav-l"
                aria-label="Previous photo"
                onClick={() => stepViewer(-1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="lpm-vbtn lpm-nav-r"
                aria-label="Next photo"
                onClick={() => stepViewer(1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="lpm-rail">
              {views.map((vw, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Show ${vw.label ?? `photo ${i + 1}`}`}
                  aria-current={i === viewer}
                  onClick={() => {
                    setVZoom(false)
                    setViewer(i)
                  }}
                >
                  <span className="lpm-view" style={viewStyle(vw)} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )

  function openViewerWith(i: number) {
    setVZoom(false)
    setViewer(i)
  }
}
