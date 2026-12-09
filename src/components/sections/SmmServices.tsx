"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

type Platform = { slug: string; name: string; text: string };

// badge position inside the 580 x 488 scene
const BADGE = { left: "59.7%", top: "13.4%", width: "34.3%", aspectRatio: "1" } as const;

const PLATFORMS: Platform[] = [
    {
        slug: "facebook",
        name: "Facebook",
        text: "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
    },
    {
        slug: "instagram",
        name: "Instagram",
        text: "Grow your Instagram profile with followers, likes, views, and story engagement delivered at a steady, natural pace. Our panel keeps your account safe while building the social proof that turns visitors into loyal followers and customers.",
    },
    {
        slug: "youtube",
        name: "YouTube",
        text: "Boost your YouTube channel with views, watch time, likes, comments, and subscribers. Strong early engagement helps your videos get noticed, ranked higher, and recommended to a much wider audience.",
    },
    {
        slug: "linkedin",
        name: "LinkedIn",
        text: "Build authority on LinkedIn with followers, post reactions, and page engagement. Our services help brands, recruiters, and professionals look credible and reach decision-makers in their industry.",
    },
    {
        slug: "x-twitter",
        name: "X (Twitter)",
        text: "Increase your reach on X with followers, likes, reposts, and impressions. Get your posts and campaigns seen faster, join trending conversations, and grow an audience that actually engages.",
    },
    {
        slug: "tiktok",
        name: "TikTok",
        text: "Push your TikTok videos further with views, likes, shares, and followers. Early engagement gives your content a better chance of landing on the For You page and going viral.",
    },
    {
        slug: "telegram",
        name: "Telegram",
        text: "Grow your Telegram channel or group with members, post views, and reactions. A bigger, more active community makes your announcements, offers, and content far more trusted and effective.",
    },
    {
        slug: "spotify",
        name: "Spotify",
        text: "Help your music get heard with Spotify plays, followers, and playlist saves. Build momentum for new releases and give your tracks the numbers that attract listeners and playlist curators.",
    },
    {
        slug: "sound-cloud",
        name: "Sound Cloud",
        text: "Lift your SoundCloud tracks with plays, likes, reposts, and followers. Stand out in a crowded feed, grow your fan base, and show the world your sound is worth listening to.",
    },
    {
        slug: "threads",
        name: "Threads",
        text: "Get more from Threads with followers, likes, replies, and reposts. Start conversations, build an early audience, and keep your brand visible on one of the fastest-growing social platforms.",
    },
    {
        slug: "discord",
        name: "Discord",
        text: "Grow your Discord server with new members and an active community. A lively server attracts more people, keeps them engaged, and makes your brand or project look established from day one.",
    },
    {
        slug: "website-traffic",
        name: "Traffic",
        text: "Drive visitors to your website with our traffic services. Increase visits, improve your site's activity, and support your marketing campaigns with a steady flow of new users.",
    },
    {
        slug: "shopee",
        name: "Shopee",
        text: "Make your Shopee store stand out with followers, product likes, and views. More activity builds buyer trust, improves your visibility in search, and helps turn browsers into paying customers.",
    },
];

const ROWS = [ PLATFORMS.slice( 0, 6 ), PLATFORMS.slice( 6 ) ];

function Sparkle ( { size, delay }: { size: number; delay: number } )
{
    return (
        <motion.svg
            aria-hidden
            viewBox="0 0 24 24"
            width={ size }
            height={ size }
            className="text-light"
            animate={ { opacity: [ 0.35, 1, 0.35 ] } }
            transition={ { duration: 2.4, repeat: Infinity, delay, ease: "easeInOut" } }
        >
            <path
                fill="currentColor"
                d="M12 0C12 6.6 17.4 12 24 12C17.4 12 12 17.4 12 24C12 17.4 6.6 12 0 12C6.6 12 12 6.6 12 0Z"
            />
        </motion.svg>
    );
}

function GlowLine ()
{
    return (
        <div
            aria-hidden
            className="h-px w-full bg-gradient-to-r from-transparent via-primary/70 to-transparent shadow-[0_4px_16px_rgba(200,161,93,0.45)]"
        />
    );
}

export function SmmServices ()
{
    const reduce = useReducedMotion();
    const [ active, setActive ] = useState( 0 );
    const tabRefs = useRef<( HTMLButtonElement | null )[]>( [] );
    const current = PLATFORMS[ active ];

    const onKeyDown = ( e: KeyboardEvent, i: number ) =>
    {
        if ( e.key !== "ArrowRight" && e.key !== "ArrowLeft" ) return;
        e.preventDefault();
        const next = ( i + ( e.key === "ArrowRight" ? 1 : -1 ) + PLATFORMS.length ) % PLATFORMS.length;
        setActive( next );
        tabRefs.current[ next ]?.focus();
    };

    return (
        <section id="service" className="relative flex flex-col gap-16 bg-glass lg:gap-20">
            <GlowLine />

            <Container className="flex flex-col items-center gap-[60px]">
                {/* ---------- heading ---------- */ }
                <Reveal className="flex max-w-[885px] flex-col items-center gap-2 text-center">
                    <div className="flex flex-col items-center gap-2">
                        <div className="flex items-center gap-0.5">
                            { [ 10, 20, 30, 20, 10 ].map( ( s, i ) => (
                                <Sparkle key={ i } size={ s } delay={ i * 0.25 } />
                            ) ) }
                        </div>
                        <Tag>SMM Panel Services</Tag>
                    </div>
                    <div className="flex flex-col items-center gap-4">
                        <h2 className="font-mono text-[22px] font-medium leading-[1.4] text-light sm:text-[28px]">
                            Our Affordable <span className="text-primary">SMM Panel Services</span> for Your Brand
                            Success
                        </h2>
                        <p className="max-w-[800px] text-sm font-medium leading-[1.5] text-body">
                            Our social media marketing panel services cover every major platform at prices
                            starting at $0.01. Resellers, creators, and businesses use our panel to grow their
                            follower base, increase engagement, and drive conversions without overspending on
                            social media marketing.
                        </p>
                    </div>
                </Reveal>

                {/* ---------- tabs + panel ---------- */ }
                <div className="flex w-full flex-col gap-12">
                    <Reveal>
                        <div role="tablist" aria-label="Platforms" className="flex flex-col gap-4">
                            { ROWS.map( ( row, r ) => (
                                <div key={ r } className="flex flex-wrap justify-center gap-4 lg:flex-nowrap">
                                    { row.map( ( p ) =>
                                    {
                                        const i = PLATFORMS.indexOf( p );
                                        const isActive = i === active;
                                        return (
                                            <button
                                                key={ p.slug }
                                                ref={ ( el ) =>
                                                {
                                                    tabRefs.current[ i ] = el;
                                                } }
                                                id={ `svc-tab-${ p.slug }` }
                                                role="tab"
                                                type="button"
                                                aria-selected={ isActive }
                                                aria-controls="svc-panel"
                                                tabIndex={ isActive ? 0 : -1 }
                                                onClick={ () => setActive( i ) }
                                                onKeyDown={ ( e ) => onKeyDown( e, i ) }
                                                className={ cn(
                                                    "relative flex h-14 min-w-[150px] flex-1 items-center justify-center gap-2 rounded-xl border px-4 text-base font-semibold lg:min-w-0 lg:px-6",
                                                    "transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
                                                    isActive
                                                        ? "border-transparent text-[#F7F2F2]"
                                                        : "border-line text-light hover:border-primary hover:bg-primary/10",
                                                ) }
                                            >
                                                { isActive && (
                                                    <motion.span
                                                        layoutId="svc-pill"
                                                        transition={ reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 } }
                                                        className="absolute -inset-px rounded-xl border border-white bg-gradient-to-b from-primary to-primary-deep shadow-[0_4px_2px_rgba(255,138,61,0.16),inset_0_1px_16px_#FFEDDB,inset_0_1px_4px_#FFEDDB]"
                                                    />
                                                ) }
                                                <Image
                                                    src={ `/images/services/${ p.slug }-smm-panel-icon.png` }
                                                    alt=""
                                                    width={ 24 }
                                                    height={ 24 }
                                                    className="relative size-6 shrink-0"
                                                />
                                                <span className="relative whitespace-nowrap">{ p.name }</span>
                                            </button>
                                        );
                                    } ) }
                                </div>
                            ) ) }
                        </div>
                    </Reveal>

                    <Reveal delay={ 0.1 }>
                        <div className="overflow-hidden rounded-[20px] border border-primary/50 bg-page/40">
                            <AnimatePresence mode="wait" initial={ false }>
                                <motion.div
                                    key={ current.slug }
                                    id="svc-panel"
                                    role="tabpanel"
                                    aria-labelledby={ `svc-tab-${ current.slug }` }
                                    initial={ reduce ? false : { opacity: 0, y: 16 } }
                                    animate={ { opacity: 1, y: 0 } }
                                    exit={ reduce ? undefined : { opacity: 0, y: -16 } }
                                    transition={ { duration: 0.3, ease: "easeOut" } }
                                    className="flex flex-col items-center justify-center gap-10 p-6 lg:min-h-[499px] lg:flex-row lg:gap-20 lg:px-[70px] lg:py-1"
                                >
                                    <div className="relative aspect-[580/488] w-full max-w-[580px] shrink-0">
                                        {/* platform badge (behind the woman) */ }
                                        <motion.div
                                            key={ current.slug }
                                            className="absolute z-0"
                                            style={ BADGE }
                                            initial={ reduce ? false : { opacity: 0, scale: 0.6, rotate: -12 } }
                                            animate={ { opacity: 1, scale: 1, rotate: 0 } }
                                            transition={ { type: "spring", stiffness: 260, damping: 20 } }
                                        >
                                            <motion.div
                                                className="relative size-full"
                                                animate={ reduce ? undefined : { y: [ 0, -10, 0 ] } }
                                                transition={ { duration: 5, repeat: Infinity, ease: "easeInOut" } }
                                            >
                                                <Image
                                                    src={
                                                        current.slug === "facebook"
                                                            ? "/images/services/facebook-badge.png"
                                                            : `/images/services/${ current.slug }-smm-panel-icon.png`
                                                    }
                                                    alt=""
                                                    fill
                                                    sizes="200px"
                                                    className={ cn(
                                                        "object-contain drop-shadow-[0_16px_24px_rgba(0,0,0,0.45)]",
                                                        current.slug !== "facebook" && "rounded-[22%]",
                                                    ) }
                                                />
                                            </motion.div>
                                        </motion.div>

                                        {/* shared scene: woman, heart, target, rocket, orange panel */ }
                                        <Image
                                            src="/images/services/services-scene.png"
                                            alt={ `${ current.name } SMM panel` }
                                            fill
                                            sizes="(min-width: 1024px) 580px, 90vw"
                                            className="z-10 object-contain object-bottom"
                                        />
                                    </div>

                                    <div className="flex w-full max-w-[600px] flex-col items-start gap-8">
                                        <div className="flex flex-col gap-3">
                                            <h3 className="text-2xl font-semibold leading-[1.5] text-primary">
                                                Best SMM Panel for { current.name }
                                            </h3>
                                            <p className="text-base font-medium leading-6 text-body">
                                                { current.text }
                                            </p>
                                        </div>
                                        <Button
                                            href="#pricing"
                                            iconAfter={ <ArrowUpRight size={ 16 } aria-hidden className="relative" /> }
                                        >
                                            Our { current.name } Service
                                        </Button>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </Reveal>
                </div>

                <Reveal>
                    <Button
                        href="#pricing"
                        iconAfter={ <ArrowUpRight size={ 16 } aria-hidden className="relative" /> }
                        className="w-[298px] max-w-full"
                    >
                        View More Services &amp; Prices
                    </Button>
                </Reveal>
            </Container>

            <GlowLine />
        </section>
    );
}