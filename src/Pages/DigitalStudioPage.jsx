import { lazy, Suspense, useCallback, useRef, useState } from "react"
import { Helmet } from "react-helmet-async"
import DesignQuoteBar from "../Components/Studio/DesignQuoteBar.jsx"
import Studio from "../Components/Studio/Studio.jsx"
import { downloadDesignReport } from "../Components/Studio/designReport.js"
import { DEFAULT_SIZE, FLOORS } from "../Content/liftConfig.js"

const Configurator = lazy(() =>
  import("../Components/Configurator/Configurator.jsx")
)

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

const EMPTY_FINISH = {
  material: "Not selected",
  finish: "Not selected",
  surface: "Not selected",
}

// Converts one studio panel into the { material, finish, surface } shape of your schema
const toFinish = (panel) => {
  if (!panel) return EMPTY_FINISH

  return {
    material: panel.material || EMPTY_FINISH.material,
    finish: panel.finish || EMPTY_FINISH.finish,
    surface:
      panel.type === "Color"
        ? colorNames[panel.color] ?? panel.color
        : panel.surface || panel.type || EMPTY_FINISH.surface,
  }
}

const getTotalShaftHeight = (size, stops) =>
  size.pit + (stops - 1) * size.floorHeight + size.overhead

const buildElevatorPayload = (configuratorConfiguration) => {
  const { activeFloor, size } = configuratorConfiguration
  const floor = FLOORS[activeFloor]

  return {
    floors: floor.floor,
    totalStops: floor.stops,
    cabinSize: {
      length: size.length,
      breadth: size.breadth,
      height: size.cabinHeight,
    },
    loadCapacity: size.capacity,
    floorToFloorHeight: size.floorHeight,
    pitDepth: size.pit,
    overheadHeight: size.overhead,
    shaftHeight: getTotalShaftHeight(size, floor.stops),
    shaftHeightConfirmed: false,
  }
}

const buildCabinFinishesPayload = (studioConfiguration) => {
  const panels = studioConfiguration?.panels ?? {}

  return {
    panels: [
      { key: "A", panelName: "Panel A", wall: "Left wall" },
      { key: "B", panelName: "Panel B", wall: "Back wall" },
      { key: "C", panelName: "Panel C", wall: "Right wall" },
    ].map(({ key, panelName, wall }) => ({
      panelName,
      wall,
      sections: [1, 2, 3].map((number) => toFinish(panels[`${key}${number}`])),
    })),
    ceiling: toFinish(panels.CEIL),
    floor: toFinish(panels.FLOOR),
  }
}

const getStudioDetails = (configuration) => {
  if (!configuration?.panels) return ["No cabin finish selections have been made."]

  const rows = [
    { key: "A", label: "Left wall" },
    { key: "B", label: "Back wall" },
    { key: "C", label: "Right wall" },
  ]
  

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
  const [studioConfiguration, setStudioConfiguration] = useState(null)
  const [configuratorConfiguration, setConfiguratorConfiguration] = useState(
    { activeFloor: 1, size: DEFAULT_SIZE }
  )
  const [saveMessage, setSaveMessage] = useState("")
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

  const handleSaveDesign = async () => {
    if (!studioConfiguration?.panels || !configuratorConfiguration?.size) {
      setSaveMessage("Your design is still loading. Please try again in a moment.")
      return
    }

    const savedAt = new Date().toISOString()
    try {
      await downloadDesignReport({
        studio: studioConfiguration,
        configurator: configuratorConfiguration,
        savedAt,
      })
      setSaveMessage(`PDF downloaded: nvanz-elevator-design-${savedAt.slice(0, 10)}.pdf`)
    } catch (error) {
      setSaveMessage(`Unable to download the PDF: ${error.message}`)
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
         <meta
    name="robots"
    content="index, follow, max-image-preview:large"
  />
      
{/* OG Tag */}
      <meta property="og:type" content="website"/>
<meta property="og:site_name" content="NVANZ Elevators"/>
<meta property="og:title" content="Elevator Cabin Design Studio – Customize Online | NVANZ"/>
<meta property="og:description" content="Pick panels, glass, finishes and size for your elevator cabin. Download a PDF or request a free quote."/>
<meta property="og:url" content="https://nvanzelevators.com/design-studio"/>
<meta property="og:image" content="https://nvanzelevators.com/assets/product-page-banner-img.webp"/>
<meta property="og:image:width" content="1200"/>
<meta property="og:image:height" content="630"/>
<meta property="og:image:alt" content="NVANZ Design Studio showing an elevator cabin with custom wall panels"/>
<meta property="og:locale" content="en_IN"/>

{/* Twitter Card */}
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Elevator Cabin Design Studio – Customize Online | NVANZ" />
         
<meta name="twitter:description" content="Design your elevator cabin online and request a free quote." />
<meta name="twitter:image" content="https://nvanzelevators.com/assets/product-page-banner-img.webp" />

<meta name="twitter:image:alt" content="NVANZ Design Studio showing an elevator cabin with custom wall panels" />


 <script type="application/ld+json">
    {JSON.stringify(
      {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://nvanzelevators.com/design-studio#webpage",
      "url": "https://nvanzelevators.com/design-studio",
      "name": "Elevator Cabin Design Studio – Customize Online | NVANZ",
      "isPartOf": { "@id": "https://nvanzelevators.com/#website" },
      "breadcrumb": { "@id": "https://nvanzelevators.com/design-studio#breadcrumb" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://nvanzelevators.com/design-studio#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://nvanzelevators.com/" },
        { "@type": "ListItem", "position": 2, "name": "Design Studio", "item": "https://nvanzelevators.com/design-studio" }
      ]
    },
    {
      "@type": "WebApplication",
      "name": "NVANZ Elevator Design Studio",
      "url": "https://nvanzelevators.com/design-studio",
      "applicationCategory": "DesignApplication",
      "operatingSystem": "Web",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
      "publisher": { "@id": "https://nvanzelevators.com/#organization" }
    },
    {
      "@type": "Organization",
      "@id": "https://nvanzelevators.com/#organization",
      "name": "NVANZ Elevators",
      "url": "https://nvanzelevators.com/",
      "logo": "https://nvanzelevators.com/assets/nvanz-logo.png",
      "sameAs": [
        "https://www.instagram.com/nvanzelevators",
        "https://www.linkedin.com/company/nvanz-elevators/",
        "https://www.facebook.com/people/NVANZ-Elevators/61595375391562/",
        "https://www.youtube.com/@NVANZElevators"
      ]
    }
  ]
}


    )}
  </script>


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
                className={`min-h-11 flex-1 cursor-pointer rounded-full px-4 font-inter text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A60F] sm:text-base ${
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
            <Suspense
              fallback={
                <div
                  className="mt-5 flex min-h-[50vh] items-center justify-center rounded-[20px] border border-[#E9A60F4D] bg-[#0000004D] text-sm text-[#D8D2C6]"
                  role="status"
                >
                  Loading configurator...
                </div>
              }
            >
              <Configurator
                initialConfiguration={configuratorConfiguration}
                onConfigurationChange={handleConfiguratorChange}
              />
            </Suspense>
          )}
        </div>

        <DesignQuoteBar   apiUrl="/api/elevator-configurations"
  configuration={{
    elevator: buildElevatorPayload(configuratorConfiguration),
    cabinFinishes: buildCabinFinishesPayload(studioConfiguration),
  }}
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
