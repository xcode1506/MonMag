"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MoreHorizontal, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/* --- Types --- */
export interface CarouselCard {
  id: string;
  title: string;
  value: string;
  subtitle?: string;
  color: string;
  icon: React.ElementType;
  href?: string;
}

interface MinimalCarouselProps {
  cards: CarouselCard[];
  onCopyClick?: (card: CarouselCard) => void;
  onCustomizeClick?: (card: CarouselCard) => void;
  onCardClick?: (card: CarouselCard) => void;
  copyLabel?: string;
  editLabel?: string;
}

export const MinimalCarousel: React.FC<MinimalCarouselProps> = ({
  cards,
  onCopyClick,
  onCustomizeClick,
  onCardClick,
  copyLabel = "Copy",
  editLabel = "Open",
}) => {
  const [activeId, setActiveId] = useState<string | null>(null);

  const activeCard = cards.find((c) => c.id === activeId);
  const secondaryCards = cards.filter((c) => c.id !== activeId);

  const handleBackgroundClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) setActiveId(null);
  };

  return (
    <div className="min-h-full w-full flex items-center justify-center bg-transparent">
      <div
        className="w-full flex flex-col items-center justify-center px-1 sm:px-2 select-none"
        onClick={handleBackgroundClick}
      >
        <div className="w-full max-w-[28rem]">
          <motion.div layout className="flex flex-col gap-3">
            <AnimatePresence mode="popLayout">
              {activeCard && (
                <motion.div
                  key={activeCard.id}
                  layoutId={activeCard.id}
                  className={cn(
                    "relative flex w-full flex-col justify-between rounded-[28px] sm:rounded-[32px] p-4 sm:p-5 text-white shadow-2xl min-h-[10.625rem] sm:h-48",
                    activeCard.color,
                  )}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full shrink-0 bg-white/10">
                      <activeCard.icon size={24} aria-hidden="true" />
                    </div>

                    {onCopyClick ? (
                      <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCopyClick(activeCard);
                        }}
                        className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 sm:px-4 sm:py-2 font-bold backdrop-blur-md text-xs sm:text-sm whitespace-nowrap hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                      >
                        {copyLabel} <Copy size={16} aria-hidden="true" />
                      </motion.button>
                    ) : null}
                  </div>

                  <div className="flex items-end justify-between mt-4 gap-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onCardClick?.(activeCard);
                      }}
                      className="overflow-hidden mr-2 text-left min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-md"
                    >
                      <h3 className="text-xl sm:text-2xl font-semibold opacity-95 leading-tight truncate">
                        {activeCard.title}
                      </h3>
                      <p className="text-lg sm:text-xl font-semibold tracking-tight opacity-75 truncate numeric">
                        {activeCard.value}
                      </p>
                      {activeCard.subtitle ? (
                        <p className="text-xs sm:text-sm font-medium text-white/65 truncate mt-0.5">
                          {activeCard.subtitle}
                        </p>
                      ) : null}
                    </button>

                    {onCustomizeClick ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCustomizeClick(activeCard);
                        }}
                        className="rounded-full bg-white/20 px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-bold backdrop-blur-md hover:bg-white/30 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                      >
                        {editLabel}
                      </button>
                    ) : null}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              layout
              className={cn(
                "grid gap-2 sm:gap-3 transition-all duration-500",
                activeId ? "grid-cols-3" : "grid-cols-2",
              )}
            >
              {(activeId ? secondaryCards : cards).map((card) => (
                <motion.div
                  key={card.id}
                  layoutId={card.id}
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveId(card.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(card.id);
                    }
                  }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  className={cn(
                    "relative flex flex-col justify-between cursor-pointer rounded-[22px] sm:rounded-[28px] p-3 sm:p-4 text-white shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    card.color,
                    activeId ? "h-24 sm:h-28" : "h-28 sm:h-32",
                  )}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 shrink-0">
                      <card.icon size={activeId ? 16 : 20} aria-hidden="true" />
                    </div>
                    <div className="rounded-full bg-white/10 p-1 sm:p-1.5 transition-colors">
                      <MoreHorizontal size={16} aria-hidden="true" />
                    </div>
                  </div>

                  <div className="mt-1 overflow-hidden text-left">
                    <h4
                      className={cn(
                        "font-medium opacity-95 truncate leading-tight",
                        activeId ? "text-[11px] sm:text-xs" : "text-sm sm:text-base",
                      )}
                    >
                      {card.title}
                    </h4>
                    <p
                      className={cn(
                        "font-semibold text-white/70 truncate numeric",
                        activeId ? "text-[11px] sm:text-xs" : "text-sm sm:text-base",
                      )}
                    >
                      {card.value}
                    </p>
                    {card.subtitle ? (
                      <p
                        className={cn(
                          "text-white/60 truncate",
                          activeId ? "text-[10px] sm:text-[11px]" : "text-xs sm:text-sm",
                        )}
                      >
                        {card.subtitle}
                      </p>
                    ) : null}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
