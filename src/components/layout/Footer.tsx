// src/components/layout/Footer.tsx
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Wordmark } from "@/components/ui/Wordmark";
import
    {
        FOOTER_ABOUT,
        FOOTER_COLUMNS,
        FOOTER_CONTACT,
        FOOTER_COPYRIGHT,
        FOOTER_LEGAL,
        FOOTER_SOCIALS,
    } from "@/data/footer";

const linkClass = "text-base text-body transition-colors hover:text-primary";
const headingClass = "text-lg font-semibold text-primary";

export function Footer ()
{
    return (
        <footer id="contact" className="relative mt-section overflow-hidden bg-page pt-16 lg:pt-[120px]">
            {/* flare: dark theme only. Anchored to the bottom at the
                image's natural 1920x1133 aspect (same pattern as the
                Hero bg) so it stays behind the wordmark at every width
                instead of stretching over the whole taller footer. */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto aspect-[1920/1133] w-full max-w-[1920px] [[data-theme=light]_&]:hidden"
            >
                <Image
                    src="/images/footer/footer-bg.svg"
                    alt=""
                    fill
                    unoptimized
                    sizes="(min-width: 1920px) 1920px, 100vw"
                    className="object-cover"
                />
                {/* soften the band's top edge where it meets the plain
                    page colour on narrower screens */}
                <div className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-page to-transparent" />
            </div>

            <Container className="relative flex flex-col gap-12">
                {/* top: brand + socials */ }
                <div className="flex flex-col gap-8 border-b border-line pb-6 md:flex-row md:items-start md:justify-between">
                    <div className="flex max-w-[480px] flex-col gap-4">
                        <Wordmark className="w-[275px]" strokeWidth={ 6 } />
                        <p className="text-sm leading-normal text-body">{ FOOTER_ABOUT }</p>
                    </div>
                    <div className="flex flex-col gap-3">
                        <p className="text-lg text-primary">Follow Us On Social Media</p>
                        <ul className="flex flex-wrap gap-2">
                            { FOOTER_SOCIALS.map( ( s ) => (
                                <li key={ s.id }>
                                    <a
                                        href={ s.href }
                                        aria-label={ s.label }
                                        className="grid size-10 place-items-center rounded-lg border border-line bg-surface transition duration-300 hover:border-primary motion-safe:hover:-translate-y-1"
                                    >
                                        <Image src={ s.src } alt="" width={ 20 } height={ 20 } />
                                    </a>
                                </li>
                            ) ) }
                        </ul>
                    </div>
                </div>

                {/* columns */ }
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[254px_repeat(4,auto)] lg:justify-between">
                    <div className="flex flex-col gap-5">
                        <div className="flex flex-col gap-3">
                            <h3 className={ headingClass }>Address</h3>
                            <p className="text-base text-body">{ FOOTER_CONTACT.address }</p>
                        </div>
                        <div className="flex flex-col gap-3">
                            <h3 className={ headingClass }>Email</h3>
                            <a href={ `mailto:${ FOOTER_CONTACT.email }` } className={ linkClass }>
                                { FOOTER_CONTACT.email }
                            </a>
                        </div>
                    </div>

                    { FOOTER_COLUMNS.map( ( col ) => (
                        <nav key={ col.id } aria-label={ col.title } className="flex flex-col gap-6">
                            <h3 className={ headingClass }>{ col.title }</h3>
                            <ul className="flex flex-col gap-3.5">
                                { col.links.map( ( l ) => (
                                    <li key={ l.label }>
                                        <Link href={ l.href } className={ linkClass }>
                                            { l.label }
                                        </Link>
                                    </li>
                                ) ) }
                            </ul>
                        </nav>
                    ) ) }
                </div>

                {/* copyright */ }
                <div className="flex flex-col gap-3 text-sm text-light md:flex-row md:items-center md:justify-between">
                    <p>{ FOOTER_COPYRIGHT }</p>
                    <ul className="flex gap-5">
                        { FOOTER_LEGAL.map( ( l ) => (
                            <li key={ l.label }>
                                <Link href={ l.href } className="transition-colors hover:text-primary">
                                    { l.label }
                                </Link>
                            </li>
                        ) ) }
                    </ul>
                </div>
            </Container>

            {/* wordmark + glass strips */ }
            <div className="relative mt-16 pb-24 lg:mt-[120px] lg:h-[364px] lg:pb-0">
                <Container>
                    <Wordmark className="mx-auto w-full max-w-[1095px]" />
                </Container>
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 flex h-24 flex-col lg:h-[240px]"
                >
                    { Array.from( { length: 6 } ).map( ( _, i ) => (
                        <div key={ i } className="flex-1 border-t border-light/20 bg-light/5 backdrop-blur-[3px]" />
                    ) ) }
                </div>
            </div>
        </footer>
    );
}