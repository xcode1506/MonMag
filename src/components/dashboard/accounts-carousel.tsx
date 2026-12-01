"use client";

import { useRouter } from "next/navigation";
import { Landmark, PiggyBank, Wallet, CreditCard } from "lucide-react";
import { MinimalCarousel, type CarouselCard } from "@/components/ui/minimal-carousel";

type AccountItem = {
  id: string;
  name: string;
  type: string;
  value: string;
  subtitle?: string;
};

const PALETTE = [
  "bg-[#1746D1]",
  "bg-[#102B70]",
  "bg-[#1F6F78]",
  "bg-[#334155]",
  "bg-[#475569]",
  "bg-[#0F766E]",
];

function iconForType(type: string) {
  const t = type.toLowerCase();
  if (t.includes("sav")) return PiggyBank;
  if (t.includes("credit") || t.includes("card")) return CreditCard;
  if (t.includes("bank") || t.includes("check")) return Landmark;
  return Wallet;
}

export function AccountsCarousel({
  accounts,
  editLabel,
}: {
  accounts: AccountItem[];
  editLabel: string;
}) {
  const router = useRouter();
  const cards: CarouselCard[] = accounts.map((a, i) => ({
    id: a.id,
    title: a.name,
    value: a.value,
    subtitle: a.subtitle,
    color: PALETTE[i % PALETTE.length],
    icon: iconForType(a.type),
    href: "/accounts",
  }));

  return (
    <MinimalCarousel
      cards={cards}
      onCardClick={() => router.push("/accounts")}
      onCustomizeClick={() => router.push("/accounts")}
      editLabel={editLabel}
    />
  );
}
