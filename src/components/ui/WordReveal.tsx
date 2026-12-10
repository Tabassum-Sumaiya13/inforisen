"use client";

import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

export type RevealLine = { text: string; className?: string };

type WordRevealProps = { lines: RevealLine[]; className?: string; delay?: number };

export function WordReveal ( { lines, className, delay = 0 }: WordRevealProps )
{
    const reduce = useReducedMotion();
    const words = lines.map( ( l ) => l.text.split( " " ) );
    const starts = words.map( ( _, i ) => words.slice( 0, i ).reduce( ( n, w ) => n + w.length, 0 ) );

    return (
        <h1 className={ className }>
            { lines.map( ( line, li ) => (
                <span key={ line.text } className={ cn( "block", line.className ) }>
                    { words[ li ].map( ( word, wi ) => (
                        <Fragment key={ `${ word }-${ wi }` }>
                            <span className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em] align-bottom">
                                <motion.span
                                    className="inline-block"
                                    initial={ reduce ? false : { y: "110%" } }
                                    animate={ { y: 0 } }
                                    transition={ {
                                        delay: delay + ( starts[ li ] + wi ) * 0.06,
                                        duration: 0.7,
                                        ease: [ 0.22, 1, 0.36, 1 ],
                                    } }
                                >
                                    { word }
                                </motion.span>
                            </span>
                            { wi < words[ li ].length - 1 && " " }
                        </Fragment>
                    ) ) }
                </span>
            ) ) }
        </h1>
    );
}