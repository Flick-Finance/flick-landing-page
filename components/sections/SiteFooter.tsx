import { footerLinks, navLinks } from "@/lib/content";
import { LagosTime } from "../ui/LagosTime";
import { RollText } from "../ui/RollText";

/** The wordmark from `Logo`, one outline per letter: f, l, i, c, k, s. */
const LETTERS = [
  "M204.9 0V-1091.3Q204.9 -1263.2 308.8 -1366.6Q412.7 -1470 609.8 -1470Q671.2 -1470 731.4 -1458Q791.6 -1446 852.7 -1416.8L799.8 -1126.9Q771.7 -1143.8 745.6 -1149.3Q719.5 -1154.9 695.4 -1154.9Q645.4 -1154.9 617.9 -1133.1Q590.5 -1111.3 590.5 -1070.3V-1036H833.9V-734.4H590.5V0ZM38.1 -734.4V-1036H236.6V-734.4Z",
  "M975.2 0V-1440H1360.9V0Z",
  "M1593.2 0V-1036H1978.9V0Z",
  "M2711.3 30Q2546 30 2415.3 -41.7Q2284.5 -113.5 2208.6 -237.5Q2132.6 -361.5 2132.6 -518Q2132.6 -634.8 2177.3 -734.4Q2222 -834.1 2302.6 -908.7Q2383.1 -983.4 2490.6 -1024.7Q2598 -1066 2723.5 -1066Q2846.5 -1066 2952.7 -1031.7Q3058.9 -997.4 3142.9 -930.4L2978 -646.5Q2927.4 -693.9 2869.7 -715.7Q2812 -737.6 2749.7 -737.6Q2675.1 -737.6 2622.2 -711.9Q2569.2 -686.3 2541.1 -637.2Q2513 -588 2513 -518.1Q2513 -414.6 2576.3 -356.5Q2639.7 -298.4 2751.5 -298.4Q2820.9 -298.4 2883.7 -324.5Q2946.4 -350.6 3003.4 -403.9L3151.6 -112.7Q3062.4 -46.3 2944.7 -8.2Q2827.1 30 2711.3 30Z",
  "M3283.2 0V-1440H3668.9V-731.5L3931.9 -1036H4375.9L4014.9 -606.4L4396.6 0H3943L3735.3 -353.9L3668.9 -280V0Z",
  "M4924.7 28.1Q4772.3 28.1 4649.2 -7.4Q4526 -42.8 4433.7 -109.2L4547 -368.6Q4637.3 -316.5 4736.6 -285.5Q4836 -254.5 4921 -254.5Q4988.5 -254.5 5022.7 -269.6Q5056.9 -284.8 5056.9 -314.5Q5056.9 -340.3 5024.7 -351.2Q4992.4 -362.1 4893.8 -377.4Q4677.3 -410 4576.2 -494.8Q4475.1 -579.7 4475.1 -727.8Q4475.1 -833.4 4533.4 -911.6Q4591.6 -989.8 4694.3 -1032.9Q4797 -1076 4931.2 -1076Q5061.5 -1076 5178.8 -1041.8Q5296.2 -1007.5 5379.2 -948.6L5269.9 -689.1Q5225.5 -720.2 5170.1 -743.8Q5114.7 -767.3 5056 -780.4Q4997.4 -793.4 4944.3 -793.4Q4885.1 -793.4 4850.1 -779.3Q4815.1 -765.2 4815.1 -739.5Q4815.1 -714.6 4843.4 -702.2Q4871.8 -689.9 4972.7 -669.2Q5203.3 -623.5 5299.2 -546.6Q5395.1 -469.8 5395.1 -330.1Q5395.1 -222.2 5335.3 -141.6Q5275.6 -61 5169.9 -16.4Q5064.1 28.1 4924.7 28.1Z",
];

/** The last screen: the links, then the wordmark as wide as the page. */
export function SiteFooter() {
  return (
    <footer
      data-footer
      className="relative -mt-[clamp(32px,5vw,72px)] overflow-hidden bg-ink pt-[clamp(32px,5vw,72px)] text-bone"
    >
      <div data-footer-body className="px-[5vw] pt-[clamp(56px,7vw,104px)] pb-[clamp(24px,3vw,44px)]">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-12">
          <p className="max-w-[11em] text-balance text-[clamp(30px,3.4vw,52px)] leading-[1.02] font-[850] tracking-[-0.04em]">
            Spend crypto like naira.
          </p>
          <div className="flex gap-x-[clamp(48px,7vw,120px)]">
            <FooterNav label="On this page" links={navLinks} />
            <FooterNav label="Company" links={footerLinks} />
          </div>
        </div>

        <svg
          viewBox="0 -1950 7435 1990"
          aria-hidden="true"
          className="mt-[clamp(56px,8vw,120px)] w-full overflow-visible"
        >
          <g transform="translate(-576 -2205.2) scale(5.2)">
            <path
              data-rise-letter
              className="fill-bone"
              d="M112 424V148H312A90 90 0 0 1 222 238H208V262H290A82 82 0 0 1 208 344V424Z"
            />
            <circle data-drop-dot className="fill-pink" cx="384" cy="108" r="58" />
          </g>
          <g transform="translate(2030 0)">
            {LETTERS.map((d, i) => (
              <path key={i} data-rise-letter className="fill-bone" d={d} />
            ))}
            <circle data-drop-dot className="fill-bone" cx="1786.1" cy="-1379.5" r="223.2" />
          </g>
        </svg>

        <div className="mt-[clamp(24px,3vw,44px)] flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t-2 border-ink-line pt-6 text-base text-bone/75">
          <p>Flicksfi Lab Limited</p>
          <p>
            Lagos, Nigeria
            <LagosTime />
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterNav({
  label,
  links,
}: {
  label: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={label}>
      <p aria-hidden="true" className="mb-2 text-base text-bone/60">
        {label}
      </p>
      <ul>
        {links.map(({ label, href }) => (
          <li key={label}>
            <a
              href={href}
              className="group flex min-h-11 items-center text-[19px] leading-[1.4] font-bold"
            >
              <RollText>{label}</RollText>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
