"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/registry/components/numbers/progress"

const ONBOARDING = ["Business details", "Services and prices", "Opening hours", "Invite your team", "Go live"]

export default function ProgressDemo() {
  const [upload, setUpload] = React.useState(0)
  const [importing, setImporting] = React.useState(0)
  const [running, setRunning] = React.useState(true)
  const [step, setStep] = React.useState(2)
  const [syncing, setSyncing] = React.useState(true)

  React.useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setUpload((v) => (v >= 100 ? 100 : Math.min(100, v + 4 + Math.random() * 12)))
      setImporting((v) => (v >= 1240 ? 1240 : Math.min(1240, v + 40 + Math.round(Math.random() * 90))))
    }, 450)
    return () => window.clearInterval(id)
  }, [running])

  const restart = () => {
    setUpload(0)
    setImporting(0)
    setRunning(true)
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <div className="flex flex-col gap-5 rounded-xl border bg-card p-5">
        <Progress label="Uploading client-photos.zip" value={upload} showValue />
        <Progress
          variant="striped"
          label={`Importing clients · ${importing.toLocaleString("en-US")} of 1,240`}
          value={importing}
          max={1240}
          showValue
          size="lg"
          indicatorClassName="bg-emerald-500 dark:bg-emerald-500"
        />
        <div>
          <Progress
            variant={syncing ? "indeterminate" : "determinate"}
            value={100}
            label={syncing ? "Syncing Google Calendar…" : "Calendar synced"}
            size="sm"
            indicatorClassName="bg-sky-500"
          />
        </div>
        <div>
          <Progress variant="steps" steps={ONBOARDING.length} value={step} max={ONBOARDING.length} label="Studio setup" showValue />
          <div className="mt-2 text-xs text-muted-foreground">
            {step >= ONBOARDING.length ? "All done. Your booking page is live." : `Next: ${ONBOARDING[step]}`}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setRunning((r) => !r)}>
          {running ? <Pause /> : <Play />} {running ? "Pause" : "Resume"}
        </Button>
        <Button variant="outline" size="sm" onClick={restart}>
          <RotateCcw /> Restart
        </Button>
        <Button variant="outline" size="sm" onClick={() => setSyncing((s) => !s)}>
          {syncing ? "Finish sync" : "Sync again"}
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Previous step" onClick={() => setStep((s) => Math.max(0, s - 1))}>
          <ChevronLeft />
        </Button>
        <Button variant="outline" size="icon-sm" aria-label="Next step" onClick={() => setStep((s) => Math.min(ONBOARDING.length, s + 1))}>
          <ChevronRight />
        </Button>
      </div>
    </div>
  )
}
