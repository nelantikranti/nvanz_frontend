import { FLOORS } from "../../Content/liftConfig.js"

const COLORS = {
  ink: [33, 29, 23],
  gold: [185, 131, 18],
  lightGold: [233, 166, 15],
  cream: [248, 245, 237],
  muted: [112, 103, 90],
  line: [222, 214, 199],
  white: [255, 255, 255],
}

const formatNumber = (value) => Number(value).toLocaleString("en-US")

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

const getPanelAppearance = (panel) =>
  panel.type === "Color"
    ? colorNames[panel.color] ?? panel.color
    : `${panel.type}${panel.surface ? ` - ${panel.surface}` : ""}`

const setTextColor = (pdf, color) => pdf.setTextColor(...color)
const setFillColor = (pdf, color) => pdf.setFillColor(...color)
const setDrawColor = (pdf, color) => pdf.setDrawColor(...color)

const drawFooter = (pdf, pageNumber, totalPages) => {
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  setDrawColor(pdf, COLORS.line)
  pdf.line(15, pageHeight - 17, pageWidth - 15, pageHeight - 17)
  pdf.setFont("helvetica", "normal")
  pdf.setFontSize(8)
  setTextColor(pdf, COLORS.muted)
  pdf.text("NVANZ Elevators - Preliminary design summary", 15, pageHeight - 10)
  pdf.text(`${pageNumber} / ${totalPages}`, pageWidth - 15, pageHeight - 10, {
    align: "right",
  })
}

const drawHeader = (pdf, savedAt) => {
  const pageWidth = pdf.internal.pageSize.getWidth()
  setFillColor(pdf, COLORS.ink)
  pdf.rect(0, 0, pageWidth, 43, "F")
  setFillColor(pdf, COLORS.lightGold)
  pdf.rect(0, 43, pageWidth, 2, "F")
  pdf.setFont("helvetica", "bold")
  pdf.setFontSize(10)
  setTextColor(pdf, COLORS.lightGold)
  pdf.text("NVANZ ELEVATORS  /  DESIGN STUDIO", 15, 15)
  pdf.setFontSize(23)
  setTextColor(pdf, COLORS.white)
  pdf.text("Elevator Design Report", 15, 28)
  pdf.setFont("helvetica", "normal")
  pdf.setFontSize(8)
  setTextColor(pdf, [225, 218, 204])
  pdf.text(`Prepared ${new Date(savedAt).toLocaleString()}`, 15, 37)
}

const drawMetric = (pdf, x, y, width, label, value) => {
  setFillColor(pdf, COLORS.cream)
  setDrawColor(pdf, COLORS.line)
  pdf.roundedRect(x, y, width, 19, 2, 2, "FD")
  pdf.setFont("helvetica", "normal")
  pdf.setFontSize(7)
  setTextColor(pdf, COLORS.muted)
  pdf.text(label.toUpperCase(), x + 3, y + 6)
  pdf.setFont("helvetica", "bold")
  pdf.setFontSize(10)
  setTextColor(pdf, COLORS.ink)
  pdf.text(String(value), x + 3, y + 14)
}

const drawSectionTitle = (pdf, title, x, y) => {
  pdf.setFont("helvetica", "bold")
  pdf.setFontSize(12)
  setTextColor(pdf, COLORS.ink)
  pdf.text(title, x, y)
  setFillColor(pdf, COLORS.gold)
  pdf.rect(x, y + 2, 18, 1, "F")
}

const drawSpecification = (pdf, x, y, width, label, value) => {
  pdf.setFont("helvetica", "normal")
  pdf.setFontSize(8)
  setTextColor(pdf, COLORS.muted)
  pdf.text(label, x, y)
  pdf.setFont("helvetica", "bold")
  setTextColor(pdf, COLORS.ink)
  pdf.text(String(value), x + width, y, { align: "right" })
  setDrawColor(pdf, COLORS.line)
  pdf.line(x, y + 2, x + width, y + 2)
}

const drawCabinPlan = (pdf, x, y, width, size) => {
  const cardHeight = 103
  setFillColor(pdf, COLORS.ink)
  pdf.roundedRect(x, y, width, cardHeight, 3, 3, "F")
  pdf.setFont("helvetica", "bold")
  pdf.setFontSize(9)
  setTextColor(pdf, COLORS.lightGold)
  pdf.text("CABIN PLAN", x + width / 2, y + 10, { align: "center" })

  const maxShapeWidth = width * 0.42
  const maxShapeHeight = 49
  const scale = Math.min(maxShapeWidth / size.breadth, maxShapeHeight / size.length)
  const cabinWidth = size.breadth * scale
  const cabinHeight = size.length * scale
  const cabinX = x + width * 0.35 - cabinWidth / 2
  const cabinY = y + 27
  const gap = 4
  const shaftX = cabinX - gap
  const shaftY = cabinY - gap

  setDrawColor(pdf, COLORS.lightGold)
  pdf.setLineDashPattern([1, 1], 0)
  pdf.rect(shaftX, shaftY, cabinWidth + gap * 2, cabinHeight + gap * 2)
  pdf.setLineDashPattern([], 0)
  setFillColor(pdf, [48, 40, 29])
  pdf.rect(cabinX, cabinY, cabinWidth, cabinHeight, "F")
  setDrawColor(pdf, COLORS.lightGold)
  pdf.setLineWidth(1)
  pdf.rect(cabinX, cabinY, cabinWidth, cabinHeight)
  setFillColor(pdf, COLORS.lightGold)
  pdf.rect(cabinX + cabinWidth * 0.2, cabinY + cabinHeight - 1.5, cabinWidth * 0.6, 1.5, "F")

  pdf.setFont("helvetica", "normal")
  pdf.setFontSize(7)
  setTextColor(pdf, COLORS.white)
  pdf.text(`Breadth ${formatNumber(size.breadth)} mm`, x + width / 2, y + 23, {
    align: "center",
  })
  pdf.text(`Length ${formatNumber(size.length)} mm`, x + width / 2, y + 88, {
    align: "center",
  })
  pdf.setFontSize(6)
  setTextColor(pdf, [210, 201, 185])
  pdf.text("Dashed outline: shaft clearance", x + width / 2, y + 97, {
    align: "center",
  })
}

const drawShaftElevation = (pdf, x, y, width, size, stops) => {
  const cardHeight = 103
  setFillColor(pdf, COLORS.ink)
  pdf.roundedRect(x, y, width, cardHeight, 3, 3, "F")
  pdf.setFont("helvetica", "bold")
  pdf.setFontSize(9)
  setTextColor(pdf, COLORS.lightGold)
  pdf.text("SHAFT ELEVATION", x + width / 2, y + 10, { align: "center" })

  const chartTop = y + 20
  const chartHeight = 61
  const shaftX = x + 12
  const shaftWidth = 19
  const totalHeight = size.overhead + (stops - 1) * size.floorHeight + size.pit
  const scale = chartHeight / totalHeight
  const overheadHeight = size.overhead * scale
  const travelHeight = (stops - 1) * size.floorHeight * scale
  const pitHeight = size.pit * scale
  const groundY = chartTop + overheadHeight + travelHeight
  const shaftBottom = groundY + pitHeight

  setFillColor(pdf, [48, 40, 29])
  pdf.rect(shaftX, chartTop, shaftWidth, shaftBottom - chartTop, "F")
  setDrawColor(pdf, COLORS.lightGold)
  pdf.setLineWidth(0.7)
  pdf.rect(shaftX, chartTop, shaftWidth, shaftBottom - chartTop)

  for (let index = 0; index < stops; index += 1) {
    const floorY = groundY - index * size.floorHeight * scale
    pdf.line(shaftX, floorY, shaftX + shaftWidth, floorY)
    pdf.setFont("helvetica", "normal")
    pdf.setFontSize(6)
    setTextColor(pdf, COLORS.white)
    pdf.text(index === 0 ? "G" : String(index), shaftX - 3, floorY + 1, {
      align: "right",
    })
  }

  const carHeight = Math.min(size.cabinHeight * scale, size.floorHeight * scale - 1)
  setFillColor(pdf, [98, 72, 13])
  pdf.rect(shaftX + shaftWidth / 2 - 3, groundY - carHeight, 6, carHeight, "F")
  setDrawColor(pdf, COLORS.lightGold)
  pdf.rect(shaftX + shaftWidth / 2 - 3, groundY - carHeight, 6, carHeight)

  const detailX = x + 39
  const detailWidth = width - 43
  const details = [
    `Overhead ${formatNumber(size.overhead)} mm`,
    `Floor ${formatNumber(size.floorHeight)} mm`,
    `Pit ${formatNumber(size.pit)} mm`,
    `${stops} stops`,
  ]
  pdf.setFont("helvetica", "normal")
  pdf.setFontSize(7)
  setTextColor(pdf, COLORS.white)
  details.forEach((detail, index) => {
    pdf.text(detail, detailX, chartTop + 10 + index * 10, {
      maxWidth: detailWidth,
    })
  })
  pdf.setFontSize(6)
  setTextColor(pdf, [210, 201, 185])
  pdf.text("Diagram not to construction scale", x + width / 2, y + 97, {
    align: "center",
  })
}

const drawDisclaimer = (pdf, x, y, width) => {
  setFillColor(pdf, COLORS.cream)
  pdf.roundedRect(x, y, width, 21, 2, 2, "F")
  setFillColor(pdf, COLORS.gold)
  pdf.rect(x, y, 1.5, 21, "F")
  pdf.setFont("helvetica", "bold")
  pdf.setFontSize(7)
  setTextColor(pdf, COLORS.ink)
  pdf.text("Planning note", x + 5, y + 6)
  pdf.setFont("helvetica", "normal")
  setTextColor(pdf, COLORS.muted)
  const lines = pdf.splitTextToSize(
    "Preliminary design only. Final dimensions, shaft clearances, capacity, structural requirements, and installation feasibility must be confirmed by NVANZ after a site assessment.",
    width - 10
  )
  pdf.text(lines, x + 5, y + 11)
}

const drawPanelSchedule = (pdf, studio, savedAt) => {
  const pageWidth = pdf.internal.pageSize.getWidth()
  const x = 15
  const width = pageWidth - 30
  const panelRows = [
    { id: "A1", name: "Left wall - section 1" },
    { id: "A2", name: "Left wall - section 2" },
    { id: "A3", name: "Left wall - section 3" },
    { id: "B1", name: "Back wall - section 1" },
    { id: "B2", name: "Back wall - section 2" },
    { id: "B3", name: "Back wall - section 3" },
    { id: "C1", name: "Right wall - section 1" },
    { id: "C2", name: "Right wall - section 2" },
    { id: "C3", name: "Right wall - section 3" },
    { id: "CEIL", name: "Ceiling" },
    { id: "FLOOR", name: "Floor" },
  ]

  pdf.addPage()
  drawHeader(pdf, savedAt)
  drawSectionTitle(pdf, "Cabin panel finish schedule", x, 58)

  const tableY = 68
  const rowHeight = 12
  const columns = [
    { x: x + 4, title: "PANEL", width: 52 },
    { x: x + 59, title: "APPEARANCE", width: 59 },
    { x: x + 125, title: "FINISH", width: 31 },
    { x: x + 161, title: "MATERIAL", width: 30 },
  ]

  setFillColor(pdf, COLORS.ink)
  pdf.roundedRect(x, tableY, width, 10, 1, 1, "F")
  pdf.setFont("helvetica", "bold")
  pdf.setFontSize(7)
  setTextColor(pdf, COLORS.white)
  columns.forEach(({ x: columnX, title }) => pdf.text(title, columnX, tableY + 6.5))

  panelRows.forEach(({ id, name }, index) => {
    const panel = studio.panels[id]
    const rowY = tableY + 10 + index * rowHeight
    if (index % 2 === 0) {
      setFillColor(pdf, COLORS.cream)
      pdf.rect(x, rowY, width, rowHeight, "F")
    }

    pdf.setFont("helvetica", "bold")
    pdf.setFontSize(8)
    setTextColor(pdf, COLORS.ink)
    pdf.text(id, columns[0].x, rowY + 5)
    pdf.setFont("helvetica", "normal")
    pdf.setFontSize(7)
    setTextColor(pdf, COLORS.muted)
    pdf.text(name, columns[0].x, rowY + 9)

    const swatch =
      typeof panel.color === "string" && /^#[\da-f]{3,8}$/i.test(panel.color)
        ? panel.color
        : "#d8d2c6"
    const rgb = [
      Number.parseInt(swatch.slice(1, 3), 16),
      Number.parseInt(swatch.slice(3, 5), 16),
      Number.parseInt(swatch.slice(5, 7), 16),
    ]
    setFillColor(pdf, rgb)
    setDrawColor(pdf, COLORS.line)
    pdf.rect(columns[1].x, rowY + 3, 5, 5, "FD")
    pdf.setFontSize(7)
    setTextColor(pdf, COLORS.ink)
    pdf.text(getPanelAppearance(panel), columns[1].x + 8, rowY + 6.5, {
      maxWidth: columns[1].width - 8,
    })
    pdf.text(panel.finish, columns[2].x, rowY + 6.5, {
      maxWidth: columns[2].width,
    })
    pdf.text(panel.material, columns[3].x, rowY + 6.5, {
      maxWidth: columns[3].width,
    })
    setDrawColor(pdf, COLORS.line)
    pdf.line(x, rowY + rowHeight, x + width, rowY + rowHeight)
  })

  const noteY = tableY + 10 + panelRows.length * rowHeight + 10
  drawDisclaimer(pdf, x, noteY, width)
  drawFooter(pdf, 2, 2)
}

export const createDesignReportPdf = async ({ studio, configurator, savedAt }) => {
  if (!studio?.panels || !configurator?.size) {
    throw new Error("The cabin and configurator selections are not ready.")
  }

  const { jsPDF } = await import("jspdf")
  const floor = FLOORS[configurator.activeFloor]
  if (!floor) {
    throw new Error("The selected floor configuration is not valid.")
  }

  const { size } = configurator
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" })
  const pageWidth = pdf.internal.pageSize.getWidth()
  const margin = 15
  const contentWidth = pageWidth - margin * 2
  const metricGap = 3
  const metricWidth = (contentWidth - metricGap * 3) / 4

  drawHeader(pdf, savedAt)
  const metricY = 52
  drawMetric(pdf, margin, metricY, metricWidth, "Floor plan", floor.floor)
  drawMetric(
    pdf,
    margin + metricWidth + metricGap,
    metricY,
    metricWidth,
    "Cabin size",
    `${formatNumber(size.length)} x ${formatNumber(size.breadth)} mm`
  )
  drawMetric(
    pdf,
    margin + (metricWidth + metricGap) * 2,
    metricY,
    metricWidth,
    "Capacity",
    `${formatNumber(size.capacity)} kg`
  )
  drawMetric(
    pdf,
    margin + (metricWidth + metricGap) * 3,
    metricY,
    metricWidth,
    "Stops",
    floor.stops
  )

  drawSectionTitle(pdf, "Configurator specifications", margin, 82)
  const leftX = margin
  const rightX = pageWidth / 2 + 3
  const columnWidth = contentWidth / 2 - 6
  const specs = [
    ["Cabin length", `${formatNumber(size.length)} mm`],
    ["Cabin breadth", `${formatNumber(size.breadth)} mm`],
    ["Load capacity", `${formatNumber(size.capacity)} kg`],
    ["Cabin height", `${formatNumber(size.cabinHeight)} mm`],
    ["Floor-to-floor height", `${formatNumber(size.floorHeight)} mm`],
    ["Pit depth", `${formatNumber(size.pit)} mm`],
    ["Overhead height", `${formatNumber(size.overhead)} mm`],
    [
      "Calculated shaft height",
      `${formatNumber(size.pit + (floor.stops - 1) * size.floorHeight + size.overhead)} mm`,
    ],
  ]
  specs.forEach(([label, value], index) => {
    const columnX = index < 4 ? leftX : rightX
    const row = index < 4 ? index : index - 4
    drawSpecification(pdf, columnX, 94 + row * 9, columnWidth, label, value)
  })

  drawSectionTitle(pdf, "Cabin and shaft drawings", margin, 140)
  const diagramY = 148
  const diagramGap = 5
  const diagramWidth = (contentWidth - diagramGap) / 2
  drawCabinPlan(pdf, margin, diagramY, diagramWidth, size)
  drawShaftElevation(
    pdf,
    margin + diagramWidth + diagramGap,
    diagramY,
    diagramWidth,
    size,
    floor.stops
  )
  drawDisclaimer(pdf, margin, 260, contentWidth)
  drawFooter(pdf, 1, 2)
  drawPanelSchedule(pdf, studio, savedAt)

  const date = new Date(savedAt).toISOString().slice(0, 10)
  return {
    pdf,
    filename: `nvanz-elevator-design-${date}.pdf`,
  }
}

export const downloadDesignReport = async (configuration) => {
  const { pdf, filename } = await createDesignReportPdf(configuration)
  pdf.save(filename)
}
