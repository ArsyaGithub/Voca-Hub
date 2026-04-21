"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import {
  AlertTriangle,
  Bell,
  ChartNoAxesColumn,
  CheckCircle2,
  Clock3,
  Gamepad2,
  Menu,
  MessageSquareWarning,
  Search,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupHeading,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const NAV_ITEMS = [
  { label: "Overview", href: "/dashboard", active: true },
  { label: "Moderation", href: "#moderation" },
  { label: "Games", href: "#games" },
  { label: "Community", href: "#community" },
  { label: "Settings", href: "#settings" },
]

const KPI_CARDS = [
  {
    label: "Reports Pending",
    value: "74",
    meta: "+12 today",
    icon: MessageSquareWarning,
  },
  {
    label: "Games Live",
    value: "4,261",
    meta: "98.2% pass rate",
    icon: Gamepad2,
  },
  {
    label: "Online Players",
    value: "2,841",
    meta: "Peak 3,214",
    icon: Users,
  },
  {
    label: "System Alerts",
    value: "3",
    meta: "1 critical",
    icon: AlertTriangle,
  },
]

const MODERATION_QUEUE = [
  {
    id: "RPT-9381",
    title: "Snake Reloaded - IP Claim",
    reporter: "@asset_guard",
    type: "Game Upload",
    reason: "Reporter menandai kemungkinan aset sprite berlisensi tanpa izin.",
    severity: "high" as const,
    age: "8m",
  },
  {
    id: "RPT-9376",
    title: "Post Community - Toxic Language",
    reporter: "@community_watch",
    type: "Community Post",
    reason: "Komentar berisi serangan personal berulang pada thread event mingguan.",
    severity: "medium" as const,
    age: "23m",
  },
  {
    id: "RPT-9362",
    title: "Block Shift - Broken External Link",
    reporter: "@safe_link_bot",
    type: "Game Metadata",
    reason: "Link promosi eksternal mengarah ke domain yang masuk daftar berisiko.",
    severity: "medium" as const,
    age: "41m",
  },
  {
    id: "RPT-9349",
    title: "User @rapidfarm - Spam Invite",
    reporter: "@mod_alfa",
    type: "User Behavior",
    reason: "Pengguna mengirim 120 invite berulang dalam 10 menit ke komunitas.",
    severity: "high" as const,
    age: "1h",
  },
]

const QUICK_ACTIONS = [
  {
    section: "Moderation",
    label: "Approve selected report",
    hint: "Set status ke resolved dan publish notifikasi",
    shortcut: "A",
  },
  {
    section: "Moderation",
    label: "Reject content and warn creator",
    hint: "Kirim warning level 1 ke akun terkait",
    shortcut: "R",
  },
  {
    section: "Moderation",
    label: "Escalate to legal review",
    hint: "Forward kasus ke legal + freeze konten",
    shortcut: "E",
  },
  {
    section: "Navigation",
    label: "Open Community Reports",
    hint: "Lompat ke queue komunitas",
    shortcut: "C",
  },
  {
    section: "Navigation",
    label: "Open Game Health Metrics",
    hint: "Lihat crash rate dan retention",
    shortcut: "G",
  },
  {
    section: "System",
    label: "Open Admin Settings",
    hint: "Kelola role, policy, dan integrasi",
    shortcut: "S",
  },
]

type QueueItem = (typeof MODERATION_QUEUE)[number]

function severityBadge(severity: QueueItem["severity"]) {
  if (severity === "high") {
    return "bg-rose-500/15 text-rose-300 border-rose-500/30"
  }

  return "bg-amber-500/15 text-amber-300 border-amber-500/30"
}

export default function DashboardAdminPage() {
  const [activeReportId, setActiveReportId] = useState(MODERATION_QUEUE[0]?.id ?? "")
  const [mobileReportId, setMobileReportId] = useState<string | null>(null)
  const [isCommandOpen, setIsCommandOpen] = useState(false)
  const [query, setQuery] = useState("")

  const activeReport =
    MODERATION_QUEUE.find((item) => item.id === activeReportId) ?? MODERATION_QUEUE[0]

  const filteredActions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    if (!normalizedQuery) {
      return QUICK_ACTIONS
    }

    return QUICK_ACTIONS.filter((action) =>
      `${action.label} ${action.hint} ${action.section}`
        .toLowerCase()
        .includes(normalizedQuery)
    )
  }, [query])

  const moderationActions = filteredActions.filter(
    (action) => action.section === "Moderation"
  )
  const navigationActions = filteredActions.filter(
    (action) => action.section === "Navigation"
  )
  const systemActions = filteredActions.filter((action) => action.section === "System")

  const mobileReport = MODERATION_QUEUE.find((item) => item.id === mobileReportId)

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur">
        <div className="container mx-auto max-w-7xl px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-lg border border-lime-400/40 bg-lime-400/10 flex items-center justify-center">
              <ShieldCheck className="size-4 text-lime-300" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide">
                VocaHub <span className="text-lime-400">Admin</span>
              </p>
              <p className="text-[11px] text-zinc-500 -mt-0.5">Command Center</p>
            </div>
          </div>

          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              {NAV_ITEMS.map((item) => (
                <NavigationMenuItem key={item.label}>
                  <NavigationMenuLink asChild data-active={item.active || undefined}>
                    <Link href={item.href}>{item.label}</Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="flex items-center gap-2">
            <Sheet open={isCommandOpen} onOpenChange={setIsCommandOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  className="hidden sm:inline-flex border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                >
                  <Search className="size-4" />
                  Quick Command
                </Button>
              </SheetTrigger>
              <SheetContent
                side="top"
                className="bg-zinc-950 border-zinc-800 p-0 sm:max-w-3xl sm:mx-auto sm:rounded-b-2xl"
              >
                <Command className="bg-transparent">
                  <CommandInput
                    placeholder="Cari aksi admin..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                  <CommandList>
                    {filteredActions.length === 0 && (
                      <CommandEmpty>Tidak ada aksi yang cocok.</CommandEmpty>
                    )}

                    {moderationActions.length > 0 && (
                      <CommandGroup>
                        <CommandGroupHeading>Moderation</CommandGroupHeading>
                        {moderationActions.map((action) => (
                          <CommandItem key={action.label} type="button">
                            <div>
                              <p>{action.label}</p>
                              <p className="text-xs text-zinc-500">{action.hint}</p>
                            </div>
                            <CommandShortcut>{action.shortcut}</CommandShortcut>
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    )}

                    {navigationActions.length > 0 && (
                      <>
                        <CommandSeparator />
                        <CommandGroup>
                          <CommandGroupHeading>Navigation</CommandGroupHeading>
                          {navigationActions.map((action) => (
                            <CommandItem key={action.label} type="button">
                              <div>
                                <p>{action.label}</p>
                                <p className="text-xs text-zinc-500">{action.hint}</p>
                              </div>
                              <CommandShortcut>{action.shortcut}</CommandShortcut>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </>
                    )}

                    {systemActions.length > 0 && (
                      <>
                        <CommandSeparator />
                        <CommandGroup>
                          <CommandGroupHeading>System</CommandGroupHeading>
                          {systemActions.map((action) => (
                            <CommandItem key={action.label} type="button">
                              <div>
                                <p>{action.label}</p>
                                <p className="text-xs text-zinc-500">{action.hint}</p>
                              </div>
                              <CommandShortcut>{action.shortcut}</CommandShortcut>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </>
                    )}
                  </CommandList>
                </Command>
              </SheetContent>
            </Sheet>

            <Button
              variant="ghost"
              size="icon"
              className="text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
            >
              <Bell className="size-4" />
            </Button>

            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="md:hidden border-zinc-700 bg-zinc-900 text-zinc-300"
                >
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-zinc-950 border-zinc-800">
                <div className="mt-8 flex flex-col gap-2">
                  {NAV_ITEMS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`rounded-lg px-3 py-2 text-sm transition-colors ${
                        item.active
                          ? "bg-lime-400/15 text-lime-300"
                          : "text-zinc-300 hover:bg-zinc-900"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-7xl px-4 py-6 space-y-6">
        <section className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {KPI_CARDS.map((kpi) => (
            <Card key={kpi.label} className="border-zinc-800 bg-zinc-900/60">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-zinc-500">{kpi.label}</p>
                    <p className="mt-1 text-2xl font-bold tracking-tight">{kpi.value}</p>
                    <p className="mt-1 text-xs text-lime-300/80">{kpi.meta}</p>
                  </div>
                  <div className="size-8 rounded-md border border-zinc-700 bg-zinc-900 flex items-center justify-center">
                    <kpi.icon className="size-4 text-zinc-300" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-[360px_minmax(0,1fr)]">
          <Card className="border-zinc-800 bg-zinc-900/50" id="moderation">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">Moderation Queue</CardTitle>
                <Badge className="bg-lime-400/15 text-lime-300 border-lime-400/30">
                  {MODERATION_QUEUE.length} active
                </Badge>
              </div>
              <CardDescription className="text-zinc-500">
                Prioritas berdasarkan severity dan waktu report.
              </CardDescription>
              <div className="flex items-center gap-2 pt-1">
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 border-zinc-700 bg-zinc-900 text-zinc-300"
                >
                  All
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 border-rose-500/40 bg-rose-500/10 text-rose-300"
                >
                  High
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 border-zinc-700 bg-zinc-900 text-zinc-300"
                >
                  Community
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="hidden lg:flex flex-col gap-2">
                {MODERATION_QUEUE.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveReportId(item.id)}
                    className={`w-full rounded-xl border p-3 text-left transition-colors ${
                      activeReportId === item.id
                        ? "border-lime-400/40 bg-lime-400/5"
                        : "border-zinc-800 bg-zinc-950/70 hover:border-zinc-700"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-zinc-100">{item.title}</p>
                      <Badge className={severityBadge(item.severity)}>{item.severity}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-zinc-500">{item.id}</p>
                    <div className="mt-2 flex items-center justify-between text-xs text-zinc-400">
                      <span>{item.type}</span>
                      <span>{item.age}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="lg:hidden flex flex-col gap-2">
                {MODERATION_QUEUE.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveReportId(item.id)
                      setMobileReportId(item.id)
                    }}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950/70 p-3 text-left transition-colors hover:border-zinc-700"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-zinc-100">{item.title}</p>
                      <Badge className={severityBadge(item.severity)}>{item.severity}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-zinc-500">{item.id}</p>
                    <div className="mt-2 flex items-center justify-between text-xs text-zinc-400">
                      <span>{item.type}</span>
                      <span>{item.age}</span>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="hidden lg:block space-y-4">
            <Card className="border-zinc-800 bg-zinc-900/50">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <CardTitle className="text-base">{activeReport.title}</CardTitle>
                    <CardDescription className="text-zinc-500 mt-1">
                      {activeReport.id} • reported by {activeReport.reporter}
                    </CardDescription>
                  </div>
                  <Badge className={severityBadge(activeReport.severity)}>
                    {activeReport.severity} severity
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-3">
                    <p className="text-zinc-500">Type</p>
                    <p className="mt-1 font-medium text-zinc-200">{activeReport.type}</p>
                  </div>
                  <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-3">
                    <p className="text-zinc-500">Age</p>
                    <p className="mt-1 font-medium text-zinc-200">{activeReport.age}</p>
                  </div>
                  <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-3">
                    <p className="text-zinc-500">Reporter</p>
                    <p className="mt-1 font-medium text-zinc-200">{activeReport.reporter}</p>
                  </div>
                </div>

                <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
                  <p className="text-xs text-zinc-500">Reason Summary</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {activeReport.reason}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button className="bg-lime-400 hover:bg-lime-300 text-zinc-950">
                    <CheckCircle2 className="size-4" />
                    Approve
                  </Button>
                  <Button
                    variant="outline"
                    className="border-rose-500/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                  >
                    <AlertTriangle className="size-4" />
                    Reject & Warn
                  </Button>
                  <Button
                    variant="outline"
                    className="border-zinc-700 bg-zinc-900 text-zinc-300"
                  >
                    <Clock3 className="size-4" />
                    Snooze 2h
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-zinc-800 bg-zinc-900/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Ops Snapshot</CardTitle>
                <CardDescription className="text-zinc-500">
                  Monitoring cepat untuk keputusan moderasi.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-3">
                  <p className="text-xs text-zinc-500">Avg Response</p>
                  <p className="mt-1 text-lg font-semibold text-zinc-100">6m 12s</p>
                </div>
                <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-3">
                  <p className="text-xs text-zinc-500">False Report</p>
                  <p className="mt-1 text-lg font-semibold text-zinc-100">14%</p>
                </div>
                <div className="rounded-lg border border-zinc-800 bg-zinc-950/80 p-3">
                  <p className="text-xs text-zinc-500">Escalations</p>
                  <p className="mt-1 text-lg font-semibold text-zinc-100">9</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-4" id="games">
          <Card className="border-zinc-800 bg-zinc-900/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <ChartNoAxesColumn className="size-4 text-lime-300" />
                Game Health
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-300">
              Retention D1 naik 4.3% sejak event weekend. 2 game perlu review crash log.
            </CardContent>
          </Card>
          <Card className="border-zinc-800 bg-zinc-900/50" id="community">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Users className="size-4 text-lime-300" />
                Community Pulse
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-300">
              34 thread aktif, 5 flagged untuk spam. Sentimen umum: positif 72%.
            </CardContent>
          </Card>
          <Card className="border-zinc-800 bg-zinc-900/50" id="settings">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Settings className="size-4 text-lime-300" />
                System Config
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-300">
              3 policy update pending approval. Integrasi webhook terakhir sinkron 2 menit lalu.
            </CardContent>
          </Card>
        </section>
      </main>

      <Drawer
        open={Boolean(mobileReportId)}
        onOpenChange={(open) => {
          if (!open) {
            setMobileReportId(null)
          }
        }}
      >
        <DrawerContent className="bg-zinc-950 border-zinc-800 text-zinc-100">
          <DrawerHeader className="text-left">
            <DrawerTitle>{mobileReport?.title}</DrawerTitle>
            <DrawerDescription className="text-zinc-500">
              {mobileReport?.id} • reported by {mobileReport?.reporter}
            </DrawerDescription>
          </DrawerHeader>
          {mobileReport && (
            <div className="px-4 pb-6 space-y-4">
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
                <p className="text-xs text-zinc-500">Reason Summary</p>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                  {mobileReport.reason}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button className="bg-lime-400 hover:bg-lime-300 text-zinc-950">
                  <CheckCircle2 className="size-4" />
                  Approve
                </Button>
                <Button
                  variant="outline"
                  className="border-rose-500/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                >
                  Reject
                </Button>
              </div>
            </div>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  )
}
