// src/components/sections/Blogs.tsx
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BLOG_POSTS } from "@/data/blogs";

export function Blogs ()
{
    return (
        <section id="blog" aria-labelledby="blog-heading">
            <Container className="flex flex-col items-center gap-10 lg:gap-[60px]">
                <SectionHeading
                    tag="Our Blogs"
                    id="blog-heading"
                    description="This section addresses frequently asked questions to help you better understand our services, timelines, and how we deliver consistent, high-quality results."
                >
                    Recently Posted <span className="text-primary">Blog</span>
                </SectionHeading>

                <ul className="grid w-full items-start gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-[31px]">
                    { BLOG_POSTS.map( ( post ) => (
                        <li key={ post.id }>
                            <Reveal>
                                <article className="group flex flex-col gap-6 transition-transform duration-300 motion-safe:hover:-translate-y-1">
                                    <div className="relative aspect-[446/326] overflow-hidden rounded-[20px]">
                                        <Image
                                            src={ post.image }
                                            alt=""
                                            fill
                                            sizes="(min-width:1024px) 446px, (min-width:768px) 50vw, 100vw"
                                            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                                        />
                                        <span className="absolute bottom-4 right-4 rounded-3xl bg-light px-3 py-1 text-xs font-medium text-primary">
                                            { post.category }
                                        </span>
                                    </div>

                                    <div className="flex flex-col gap-6">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex flex-col gap-1">
                                                <p className="text-sm font-medium text-primary">{ post.date }</p>
                                                <h3 className="text-xl font-semibold leading-[1.5] text-light">
                                                    { post.title }
                                                </h3>
                                            </div>
                                            <p className="line-clamp-3 text-sm leading-normal text-body">
                                                { post.excerpt }
                                            </p>
                                        </div>
                                        <Link
                                            href={ post.href }
                                            className="inline-flex w-fit items-center gap-2 text-base font-semibold text-primary"
                                        >
                                            Read More <ArrowUpRight size={ 16 } aria-hidden />
                                        </Link>
                                    </div>
                                </article>
                            </Reveal>
                        </li>
                    ) ) }
                </ul>

                <Button href="#blog" iconAfter={ <ArrowUpRight size={ 16 } /> }>
                    View Our All Blog Post
                </Button>
            </Container>
        </section>
    );
}