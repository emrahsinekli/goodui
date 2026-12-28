"use client"

import * as React from "react"
import { Mic, MicOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VoiceOrb, type VoiceOrbState } from "@/registry/components/ai/voice-orb"

const STATES: VoiceOrbState[] = ["idle", "listening", "speaking", "thinking"]

export default function VoiceOrbDemo() {
  const [state, setState] = React.useState<VoiceOrbState>("speaking")
  const [level, setLevel] = React.useState(0)
  const [mic, setMic] = React.useState<"off" | "on" | "denied">("off")
  const stream = React.useRef<MediaStream | null>(null)
  const ctx = React.useRef<AudioContext | null>(null)

  // Simulated level: a syllable-like rhythm while speaking or listening (replaced by the real microphone when on).
  React.useEffect(() => {
    if (mic === "on") return
    if (state !== "speaking" && state !== "listening") {
      setLevel(0)
      return
    }
    let raf = 0
    let target = 0
    let cur = 0
    let next = 0
    const tick = (t: number) => {
      if (t > next) {
        target = Math.random() < 0.25 ? 0.05 : 0.35 + Math.random() * 0.65
        next = t + 90 + Math.random() * 220
      }
      cur += (target - cur) * 0.25
      setLevel(cur)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [state, mic])

  const stopMic = React.useCallback(() => {
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
    void ctx.current?.close()
    ctx.current = null
    setMic("off")
  }, [])
  React.useEffect(() => () => stopMic(), [stopMic])

  const startMic = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.current = s
      const ac = new AudioContext()
      ctx.current = ac
      const src = ac.createMediaStreamSource(s)
      const analyser = ac.createAnalyser()
      analyser.fftSize = 512
      src.connect(analyser)
      const data = new Uint8Array(analyser.frequencyBinCount)
      setMic("on")
      setState("listening")
      const loop = () => {
        if (ctx.current !== ac) return
        analyser.getByteTimeDomainData(data)
        let sum = 0
        for (const v of data) sum += ((v - 128) / 128) ** 2
        setLevel(Math.min(1, Math.sqrt(sum / data.length) * 6))
        requestAnimationFrame(loop)
      }
      loop()
    } catch {
      setMic("denied")
    }
  }

  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-5">
      <VoiceOrb state={state} level={level} size="lg" />
      <div role="radiogroup" aria-label="State" className="flex flex-wrap justify-center gap-1 rounded-lg border bg-muted/40 p-1">
        {STATES.map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={state === s}
            onClick={() => setState(s)}
            className="rounded-md px-3 py-1 text-xs font-medium text-foreground/65 capitalize outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:bg-background aria-checked:text-foreground aria-checked:shadow-sm"
          >
            {s}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={mic === "on" ? stopMic : startMic}>
          {mic === "on" ? <MicOff /> : <Mic />} {mic === "on" ? "Stop microphone" : "Use my microphone"}
        </Button>
        <span className="text-xs text-muted-foreground">{mic === "denied" ? "Microphone blocked, using a simulated level" : mic === "on" ? "Live level from your mic" : "Level is simulated"}</span>
      </div>
      <div className="flex items-end gap-6">
        <VoiceOrb state="idle" size="sm" color="var(--chart-2)" accent="var(--chart-3)" labels={{ idle: "Support bot idle" }} />
        <VoiceOrb state="thinking" size="sm" color="var(--chart-5)" accent="var(--chart-3)" labels={{ thinking: "Billing bot thinking" }} />
        <VoiceOrb state="listening" level={0.4} size="sm" color="oklch(0.65 0.18 300)" accent="oklch(0.75 0.15 200)" labels={{ listening: "Booking bot listening" }} />
      </div>
    </div>
  )
}
