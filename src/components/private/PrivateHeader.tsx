"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, Menu, Phone, Search, X } from "lucide-react";
import {
  PRIVATE_ABOUT_SUBBAR_LINKS,
  PRIVATE_FEEDBACK_SUBBAR_LINKS,
  PRIVATE_HOME_SUBBAR_LINKS,
  PRIVATE_MEGAMENUS,
  PRIVATE_PATIENT_INFO_SUBBAR_LINKS,
  PRIVATE_POLICY_SUBBAR_ROW_1,
  PRIVATE_POLICY_SUBBAR_ROW_2,
  PRIVATE_SEARCHABLE_PAGES,
  PRIVATE_SERVICES_SUBBAR_LINKS,
  type PrivateMegaMenuGroup,
} from "@/data/private-navigation";
import { RefinedSubBar } from "@/components/redesign/header/RefinedSubBar";

export type PrivateSubBarVariant =
  | "home"
  | "services"
  | "patient-info"
  | "about-us"
  | "feedback"
  | "policies"
  | "none";

interface PrivateHeaderProps {
  activeTab?: "Home" | "Patient Info" | "About us" | "Feedback" | "None";
  showSubBar?: boolean;
  subBarVariant?: PrivateSubBarVariant;
  subBarLinkOverrides?: Readonly<Record<string, string>>;
  linkOverrides?: Readonly<Record<string, string>>;
  /** "refined" uses the redesigned sub-bar buttons (preview pages only). */
  subBarStyle?: "classic" | "refined";
}

export function PrivateHeader({
  activeTab = "None",
  showSubBar = true,
  subBarVariant = "home",
  subBarLinkOverrides,
  linkOverrides,
  subBarStyle = "classic",
}: PrivateHeaderProps) {
  const [hoveredMenuId, setHoveredMenuId] = useState<
    PrivateMegaMenuGroup["id"] | null
  >(null);
  const [pinnedMenuId, setPinnedMenuId] = useState<
    PrivateMegaMenuGroup["id"] | null
  >(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const openMenuId = pinnedMenuId ?? hoveredMenuId;
  const activeMegaMenu =
    PRIVATE_MEGAMENUS.find((m) => m.id === openMenuId) ?? null;

  // The redesigned (-new) pages open the top menus on click only, and keep
  // them open until clicked again, clicked outside or Escape.
  const clickOnlyMenus = subBarStyle === "refined";
  const hoverMenu = (id: typeof hoveredMenuId) => {
    if (!clickOnlyMenus) setHoveredMenuId(id);
  };

  const closeAllMenus = () => {
    setHoveredMenuId(null);
    setPinnedMenuId(null);
  };

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setHoveredMenuId(null);
        setPinnedMenuId(null);
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    }
    function handleClickOutside(e: MouseEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setHoveredMenuId(null);
        setPinnedMenuId(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const filteredPages = searchQuery.trim()
    ? PRIVATE_SEARCHABLE_PAGES.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : [];

  const subBarLinks =
    subBarVariant === "services"
      ? PRIVATE_SERVICES_SUBBAR_LINKS
      : subBarVariant === "patient-info"
        ? PRIVATE_PATIENT_INFO_SUBBAR_LINKS
        : subBarVariant === "about-us"
          ? PRIVATE_ABOUT_SUBBAR_LINKS
          : subBarVariant === "feedback"
            ? PRIVATE_FEEDBACK_SUBBAR_LINKS
            : PRIVATE_HOME_SUBBAR_LINKS;

  return (
    <header ref={headerRef} className="w-full relative z-40">
      {/* Top Utility Strip (41px, #771D39) */}
      <div className="w-full h-[41px] bg-[#771D39] flex items-center justify-center px-4">
        <p className="text-[14px] font-semibold text-white leading-[1.5] text-center">
          NHS patients, please{" "}
          <Link
            href={linkOverrides?.["/"] ?? "/"}
            aria-label="Go to NHS patient section"
            className="underline text-white hover:opacity-90 transition-opacity"
          >
            click here.
          </Link>
        </p>
      </div>

      {/* Main Nav Bar (#771D39) */}
      <div className="w-full bg-[#771D39] text-white relative">
        <div className="w-[95%] max-w-[1600px] mx-auto flex items-center justify-between h-[96px] lg:h-[108px]">
          {/* Site Logo */}
          <Link
            href={linkOverrides?.["/private/"] ?? "/private/"}
            className="shrink-0 flex items-center py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            aria-label="Interface Specialist Care Private Home"
          >
            <img
              src="/images/header-logo.png"
              alt="Interface Specialist Care"
              width={164}
              height={82}
              className="w-[142px] sm:w-[152px] lg:w-[164px] h-auto object-contain"
            />
          </Link>

          {/* Desktop Search + Nav */}
          <div
            className="hidden lg:flex items-end h-full"
            onMouseLeave={() => hoverMenu(null)}
          >
            <button
              type="button"
              onClick={() => {
                closeAllMenus();
                setSearchOpen(true);
              }}
              aria-label="Search website"
              className="mb-[22px] mr-6 p-1 text-white hover:opacity-80 transition-opacity cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded"
            >
              <Search className="w-[26px] h-[26px]" strokeWidth={1.75} />
            </button>

            <nav
              aria-label="Main Private Navigation"
              className="flex items-end h-full"
            >
              <ul className="flex items-end h-full gap-1">
                <li>
                  <Link
                    href={linkOverrides?.["/private/"] ?? "/private/"}
                    onClick={closeAllMenus}
                    onMouseEnter={() => hoverMenu(null)}
                    className={`h-[74px] px-[18px] flex items-center text-[18px] font-medium text-white rounded-t-[10px] transition-colors ${
                      activeTab === "Home" && openMenuId === null
                        ? "bg-[#550921]"
                        : "hover:bg-[#550921]"
                    }`}
                  >
                    Home
                  </Link>
                </li>

                {PRIVATE_MEGAMENUS.map((group) => {
                  const isOpen = openMenuId === group.id;
                  const isPinned = pinnedMenuId === group.id;
                  const isActive =
                    activeTab === group.label && openMenuId === null;
                  return (
                    <li
                      key={group.id}
                      onMouseEnter={() => {
                        if (clickOnlyMenus) return;
                        setHoveredMenuId(group.id);
                        if (pinnedMenuId && pinnedMenuId !== group.id) {
                          setPinnedMenuId(null);
                        }
                      }}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => {
                          if (isPinned) {
                            closeAllMenus();
                          } else {
                            setPinnedMenuId(group.id);
                            setHoveredMenuId(group.id);
                          }
                        }}
                        className={`h-[74px] px-[18px] flex items-center gap-1.5 text-[18px] font-medium text-white rounded-t-[10px] cursor-pointer transition-colors ${
                          isOpen || isActive
                            ? "bg-[#550921]"
                            : "hover:bg-[#550921]"
                        }`}
                      >
                        <span>{group.label}</span>
                        {clickOnlyMenus && (
                          <ChevronDown
                            aria-hidden="true"
                            className={`size-[18px] shrink-0 opacity-80 transition-transform duration-200 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                            strokeWidth={2.25}
                          />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Mobile Search + Hamburger */}
          <div className="flex lg:hidden items-center gap-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search website"
              className="p-1.5 text-white hover:opacity-80 transition-opacity"
            >
              <Search className="w-[26px] h-[26px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="bg-white text-[#333333] w-[44px] h-[34px] rounded-[4px] flex items-center justify-center shadow-sm"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={2.2} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={2.2} />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Megamenu Dropdown Bar (#550921) */}
        {activeMegaMenu && clickOnlyMenus && (
          <div
            onClick={closeAllMenus}
            className="hidden lg:block absolute left-0 right-0 top-full z-50 w-full"
          >
            <RefinedSubBar
              tone="private"
              links={activeMegaMenu.items.map((item) => ({
                label: item.label,
                href: linkOverrides?.[item.href] ?? item.href,
              }))}
            />
          </div>
        )}
        {activeMegaMenu && !clickOnlyMenus && (
          <div
            onMouseEnter={() => hoverMenu(activeMegaMenu.id)}
            onMouseLeave={() => hoverMenu(null)}
            className="hidden lg:flex absolute left-0 right-0 top-full z-50 w-full min-h-[104px] bg-[#550921] border-t border-white/10 shadow-lg items-center py-4"
          >
            <div className="w-[95%] max-w-[1520px] mx-auto flex items-stretch justify-center gap-[20px]">
              {activeMegaMenu.items.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={linkOverrides?.[item.href] ?? item.href}
                  onClick={closeAllMenus}
                  className="w-[23.5%] min-h-[56px] bg-[#EEEEEE] text-black hover:text-[#707070] text-[16px] font-semibold leading-[1.2] px-[24px] py-[12px] rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.5)] flex items-center justify-start text-left transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Mobile & Tablet Overlay Menu (Includes Live Services Group) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Private Navigation Menu"
          className="lg:hidden fixed inset-0 z-[100] bg-[#550921] text-white flex flex-col"
        >
          {/* Overlay Top Bar */}
          <div className="w-[92%] mx-auto h-[88px] flex items-center justify-between border-b border-white/15 shrink-0">
            <Link
              href={linkOverrides?.["/private/"] ?? "/private/"}
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Interface Specialist Care Private Home"
              className="flex items-center"
            >
              <img
                src="/images/header-logo.png"
                alt="Interface Specialist Care"
                width={150}
                height={75}
                className="w-[144px] h-auto object-contain"
              />
            </Link>

            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" strokeWidth={2} />
            </button>
          </div>

          {/* Scrollable Editorial Menu Links */}
          <nav
            aria-label="Mobile Private Navigation"
            className="flex-1 overflow-y-auto w-[92%] max-w-[540px] mx-auto py-4"
          >
            <ul className="divide-y divide-white/15">
              <li>
                <Link
                  href={linkOverrides?.["/private/"] ?? "/private/"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-4 text-[20px] sm:text-[22px] font-semibold text-white hover:text-white/80 transition-colors"
                >
                  <span>Home</span>
                  <ChevronRight className="w-5 h-5 text-white/50" />
                </Link>
              </li>

              {/* Dedicated Services Group (matches live Private mobile menu) */}
              <li>
                <button
                  type="button"
                  aria-expanded={mobileAccordion === "services"}
                  onClick={() =>
                    setMobileAccordion(
                      mobileAccordion === "services" ? null : "services"
                    )
                  }
                  className="w-full flex items-center justify-between py-4 text-[20px] sm:text-[22px] font-semibold text-white hover:text-white/85 transition-colors cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-5 h-5 text-white/75 transition-transform duration-200 ${
                      mobileAccordion === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileAccordion === "services" && (
                  <ul className="mb-4 ml-1 pl-5 border-l-2 border-white/30 space-y-1">
                    {PRIVATE_SERVICES_SUBBAR_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={linkOverrides?.[item.href] ?? item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between py-2.5 text-[16px] sm:text-[17px] font-normal text-white/85 hover:text-white transition-colors"
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="w-4 h-4 text-white/40 shrink-0 ml-2" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {PRIVATE_MEGAMENUS.map((group) => {
                const isExpanded = mobileAccordion === group.id;
                return (
                  <li key={group.id}>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setMobileAccordion(isExpanded ? null : group.id)
                      }
                      className="w-full flex items-center justify-between py-4 text-[20px] sm:text-[22px] font-semibold text-white hover:text-white/85 transition-colors cursor-pointer"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-white/75 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <ul className="mb-4 ml-1 pl-5 border-l-2 border-white/30 space-y-1">
                        {group.items.map((item) => (
                          <li key={item.href + item.label}>
                            <Link
                              href={linkOverrides?.[item.href] ?? item.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center justify-between py-2.5 text-[16px] sm:text-[17px] font-normal text-white/85 hover:text-white transition-colors"
                            >
                              <span>{item.label}</span>
                              <ChevronRight className="w-4 h-4 text-white/40 shrink-0 ml-2" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}

              <li>
                <Link
                  href={linkOverrides?.["/private/policies/"] ?? "/private/policies/"}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-4 text-[20px] sm:text-[22px] font-semibold text-white hover:text-white/80 transition-colors"
                >
                  <span>Policies &amp; Procedures</span>
                  <ChevronRight className="w-5 h-5 text-white/50" />
                </Link>
              </li>
            </ul>
          </nav>

          {/* Bottom Contact & Pathway Switch Bar */}
          <div className="w-full bg-black/20 border-t border-white/15 py-5 px-5 shrink-0">
            <div className="max-w-[540px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <a
                href="tel:02083957985"
                className="inline-flex items-center gap-2.5 text-[16px] font-semibold text-white hover:text-white/85"
              >
                <Phone className="w-4 h-4 text-white/80" />
                <span>020 8395 7985</span>
              </a>
              <Link
                href={linkOverrides?.["/"] ?? "/"}
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-white/90 hover:text-white underline underline-offset-4"
              >
                <span>NHS patients, click here</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Secondary Sub-Bar (#550921) */}
      {showSubBar && subBarVariant !== "none" && subBarStyle === "refined" && (
        <RefinedSubBar
          tone="private"
          links={(subBarVariant === "policies"
            ? [...PRIVATE_POLICY_SUBBAR_ROW_1, ...PRIVATE_POLICY_SUBBAR_ROW_2]
            : subBarLinks
          ).map((item) => ({
            label: item.label,
            href: subBarLinkOverrides?.[item.href] ?? linkOverrides?.[item.href] ?? item.href,
          }))}
        />
      )}
      {showSubBar && subBarVariant !== "none" && subBarStyle === "classic" && (
        <div className="w-full bg-[#550921] min-h-[80px] flex items-center py-4 lg:py-3">
          {subBarVariant === "policies" ? (
            <div className="w-[95%] max-w-[1520px] mx-auto space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-[20px]">
                {PRIVATE_POLICY_SUBBAR_ROW_1.map((item) => (
                  <Link
                    key={item.href}
                    href={subBarLinkOverrides?.[item.href] ?? linkOverrides?.[item.href] ?? item.href}
                    className="w-full min-h-[48px] bg-[#EEEEEE] text-black hover:text-[#707070] text-[15px] lg:text-[16px] font-semibold leading-[1.2] px-[20px] lg:px-[24px] py-[12px] rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.5)] flex items-center justify-start text-left transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-[20px]">
                {PRIVATE_POLICY_SUBBAR_ROW_2.map((item) => (
                  <Link
                    key={item.href}
                    href={subBarLinkOverrides?.[item.href] ?? linkOverrides?.[item.href] ?? item.href}
                    className="w-full min-h-[48px] bg-[#EEEEEE] text-black hover:text-[#707070] text-[15px] lg:text-[16px] font-semibold leading-[1.2] px-[20px] lg:px-[24px] py-[12px] rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.5)] flex items-center justify-start text-left transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div
              className={`w-[95%] max-w-[1520px] mx-auto grid grid-cols-1 ${
                subBarLinks.length === 3
                  ? "sm:grid-cols-3"
                  : "sm:grid-cols-2"
              } lg:flex lg:items-stretch lg:justify-center gap-3 lg:gap-[20px]`}
            >
              {subBarLinks.map((item) => (
                <Link
                  key={item.href + item.label}
                  href={subBarLinkOverrides?.[item.href] ?? linkOverrides?.[item.href] ?? item.href}
                  className="w-full lg:w-[23.5%] min-h-[56px] bg-[#EEEEEE] text-black hover:text-[#707070] text-[14.5px] lg:text-[16px] font-semibold leading-[1.2] px-[16px] lg:px-[24px] py-[12px] rounded-[5px] shadow-[0_0_10px_0_rgba(0,0,0,0.5)] flex items-center justify-start text-left transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search Interface Clinic Private"
          className="fixed inset-0 z-50 bg-black/60 flex items-start justify-center pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-[620px] bg-white rounded-[8px] shadow-2xl p-6 text-black relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[20px] font-semibold text-black">Search</h2>
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-[#333333] hover:text-black rounded cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter Search Keyword"
                className="flex-1 border border-[#666666] focus:border-[#333333] focus:outline-none rounded-[5px] px-4 py-2.5 text-[16px] text-black"
              />
              <button
                type="submit"
                className="bg-[#771D39] hover:bg-[#550921] text-white font-semibold text-[16px] px-6 py-2.5 rounded-[5px] transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>

            {searchQuery.trim() && (
              <div className="mt-4 max-h-[280px] overflow-y-auto border-t border-black/10 pt-3">
                {filteredPages.length > 0 ? (
                  <ul className="divide-y divide-black/10">
                    {filteredPages.map((page) => (
                      <li key={page.href}>
                        <Link
                          href={linkOverrides?.[page.href] ?? page.href}
                          onClick={() => setSearchOpen(false)}
                          className="flex items-center justify-between py-2.5 px-2 hover:bg-[#EEEEEE] rounded transition-colors"
                        >
                          <span className="font-medium text-[15px] text-black">
                            {page.title}
                          </span>
                          <span className="text-[12px] font-semibold text-[#771D39]">
                            {page.category}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[14px] text-[#333333] py-2">
                    No matching pages found for &ldquo;{searchQuery}&rdquo;.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
