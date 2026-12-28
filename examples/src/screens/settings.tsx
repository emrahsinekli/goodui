"use client"

// npx shadcn@latest add @goodui/tabs-indicator @goodui/floating-label-input @goodui/tag-input @goodui/switch-spring \
//   @goodui/slider-tooltip @goodui/hold-to-confirm @goodui/stateful-button @goodui/toast-stack
import * as React from "react"
import { FloatingLabelInput, FloatingLabelTextarea } from "@/components/goodui/floating-label-input"
import { HoldToConfirm } from "@/components/goodui/hold-to-confirm"
import { SliderTooltip } from "@/components/goodui/slider-tooltip"
import { StatefulButton } from "@/components/goodui/stateful-button"
import { SwitchSpring } from "@/components/goodui/switch-spring"
import { TabsIndicator } from "@/components/goodui/tabs-indicator"
import { TagInput } from "@/components/goodui/tag-input"
import { toast, Toaster } from "@/components/goodui/toast-stack"

const Row = ({ title, text, children }: { title: string; text: string; children: React.ReactNode }) => (
  <div className="grid gap-4 border-b py-7 md:grid-cols-[220px_1fr]">
    <div>
      <h3 className="font-medium">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{text}</p>
    </div>
    <div className="min-w-0 max-w-md">{children}</div>
  </div>
)

export default function Settings() {
  const save = async () => {
    await new Promise((r) => setTimeout(r, 900))
    toast.success("Saved", { description: "The new details show on your page now." })
  }
  return (
    <div className="mx-auto max-w-3xl p-4 sm:p-8">
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">Settings</h2>
      <TabsIndicator
        listLabel="Settings"
        items={[
          {
            value: "profile",
            label: "Profile",
            content: (
              <>
                <Row title="About you" text="Your name stands on invoices and messages.">
                  <div className="flex flex-col gap-4">
                    <FloatingLabelInput label="Name" defaultValue="Ada Holm" />
                    <FloatingLabelTextarea label="A few words" defaultValue="I run the shop and pack the parcels." />
                  </div>
                </Row>
                <Row title="What you sell" text="People find you by these words. Five at most.">
                  <TagInput defaultValue={["Linen", "Ceramics"]} suggestions={["Wool", "Lamps", "Coffee", "Blankets"]} maxTags={5} placeholder="Add a word" />
                </Row>
                <div className="pt-6"><StatefulButton onClick={save} loadingText="Saving" successText="Saved">Save</StatefulButton></div>
              </>
            ),
          },
          {
            value: "messages",
            label: "Messages",
            content: (
              <>
                <Row title="Email" text="We write only when one of these happens.">
                  <div className="flex flex-col gap-4">
                    <SwitchSpring label="A new order" labelPosition="start" defaultChecked />
                    <SwitchSpring label="Something runs low" labelPosition="start" defaultChecked />
                    <SwitchSpring label="News from us" labelPosition="start" />
                  </div>
                </Row>
                <Row title="Quiet hours" text="Nothing is sent between these times.">
                  <SliderTooltip className="mt-3" min={0} max={24} defaultValue={[8, 21]} formatValue={(v) => `${v}:00`} thumbLabels={["Starts at", "Ends at"]} tooltip="always" />
                </Row>
              </>
            ),
          },
          {
            value: "account",
            label: "Account",
            content: (
              <Row title="Close the account" text="Orders and customers are deleted after 30 days.">
                <HoldToConfirm variant="destructive" holdingLabel="Keep holding" confirmedLabel="Closed" onConfirm={() => toast("The account closes on January 27", { description: "Sign in before then to keep it." })}>Hold to close</HoldToConfirm>
              </Row>
            ),
          },
        ]}
      />
      <Toaster position="bottom-right" />
    </div>
  )
}
