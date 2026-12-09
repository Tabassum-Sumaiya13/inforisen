import Image from "next/image";
import { cn } from "@/lib/cn";

/** Figma layer "lock" (16 x 16). File: public/icons/lock.svg */
export function LockIcon ( { className }: { className?: string } )
{
    return (
        <Image
            src="/icons/lock.svg"
            alt=""
            aria-hidden
            width={ 16 }
            height={ 16 }
            unoptimized
            className={ cn( "relative size-4 shrink-0", className ) }
        />
    );
}