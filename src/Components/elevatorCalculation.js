// Numbers measured from the DXF at its original size
export const DRAWING = {
  shaftWidth: 1356,
  shaftDepth: 2240,
  carWidth: 1046,
  carDepth: 1607,
  leftBracket: 160,
  rightBracket: 160,
  backGap: 365,
  frontGap: 120,
};

export function calculateElevatorLayout({
  shaftWidth,
  shaftDepth,
  leftBracket = DRAWING.leftBracket,
  rightBracket = DRAWING.rightBracket,
  backGap = DRAWING.backGap,
  frontGap = DRAWING.frontGap,
}) {
  // Cabin = drawn cabin + (shaft change) - (extra bracket / gap)
  const cabinWidth = Math.max(
    DRAWING.carWidth +
      (shaftWidth - DRAWING.shaftWidth) -
      (leftBracket - DRAWING.leftBracket) -
      (rightBracket - DRAWING.rightBracket),
    300
  );

  const cabinDepth = Math.max(
    DRAWING.carDepth +
      (shaftDepth - DRAWING.shaftDepth) -
      (backGap - DRAWING.backGap) -
      (frontGap - DRAWING.frontGap),
    300
  );

  return {
    shaftWidth,
    shaftDepth,
    leftBracket,
    rightBracket,
    backGap,
    frontGap,
    cabinWidth,
    cabinDepth,
    leftBracketPosition: leftBracket,
    rightBracketPosition: shaftWidth - rightBracket,
    availableDepth: shaftDepth - backGap - frontGap,
  };
}