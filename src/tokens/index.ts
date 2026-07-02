import { spacing, spacingPx } from "./spacing";
import { colors } from "./colors";
import { corner, radius } from "./radius";
import { typography } from "./typography";
import { shadows, focusRing, blur } from "./shadows";

export { spacing, spacingPx, type SpacingToken } from "./spacing";
export {
  colors,
  base,
  gray,
  ngray,
  lgreen,
  lblue,
  blue,
  red,
  green,
  yellow,
  accent,
  semantic,
} from "./colors";
export { corner, radius } from "./radius";
// `RadiusMode` is re-exported from ./theme (identical union) to avoid a name clash.
export { typography, type TextStyle, type TypographyToken } from "./typography";
export {
  shadows,
  focusRing,
  blur,
  type ShadowToken,
  type BlurToken,
} from "./shadows";

/** Single aggregated token object for convenience. */
export const tokens = {
  spacing,
  spacingPx,
  colors,
  corner,
  radius,
  typography,
  shadows,
  focusRing,
  blur,
} as const;
