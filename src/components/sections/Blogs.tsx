// src/components/sections/Blogs.tsx
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BLOG_POSTS } from "@/data/blogs";
import { BlogCard } from "./blogs/BlogCard";

export function Blogs() {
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
          {BLOG_POSTS.map((post, index) => (
            <li key={post.id}>
              <BlogCard post={post} index={index} />
            </li>
          ))}
        </ul>

        <Reveal delay={0.25}>
          <Button href="#blog" magnetic iconAfter={<ArrowUpRight size={16} />}>
            View Our All Blog Post
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
