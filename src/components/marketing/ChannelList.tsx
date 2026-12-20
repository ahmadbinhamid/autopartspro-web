import { ChannelMark } from "@/components/marketing/ChannelMark";
import { SALES_CHANNELS } from "@/constants/channels";

/** Compact row of every place a part is for sale. */
export function ChannelList() {
  return (
    <ul className="flex items-center gap-4">
      {SALES_CHANNELS.map(({ key, label }) => (
        <li key={key} title={label}>
          <ChannelMark channel={key} className={key === "ebay" ? "h-6 w-9" : undefined} />
          <span className="sr-only">{label}</span>
        </li>
      ))}
    </ul>
  );
}
