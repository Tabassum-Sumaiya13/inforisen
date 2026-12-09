"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import
  {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
  } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LockIcon } from "@/components/ui/LockIcon";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";
import { NAV_LINKS, SECTION_IDS } from "@/lib/constants";
import { ThemeToggle } from "./ThemeToggle";

export function Header ()
{
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const [ hidden, setHidden ] = useState( false );
  const [ scrolled, setScrolled ] = useState( false );
  const [ open, setOpen ] = useState( false );
  const activeId = useActiveSection( SECTION_IDS );

  useMotionValueEvent( scrollY, "change", ( y ) =>
  {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled( y > 24 );
    setHidden( y > prev && y > 160 && !open );
  } );

  useEffect( () =>
  {
    if ( !open ) return;
    const onKey = ( e: KeyboardEvent ) =>
    {
      if ( e.key === "Escape" ) setOpen( false );
    };
    const mq = window.matchMedia( "(min-width: 1024px)" );
    const onChange = () =>
    {
      if ( mq.matches ) setOpen( false );
    };
    document.body.style.overflow = "hidden";
    window.addEventListener( "keydown", onKey );
    mq.addEventListener( "change", onChange );
    return () =>
    {
      document.body.style.overflow = "";
      window.removeEventListener( "keydown", onKey );
      mq.removeEventListener( "change", onChange );
    };
  }, [ open ] );

  const solid = scrolled || open;

  return (
    <motion.header
  
      animate={ { y: hidden ? "-100%" : "0%" } }
      transition={ { duration: reduce ? 0 : 0.3, ease: "easeOut" } }
      className={ cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,box-shadow] duration-300",
        solid
          ? "bg-page/70 shadow-[inset_0_-1px_0_rgba(143,84,46,0.3)] backdrop-blur-md"          : "bg-glass",
      ) }
    >
      <Container className="flex h-[88px] items-center justify-between">
        <Link
          href="#home"
          aria-label="Inforisen home"
          className="font-inter text-2xl font-extrabold text-logo"
        >
          Inforisen
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-9 text-sm leading-normal text-light lg:flex"
        >
          { NAV_LINKS.map( ( link ) =>
          {
            const isActive = scrolled && activeId === link.href.slice( 1 );
            return (
              <Link
                key={ link.label }
                href={ link.href }
                aria-current={ isActive ? "location" : undefined }
                className="group relative transition-colors hover:text-primary"
              >
                { link.label }
                <span
                  aria-hidden
                  className={ cn(
                    "absolute -bottom-1 inset-x-0 h-px origin-left bg-primary transition-transform duration-300",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  ) }
                />
              </Link>
            );
          } ) }
        </nav>

        <div className="flex items-center gap-5">
          <Link
            href="#signup"
            className="hidden items-center gap-1.5 text-sm font-semibold leading-normal text-light transition-colors hover:text-primary sm:flex"
          >
            <LockIcon />
            Sign Up
          </Link>

          <ThemeToggle />

          <button
            type="button"
            aria-label={ open ? "Close menu" : "Open menu" }
            aria-expanded={ open }
            aria-controls="mobile-menu"
            onClick={ () => setOpen( ( v ) => !v ) }
            className="text-light transition-colors hover:text-primary lg:hidden"
          >
            { open ? <X /> : <Menu /> }
          </button>
        </div>
      </Container>

      <AnimatePresence>
        { open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={ { height: 0, opacity: 0 } }
            animate={ { height: "auto", opacity: 1 } }
            exit={ { height: 0, opacity: 0 } }
            transition={ { duration: reduce ? 0 : 0.3, ease: "easeOut" } }
            className="overflow-hidden lg:hidden"
          >
            <Container className="flex max-h-[calc(100dvh-88px)] flex-col gap-1 overflow-y-auto pb-6 pt-2">
              { NAV_LINKS.map( ( link, i ) => (
                <motion.div
                  key={ link.label }
                  initial={ reduce ? false : { opacity: 0, x: -12 } }
                  animate={ { opacity: 1, x: 0 } }
                  transition={ { delay: reduce ? 0 : 0.05 * i } }
                >
                  <Link
                    href={ link.href }
                    onClick={ () => setOpen( false ) }
                    className="block rounded-lg px-3 py-3 text-base text-light transition-colors hover:bg-glass hover:text-primary"
                  >
                    { link.label }
                  </Link>
                </motion.div>
              ) ) }
              <Button
                href="#signup"
                icon={ <LockIcon /> }
                onClick={ () => setOpen( false ) }
                className="mt-4 w-full"
              >
                Sign Up
              </Button>
            </Container>
          </motion.nav>
        ) }
      </AnimatePresence>

      <motion.div
        aria-hidden
        style={ { scaleX: scrollYProgress } }
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-primary to-primary-deep"
      />
    </motion.header>
  );
}