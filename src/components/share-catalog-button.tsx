"use client";

import { catalogShareText } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

type ShareCatalogButtonProps = {
  className?: string;
  iconClassName?: string;
  label?: string;
};

export function ShareCatalogButton({
  className = "",
  iconClassName = "h-5 w-5",
  label,
}: ShareCatalogButtonProps) {
  const share = () => {
    const url = window.location.href;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(catalogShareText(url))}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <button
      type="button"
      onClick={share}
      aria-label="Compartir catálogo por WhatsApp"
      className={className}
    >
      <WhatsAppIcon className={iconClassName} />
      {label ? <span>{label}</span> : null}
    </button>
  );
}
