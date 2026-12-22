import { Geologica } from "next/font/google";

/**
 * The one Flicks family, self-hosted through `next/font`. The variable cut is
 * needed: display type is set at 850. `latin-ext` carries the naira sign.
 */
export const geologica = Geologica({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-geologica",
});
