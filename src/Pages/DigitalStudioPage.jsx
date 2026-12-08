import { useCallback, useRef, useState } from "react"
import { Helmet } from "react-helmet-async"
import Configurator from "../Components/Configurator/Configurator.jsx"
import DesignQuoteBar from "../Components/Studio/DesignQuoteBar.jsx"
import Studio from "../Components/Studio/Studio.jsx"
import { DEFAULT_SIZE, FLOORS } from "../Content/liftConfig.js"

const STORAGE_KEY = "nvanz-design-studio"
const PANEL_IDS = ["A1", "A2", "A3", "B1", "B2", "B3", "C1", "C2", "C3", "CEIL", "FLOOR"]
const SIZE_KEYS = [
  "length",
  "breadth",
  "capacity",
  "pit",
  "cabinHeight",
  "floorHeight",
  "overhead",
]

const isRecord = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value)

const isValidSavedDesign = (design) => {
  if (
    !isRecord(design) ||
    design.version !== 1 ||
    !isRecord(design.studio) ||
    !isRecord(design.studio.panels) ||
    !PANEL_IDS.every((id) => {
      const panel = design.studio.panels[id]
      return (
        isRecord(panel) &&
        ["type", "surface", "color", "finish", "material"].every(
          (key) => typeof panel[key] === "string"
        )
      )
    }) ||
    !PANEL_IDS.includes(design.studio.activeSection) ||
    !isRecord(design.configurator) ||
    !Number.isInteger(design.configurator.activeFloor) ||
    design.configurator.activeFloor < 0 ||
    design.configurator.activeFloor >= FLOORS.length ||
    !isRecord(design.configurator.size)
  ) {
    return false
  }

  return SIZE_KEYS.every(
    (key) =>
      Number.isFinite(design.configurator.size[key]) &&
      design.configurator.size[key] > 0
  )
}

const loadSavedDesign = () => {
  if (typeof window === "undefined") {
    return { design: null, message: "" }
  }

  try {
    const savedValue = window.localStorage.getItem(STORAGE_KEY)
    if (!savedValue) return { design: null, message: "" }

    const design = JSON.parse(savedValue)
    if (!isValidSavedDesign(design)) {
      return {
        design: null,
        message: "The saved design could not be restored. Save a new design to replace it.",
      }
    }

    return { design, message: "Your saved design was restored." }
  } catch {
    return {
      design: null,
      message: "Saved designs are unavailable in this browser. You can still request a quote.",
    }
  }
}

const getStudioDetails = (configuration) => {
  if (!configuration?.panels) return ["No cabin finish selections have been made."]

  const rows = [
    { key: "A", label: "Left wall" },
    { key: "B", label: "Back wall" },
    { key: "C", label: "Right wall" },
  ]
  const colorNames = {
    "#5B2A4A": "Amethyst Copper",
    "#C9A46A": "Champagne Classic",
    "#16130F": "Midnight Gold",
    "#5A3A24": "Walnut Lounge",
    "#CFD9DC": "Frost Pearl",
    "#3A3836": "Graphite",
    "#ECE3D0": "Ivory",
    "#FFFFFF": "White",
    "#ffffff": "White",
  }

  const describePanel = (panel) => {
    const appearance =
      panel.type === "Color"
        ? colorNames[panel.color] ?? panel.color
        : `${panel.type} - ${panel.surface}`

    return `${appearance} · ${panel.finish} · ${panel.material}`
  }

  return [
    ...rows.map(({ key, label }) => {
      const sections = [1, 2, 3]
        .map((number) => {
          const panel = configuration.panels[`${key}${number}`]
          return panel ? `${number}: ${describePanel(panel)}` : null
        })
        .filter(Boolean)

      return `Panel ${key} (${label}): ${sections.join(" | ")}`
    }),
    `Ceiling: ${describePanel(configuration.panels.CEIL)}`,
    `Floor: ${describePanel(configuration.panels.FLOOR)}`,
  ]
}

const getConfiguratorDetails = (configuration) => {
  const { activeFloor, size } = configuration
  const floor = FLOORS[activeFloor]
  const totalShaftHeight =
    size.pit + (floor.stops - 1) * size.floorHeight + size.overhead

  return [
    `Floors: ${floor.floor} (${floor.stops} stops)`,
    `Cabin size: Length ${size.length} mm × Breadth ${size.breadth} mm`,
    `Load capacity: ${size.capacity} kg`,
    `Cabin height: ${size.cabinHeight} mm`,
    `Floor-to-floor height: ${size.floorHeight} mm`,
    `Pit depth: ${size.pit} mm`,
    `Overhead height: ${size.overhead} mm`,
    `Calculated shaft height: ${totalShaftHeight.toLocaleString("en-US")} mm (to be confirmed on site)`,
  ]
}

const DigitalStudioPage = () => {
  const [activeTab, setActiveTab] = useState("studio")
  const [initialSavedDesign] = useState(loadSavedDesign)
  const [studioConfiguration, setStudioConfiguration] = useState(
    initialSavedDesign.design?.studio ?? null
  )
  const [configuratorConfiguration, setConfiguratorConfiguration] = useState(
    initialSavedDesign.design?.configurator ?? {
      activeFloor: 1,
      size: DEFAULT_SIZE,
    }
  )
  const [saveMessage, setSaveMessage] = useState(initialSavedDesign.message)
  const studioConfigurationRef = useRef(studioConfiguration)
  const configuratorConfigurationRef = useRef(configuratorConfiguration)

  const handleStudioChange = useCallback((configuration) => {
    const previousConfiguration = studioConfigurationRef.current
    const hasChanged =
      previousConfiguration &&
      (previousConfiguration.panels !== configuration.panels ||
        previousConfiguration.activeSection !== configuration.activeSection)

    studioConfigurationRef.current = configuration
    setStudioConfiguration(configuration)
    if (hasChanged) setSaveMessage("")
  }, [])

  const handleConfiguratorChange = useCallback((configuration) => {
    const previousConfiguration = configuratorConfigurationRef.current
    const hasChanged =
      previousConfiguration &&
      (previousConfiguration.activeFloor !== configuration.activeFloor ||
        previousConfiguration.size !== configuration.size)

    configuratorConfigurationRef.current = configuration
    setConfiguratorConfiguration(configuration)
    if (hasChanged) setSaveMessage("")
  }, [])

  const handleSaveDesign = () => {
    if (!studioConfiguration) {
      setSaveMessage("Please wait for your design to finish loading, then try again.")
      return
    }

    const savedDesign = {
      version: 1,
      savedAt: new Date().toISOString(),
      studio: studioConfiguration,
      configurator: configuratorConfiguration,
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedDesign))
      setSaveMessage("Design saved in this browser.")
    } catch {
      setSaveMessage("Unable to save in this browser. You can still request a quote.")
    }
  }

  const floor = FLOORS[configuratorConfiguration.activeFloor]
  const activePanel = studioConfiguration?.panels?.[studioConfiguration.activeSection]
  const activePanelFinish = activePanel
    ? activePanel.type === "Color"
      ? activePanel.color
      : `${activePanel.type} · ${activePanel.surface}`
    : "Select a finish"
  const badges = [
    { label: "Floors", value: floor.floor },
    {
      label: "Size",
      value: `${configuratorConfiguration.size.length} × ${configuratorConfiguration.size.breadth} mm`,
    },
    activeTab === "studio"
      ? {
          label: `Panel ${studioConfiguration?.activeSection ?? "A2"}`,
          value: activePanelFinish,
        }
      : {
          label: "Capacity",
          value: `${configuratorConfiguration.size.capacity} kg`,
        },
  ]
  const quoteDetails = [
    `Request source: ${activeTab === "studio" ? "Design Studio" : "Elevator Configurator"}`,
    "",
    "Elevator configuration",
    ...getConfiguratorDetails(configuratorConfiguration),
    "",
    "Cabin finishes",
    ...getStudioDetails(studioConfiguration),
  ]

  return (
    <>
      <Helmet>
        <title>Design Studio | NVANZ Elevators</title>
        <meta
          name="description"
          content="Design your elevator cabin, choose premium finishes, and configure its size and floor requirements with the NVANZ Design Studio."
        />
        <link
          rel="canonical"
          href="https://www.nvanzelevators.com/design-studio/"
        />
      </Helmet>

      <main className="relative w-full overflow-x-clip bg-[linear-gradient(135deg,#0D0B09_0%,#1C1610_45%,#2A1D08_100%)]">
        <div className="mx-auto w-[min(94%,80rem)] py-10 sm:py-12">
          <header className="text-center">
            <span className="inline-flex rounded-full border border-[#E9A60F] px-4 py-1 font-inter text-[11px] font-bold tracking-[0.12em] text-[#E9A60F]">
              NVANZ DESIGN STUDIO
            </span>
            <h1 className="mt-4 font-bebas text-[clamp(2.75rem,7vw,5rem)] leading-none text-white">
              Design your <span className="text-[#E9A60F]">elevator</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-inter text-sm leading-6 text-[#D8D2C6] sm:text-base">
              Personalize your cabin finishes or configure the key lift
              dimensions. Your selections stay with you as you switch between
              the two tools.
            </p>
          </header>

          <div
            role="group"
            aria-label="Choose a design tool"
            className="mx-auto mt-7 flex w-full max-w-[550px] rounded-full border border-[#E9A60F80] bg-black/40 p-1.5"
          >
            {[
              { id: "studio", label: "Design Studio" },
              { id: "configurator", label: "Configurator" },
            ].map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={activeTab === id}
                onClick={() => setActiveTab(id)}
                className={`min-h-11 flex-1 rounded-full px-4 font-inter text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A60F] sm:text-base ${
                  activeTab === id
                    ? "bg-[#E9A60F] text-[#141210]"
                    : "text-[#D8D2C6] hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {activeTab === "studio" ? (
            <Studio
              initialConfiguration={studioConfiguration ?? undefined}
              onConfigurationChange={handleStudioChange}
            />
          ) : (
            <Configurator
              initialConfiguration={configuratorConfiguration}
              onConfigurationChange={handleConfiguratorChange}
            />
          )}
        </div>

        <DesignQuoteBar
          activeTab={activeTab}
          badges={badges}
          quoteDetails={quoteDetails}
          onSaveDesign={handleSaveDesign}
          saveMessage={saveMessage}
        />
      </main>
    </>
  )
}

export default DigitalStudioPage
