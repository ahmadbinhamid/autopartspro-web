import { Headlight } from "@/components/journey/Headlight";
import { ChannelMark } from "@/components/marketing/ChannelMark";
import { SALES_CHANNELS } from "@/constants/channels";

const ONLINE = SALES_CHANNELS.filter(({ key }) => key !== "counter");
const ROW_CENTRES = [30, 90, 150, 210];

export function ListScene() {
  return (
    <div className="mx-auto grid w-full max-w-xl grid-cols-[1fr_0.5fr_1.6fr] items-center">
      <div className="rounded-xl bg-bg p-3 shadow-card">
        <Headlight />
        <p className="mt-2 text-sm leading-tight font-bold text-fg">Headlight, right</p>
        <p className="font-display text-lg font-bold text-fg">$260</p>
      </div>
      <svg viewBox="0 0 80 240" preserveAspectRatio="none" className="h-72 w-full" aria-hidden="true">
        {ROW_CENTRES.map((y) => (
          <path key={y} d={`M0 120 C40 120 40 ${y} 80 ${y}`} className="flow-line fill-none stroke-ink" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <ul className="grid h-72 grid-rows-4 gap-3">
        {ONLINE.map(({ key, label }) => (
          <li key={key} className="flex items-center gap-3 rounded-xl bg-bg px-3 shadow-card sm:px-4">
            <ChannelMark channel={key} className="h-6 w-9" />
            <span className="text-sm font-semibold text-fg sm:text-base">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
