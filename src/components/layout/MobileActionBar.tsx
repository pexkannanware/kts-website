import Link from "next/link";
import { contact } from "@/config/site";
import Icon from "@/components/ui/Icon";

/** Always-visible "Enquire" (and "Call", when a number is configured) bar on phones. */
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 p-3 backdrop-blur md:hidden">
      <div className="flex gap-3">
        {contact.phone ? (
          <a
            href={`tel:${contact.phone.replace(/\s/g, "")}`}
            className="flex min-h-[3.25rem] flex-1 items-center justify-center gap-2 rounded-full border-2 border-indigo/20 font-semibold text-indigo"
          >
            <Icon name="phone" size={20} /> Call us
          </a>
        ) : null}
        <Link href="/contact" className="btn btn-indigo flex min-h-[3.25rem] flex-[2] items-center justify-center rounded-full font-semibold">
          Enquire now
        </Link>
      </div>
    </div>
  );
}
