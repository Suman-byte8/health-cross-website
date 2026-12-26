import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HeartPulse,
  MapPin,
  Search,
  X,
} from "lucide-react";
import { managementTeam, doctors, specialties } from "../../data/doctors";

// Contact details already used across the site (HomeCtaSection,
// ContactSection). The directory only links into these existing channels;
// it does not book anything itself.
const WHATSAPP_NUMBER = "919732443744";
const PHONE_HREF = "tel:+917439036203";
const PHONE_DISPLAY = "74390 36203";
const whatsappHref = (message) =>
  "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);

const ALL = "all";
const specialtyById = Object.fromEntries(specialties.map((s) => [s.id, s]));

// Chips are built from the data: "All" plus every specialty that has at
// least one listed doctor, in the order defined in doctors.jsx.
const filters = [
  { id: ALL, label: "All Specialists" },
  ...specialties.filter((s) => doctors.some((d) => d.specialty === s.id)),
];

// One flat list, ordered like the chips (specialty order, then data order),
// so the first rows mirror the first chips. Doctors without a confirmed
// specialty go last.
const specialtyRank = new Map(specialties.map((s, i) => [s.id, i]));
const rank = (d) => specialtyRank.get(d.specialty) ?? specialties.length;
const orderedDoctors = doctors
  .map((doctor, index) => ({ doctor, index }))
  .sort((a, b) => rank(a.doctor) - rank(b.doctor) || a.index - b.index)
  .map(({ doctor }) => doctor);

const normalize = (value) =>
  value.toLowerCase().replace(/\./g, "").replace(/\s+/g, " ").trim();

// One lowercase haystack per doctor: name, title and specialty (plus
// search-only aliases such as "paediatrics").
const searchText = new Map(
  doctors.map((d) => {
    const s = specialtyById[d.specialty];
    const parts = [
      d.name,
      d.designation,
      d.experience,
      d.interest,
      d.hospital,
      d.serviceArea,
      d.specialtyLabel,
      s?.label,
      ...(d.qualifications ?? []),
      ...(s?.aliases ?? []),
    ];
    return [d.name, normalize(parts.filter(Boolean).join(" "))];
  })
);

const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B8F82] focus-visible:ring-offset-2 focus-visible:ring-offset-white";

// Desktop: 4 columns, 8 cards before "View all". Tablet: 2 columns, 6 cards.
// Mobile (<640px) is a swipe carousel instead, so it never collapses.
const GRID = "grid grid-cols-2 gap-5 lg:grid-cols-4";
const CAROUSEL_GAP = 16;

const plural = (n) => (n === 1 ? "specialist" : "specialists");

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Live `min-width` media query, without a resize listener per component.
function useMinWidth(px) {
  const query = `(min-width: ${px}px)`;
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true
  );
}

// Reveals content once it scrolls into view. Falls back to "visible" where
// IntersectionObserver isn't available so nothing stays hidden. Starts
// hidden on the server and in the browser alike, so the pre-rendered HTML
// hydrates cleanly; visitors without JavaScript get the content through the
// <noscript> style in index.html.
function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      const timer = setTimeout(() => setInView(true));
      return () => clearTimeout(timer);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  return [ref, inView];
}

// Compact, typography-only card (client rule: no photos, initials or
// avatars). Every card fills its grid cell, and the enquiry link is pinned to
// the bottom, so cards in a row share one height with no empty gaps.
const DoctorCard = ({ doctor }) => {
  const label =
    doctor.specialtyLabel ?? specialtyById[doctor.specialty]?.label ?? "Clinical Team";
  const enquiry = whatsappHref(
    `Hello Health Cross, I would like to enquire about a consultation with ${doctor.name}` +
      (doctor.designation ? ` (${doctor.designation}).` : ".")
  );

  const details = [
    doctor.qualifications?.length > 0 && {
      key: "qualifications",
      Icon: GraduationCap,
      srLabel: "Qualifications: ",
      text: doctor.qualifications.join(", "),
    },
    doctor.interest && { key: "interest", Icon: HeartPulse, text: doctor.interest },
    doctor.experience && {
      key: "experience",
      Icon: Award,
      srLabel: "Experience: ",
      text: doctor.experience,
    },
    doctor.hospital && {
      key: "hospital",
      Icon: Building2,
      srLabel: "Hospital: ",
      text: doctor.hospital,
    },
    doctor.serviceArea && { key: "service", Icon: MapPin, text: doctor.serviceArea },
  ].filter(Boolean);

  return (
    <article className="group flex h-full flex-col rounded-[18px] border border-[#DFEAE6] bg-white p-5 shadow-[0_6px_24px_rgba(0,60,45,0.035)] transition-[transform,box-shadow,border-color] duration-200 ease-out hover:border-[#006B57]/40 hover:shadow-[0_14px_36px_rgba(0,60,45,0.09)] focus-within:border-[#006B57]/40 motion-safe:hover:-translate-y-[3px]">
      <p className="self-start rounded-md bg-[#E8F5F0] px-2.5 py-1 text-[10.5px] font-semibold uppercase leading-[1.35] tracking-[0.1em] text-[#006B57]">
        {label}
      </p>

      <h3 className="ct-display mt-3.5 text-[18px] font-semibold leading-snug tracking-[-0.01em] text-balance text-[#152B28]">
        {doctor.name}
      </h3>

      {doctor.designation && (
        <p className="mt-1 text-[14px] leading-5 text-[#5F726D]">{doctor.designation}</p>
      )}

      {/* All detail lines share one 2-line clamp; the full text stays
          available to screen readers and in the hover tooltip. */}
      {details.length > 0 && (
        <p
          className="mt-3 line-clamp-2 text-[13px] leading-5 text-[#3E524D]"
          title={details.map((d) => d.text).join(" · ")}
        >
          {details.map(({ key, Icon, srLabel, text }) => (
            <span key={key} className="mr-3 last:mr-0">
              <Icon
                aria-hidden="true"
                className="mr-1 inline-block h-3.5 w-3.5 -translate-y-px align-middle text-[#006B57]/70"
              />
              {srLabel && <span className="sr-only">{srLabel}</span>}
              {text}
            </span>
          ))}
        </p>
      )}

      <div className="mt-auto pt-4">
        <div className="border-t border-[#DFEAE6] pt-2">
          <a
            href={enquiry}
            target="_blank"
            rel="noreferrer"
            className={`group/link -ml-1 inline-block rounded-md px-1 py-3 text-[13px] font-semibold leading-5 text-[#006B57] transition-colors duration-200 hover:text-[#064D43] ${FOCUS}`}
          >
            {/* Inline arrow, kept with its last word, so narrow cards wrap
                cleanly instead of stranding the icon. */}
            Enquire about a{" "}
            <span className="whitespace-nowrap">
              consultation
              <ArrowUpRight
                aria-hidden="true"
                className="ml-1 inline-block h-3.5 w-3.5 -translate-y-px align-middle transition-transform duration-200 motion-safe:group-hover/link:-translate-y-0.5 motion-safe:group-hover/link:translate-x-0.5"
              />
            </span>
            <span className="sr-only">
              {" "}with {doctor.name} on WhatsApp (opens in a new tab)
            </span>
          </a>
        </div>
      </div>
    </article>
  );
};

const ClinicalTeamSection = () => {
  const [activeId, setActiveId] = useState(ALL);
  const [query, setQuery] = useState("");
  const [hasFiltered, setHasFiltered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  // True once the expand transition has finished; until then the extra rows
  // clip their overflow so cards don't spill over the button mid-animation.
  const [settled, setSettled] = useState(true);
  const [chipEdges, setChipEdges] = useState({ left: false, right: false });
  const [slide, setSlide] = useState(0);
  const [headerRef, headerIn] = useInView();
  const [gridRef, gridIn] = useInView();
  const chipsRef = useRef(null);
  const carouselRef = useRef(null);
  const searchId = useId();
  const extraId = useId();

  const isTablet = useMinWidth(640);
  const isDesktop = useMinWidth(1024);
  const isMobile = !isTablet;

  const activeFilter = filters.find((f) => f.id === activeId) ?? filters[0];
  const tokens = normalize(query).split(" ").filter(Boolean);
  const visible = orderedDoctors.filter(
    (d) =>
      (activeId === ALL || d.specialty === activeId) &&
      tokens.every((t) => searchText.get(d.name).includes(t))
  );

  // Only the unfiltered list collapses; any filter or search shows every match.
  const limit = isDesktop ? 8 : 6;
  const collapsible =
    !isMobile && activeId === ALL && tokens.length === 0 && visible.length > limit;
  const firstRows = collapsible ? visible.slice(0, limit) : visible;
  const extraRows = collapsible ? visible.slice(limit) : [];

  const trimmedQuery = query.trim();
  const countText =
    `Showing ${visible.length} ${plural(visible.length)}` +
    (activeId !== ALL ? ` in ${activeFilter.label}` : "") +
    (trimmedQuery ? ` matching “${trimmedQuery}”` : "");

  // ── Chip row: fade + arrow on whichever edge has more chips ──
  const updateChipEdges = useCallback(() => {
    const el = chipsRef.current;
    if (!el) return;
    const left = el.scrollLeft > 2;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
    setChipEdges((prev) =>
      prev.left === left && prev.right === right ? prev : { left, right }
    );
  }, []);

  useEffect(() => {
    const el = chipsRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    // Fires once on observe, so the initial edge state is set here too.
    const observer = new ResizeObserver(updateChipEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateChipEdges]);

  const scrollChips = (direction) => {
    const el = chipsRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * el.clientWidth * 0.6,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const chipMask = `linear-gradient(to right, ${
    chipEdges.left ? "transparent 0, #000 40px" : "#000 0"
  }, ${chipEdges.right ? "#000 calc(100% - 56px), transparent 100%" : "#000 100%"})`;

  // ── Mobile carousel ──
  const resetCarousel = () => {
    carouselRef.current?.scrollTo({ left: 0 });
    setSlide(0);
  };

  const onCarouselScroll = (event) => {
    const el = event.currentTarget;
    const first = el.firstElementChild;
    if (!first) return;
    const step = first.getBoundingClientRect().width + CAROUSEL_GAP;
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
    setSlide(atEnd ? el.children.length - 1 : Math.round(el.scrollLeft / step));
  };

  const selectFilter = (id, event) => {
    setActiveId(id);
    setHasFiltered(true);
    resetCarousel();
    // Centre the chosen chip in its row (clamped at either end), so it is
    // never left under the edge fade or the arrow button.
    const chip = event.currentTarget;
    const row = chipsRef.current;
    row?.scrollTo({
      left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const updateQuery = (value) => {
    setQuery(value);
    resetCarousel();
  };

  const toggleExpanded = () => {
    setExpanded((open) => !open);
    setSettled(prefersReducedMotion());
  };

  // Slower, wider stagger for the first scroll-in; snappier on filter change.
  const step = hasFiltered ? 30 : 60;
  const duration = hasFiltered ? "220ms" : "420ms";

  const renderItem = (doctor, index, className = "") => (
    <li
      key={doctor.name}
      className={`${className} ${gridIn ? "ct-card-in" : "ct-card-wait"}`}
      style={{
        "--ct-delay": `${Math.min(index, 8) * step}ms`,
        "--ct-dur": duration,
      }}
    >
      <DoctorCard doctor={doctor} />
    </li>
  );

  const currentSlide = Math.min(slide, Math.max(visible.length - 1, 0));

  return (
    <section
      id="wellness"
      aria-labelledby="clinical-team-heading"
      className="relative overflow-hidden bg-[#F8FAF9] py-[56px] md:py-[84px] lg:py-[104px]"
    >
      {/* Layered background: white header band + soft mint glow. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-gradient-to-b from-white via-white/90 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-120px] h-[520px] w-[min(980px,140vw)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(232,245,240,0.95),rgba(232,245,240,0))]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 md:px-10 lg:px-16">
        {/* ── Editorial header ─────────────────────────────── */}
        <header
          ref={headerRef}
          className={`ct-reveal mx-auto max-w-[750px] text-center ${headerIn ? "is-in" : ""}`}
        >
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#006B57]">
            Our Medical Specialists
          </p>
          <h2
            id="clinical-team-heading"
            className="ct-display mt-4 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-balance text-[#152B28] sm:text-[40px] lg:text-[48px]"
          >
            The Right Expertise. The <span className="text-[#006B57]">Right Care</span>.
          </h2>
          <p className="mx-auto mt-5 max-w-[620px] text-[15px] leading-7 text-[#5F726D] md:text-[16px]">
            Meet the medical professionals supporting Health Cross&rsquo;s commitment to
            accessible, personalized healthcare and specialist consultations.
          </p>
          <div aria-hidden="true" className="mt-8 flex items-center justify-center gap-1.5">
            <span className="h-[2px] w-10 rounded-full bg-[#006B57]" />
            <span className="h-[2px] w-2 rounded-full bg-[#0B8F82]/50" />
          </div>
        </header>

        {/* ── Specialty filters: one scrolling row at every width ── */}
        <div className="relative -mx-5 mt-8 md:mx-0 md:mt-10">
          <div
            ref={chipsRef}
            role="group"
            aria-label="Filter specialists by specialty"
            onScroll={updateChipEdges}
            style={{ maskImage: chipMask, WebkitMaskImage: chipMask }}
            className="hide-scrollbar relative flex gap-2 overflow-x-auto scroll-px-5 px-5 py-1.5 md:scroll-px-14 md:px-1"
          >
            {filters.map((filter) => {
              const active = filter.id === activeId;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={(event) => selectFilter(filter.id, event)}
                  className={`group/chip inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[13.5px] font-medium transition-[background-color,border-color,color,box-shadow] duration-200 ease-out ${FOCUS} ${
                    active
                      ? "border-[#006B57] bg-[#006B57] text-white shadow-[0_6px_18px_rgba(0,107,87,0.18)]"
                      : "border-[#DFEAE6] bg-[#F8FAF9] text-[#152B28] hover:border-[#0B8F82]/45 hover:bg-[#E8F5F0]"
                  }`}
                >
                  {/* Fixed-size marker: a check when active, a dot otherwise,
                      so state isn't conveyed by colour alone and chip widths
                      never change on selection. */}
                  <span aria-hidden="true" className="flex h-3.5 w-3.5 items-center justify-center">
                    {active ? (
                      <Check className="h-3.5 w-3.5" strokeWidth={2.75} />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#A7BCB5] transition-colors duration-200 group-hover/chip:bg-[#0B8F82]" />
                    )}
                  </span>
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Mouse helpers for the chip row (keyboard users tab through the
              chips, which scroll themselves into view). */}
          {[
            { side: "left", show: chipEdges.left, dir: -1, Icon: ChevronLeft },
            { side: "right", show: chipEdges.right, dir: 1, Icon: ChevronRight },
          ].map(({ side, show, dir, Icon }) => (
            <button
              key={side}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => scrollChips(dir)}
              className={`absolute top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#DFEAE6] bg-white text-[#006B57] shadow-[0_4px_14px_rgba(0,60,45,0.10)] transition-opacity duration-200 hover:border-[#0B8F82]/45 hover:bg-[#E8F5F0] md:flex ${
                side === "left" ? "-left-1" : "-right-1"
              } ${show ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>

        {/* ── Directory toolbar ────────────────────────────── */}
        <div className="mt-6 flex flex-col gap-3 border-b border-[#DFEAE6] pb-4 sm:flex-row sm:items-end sm:justify-between md:mt-8">
          <div>
            <p className="ct-display text-[18px] font-semibold text-[#152B28]">Our Specialists</p>
            <p className="mt-0.5 text-[13.5px] text-[#5F726D]" aria-live="polite">
              {countText}
            </p>
          </div>

          <div className="relative w-full sm:w-[240px]">
            <label htmlFor={searchId} className="sr-only">
              Search specialists by name or specialty
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5F726D]"
            />
            <input
              id={searchId}
              type="search"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Search name or specialty"
              autoComplete="off"
              spellCheck="false"
              className="h-11 w-full rounded-full border border-[#DFEAE6] bg-white pl-10 pr-10 text-[13.5px] text-[#152B28] transition-[border-color,box-shadow] duration-200 placeholder:text-[#7A8C87] hover:border-[#0B8F82]/35 focus:border-[#0B8F82] focus:outline-none focus:ring-2 focus:ring-[#0B8F82]/20 sm:h-10 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => updateQuery("")}
                aria-label="Clear search"
                className={`absolute right-1.5 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#5F726D] transition-colors hover:bg-[#E8F5F0] hover:text-[#152B28] ${FOCUS}`}
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* ── Doctor cards ─────────────────────────────────── */}
        <div ref={gridRef} className="mt-6 min-h-[220px]">
          {visible.length === 0 ? (
            <div className="ct-fade rounded-[18px] border border-dashed border-[#CFDFDA] bg-white px-6 py-12 text-center">
              <p className="ct-display text-[18px] font-semibold text-[#152B28]">
                {trimmedQuery
                  ? `No specialists match “${trimmedQuery}”`
                  : "No specialists match your search"}
              </p>
              <p className="mx-auto mt-2 max-w-[420px] text-[14px] leading-6 text-[#5F726D]">
                Try a different name or specialty
                {activeId !== ALL ? ", or search across all specialists" : ""}.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                <button
                  type="button"
                  onClick={() => updateQuery("")}
                  className={`min-h-11 rounded-md px-1 text-[14px] font-semibold text-[#006B57] underline decoration-[#006B57]/30 underline-offset-4 transition-colors hover:decoration-[#006B57] ${FOCUS}`}
                >
                  Clear search
                </button>
                {activeId !== ALL && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(ALL);
                      resetCarousel();
                    }}
                    className={`min-h-11 rounded-md px-1 text-[14px] font-semibold text-[#006B57] underline decoration-[#006B57]/30 underline-offset-4 transition-colors hover:decoration-[#006B57] ${FOCUS}`}
                  >
                    Search all specialists
                  </button>
                )}
              </div>
            </div>
          ) : isMobile ? (
            /* Mobile: swipe carousel, ~80% wide cards so the next one peeks. */
            <div>
              <ul
                key={activeId}
                ref={carouselRef}
                onScroll={onCarouselScroll}
                aria-label="Specialists"
                className="hide-scrollbar -mx-5 flex snap-x snap-mandatory overflow-x-auto scroll-px-5 px-5 pb-4 pt-1"
                style={{ gap: CAROUSEL_GAP }}
              >
                {visible.map((doctor, index) =>
                  renderItem(doctor, index, "w-[80%] shrink-0 snap-start")
                )}
              </ul>
              {visible.length > 1 && (
                <div aria-hidden="true" className="mt-1 flex items-center justify-center gap-3">
                  <span className="h-[3px] w-24 overflow-hidden rounded-full bg-[#DFEAE6]">
                    <span
                      className="block h-full rounded-full bg-[#006B57] transition-[width] duration-200"
                      style={{ width: `${((currentSlide + 1) / visible.length) * 100}%` }}
                    />
                  </span>
                  <span className="text-[13px] font-medium tabular-nums text-[#5F726D]">
                    {currentSlide + 1} / {visible.length}
                  </span>
                </div>
              )}
            </div>
          ) : (
            /* Tablet/desktop: one flat grid; rows beyond the first few sit in
               a collapsible region that animates its height (0fr → 1fr). */
            <>
              <ul key={activeId} className={GRID}>
                {firstRows.map((doctor, index) => renderItem(doctor, index))}
              </ul>

              {collapsible && (
                <>
                  <div
                    id={extraId}
                    inert={!expanded}
                    onTransitionEnd={(event) => {
                      if (event.target === event.currentTarget && expanded) setSettled(true);
                    }}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,.61,.36,1)] motion-reduce:transition-none ${
                      expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className={`min-h-0 ${expanded && settled ? "" : "overflow-hidden"}`}>
                      <ul key={expanded ? "open" : "closed"} className={`${GRID} pt-5`}>
                        {extraRows.map((doctor, index) => renderItem(doctor, index))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex justify-center">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={extraId}
                      onClick={toggleExpanded}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-[#006B57]/35 bg-white px-6 text-[14px] font-semibold text-[#006B57] transition-colors duration-200 hover:border-[#006B57] hover:bg-[#E8F5F0] ${FOCUS}`}
                    >
                      {expanded ? "Show fewer" : `View all ${visible.length} specialists`}
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>

        {/* ── Management (not a specialty filter) ── */}
        {managementTeam.length > 0 && (
          <div className="relative mt-12 overflow-hidden rounded-[18px] border border-[#006B57]/10 bg-[#E8F5F0] px-6 py-6 before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-[#006B57] md:mt-14 md:flex md:items-center md:gap-10 md:px-9 md:py-7">
            <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#006B57] md:w-[200px] md:shrink-0">
              Management
            </h3>
            <span aria-hidden="true" className="hidden h-11 w-px shrink-0 bg-[#006B57]/20 md:block" />
            <ul className="mt-3 flex flex-wrap gap-x-12 gap-y-4 md:mt-0">
              {managementTeam.map((person) => (
                <li key={person.name}>
                  <h4 className="ct-display text-[19px] font-semibold leading-tight text-[#152B28]">
                    {person.name}
                  </h4>
                  <p className="mt-1 text-[14px] text-[#3E524D]">{person.role}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ── Consultation CTA ─────────────────────────────── */}
        <div className="relative mt-6 overflow-hidden rounded-[24px] bg-[#064D43] px-6 py-10 sm:px-10 md:mt-8 md:px-12 md:py-12 lg:px-14 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(110%_90%_at_100%_0%,rgba(11,143,130,0.42),rgba(11,143,130,0)_58%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -right-24 h-[380px] w-[380px] rounded-full border border-white/[0.07]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-8 h-[240px] w-[240px] rounded-full border border-white/[0.06]"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-14">
            <div className="max-w-[580px]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#9FD8C6]">
                Here to Help
              </p>
              <h3 className="ct-display mt-3 text-[27px] font-bold leading-[1.15] tracking-[-0.02em] text-balance text-white sm:text-[32px] lg:text-[36px]">
                Expert Medical Guidance, Closer to Home.
              </h3>
              <p className="mt-4 text-[15px] leading-7 text-[#CFE9E0]">
                Looking for specialist advice or healthcare support? Connect with the Health
                Cross team to enquire about available consultation options.
              </p>
            </div>

            <div className="lg:shrink-0">
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappHref(
                    "Hello Health Cross, I would like to request a specialist consultation."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="group/cta inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[14.5px] font-semibold text-[#064D43] transition-colors duration-200 hover:bg-[#E8F5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#064D43]"
                >
                  Request a Consultation
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover/cta:translate-x-0.5"
                  />
                  <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 text-[14.5px] font-semibold text-white transition-colors duration-200 hover:border-white/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#064D43]"
                >
                  Contact Health Cross
                </Link>
              </div>
              <p className="mt-4 text-[13px] text-[#A9D3C6]">
                Requests open in WhatsApp. Prefer to talk? Call{" "}
                <a
                  href={PHONE_HREF}
                  className="font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#064D43]"
                >
                  {PHONE_DISPLAY}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClinicalTeamSection;
