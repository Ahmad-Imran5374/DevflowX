import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { BlogList } from "@/components/sections/BlogList";
import { Newsletter } from "@/components/sections/Newsletter";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { blogCategories, sortedPosts } from "@/data/blog";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = pageMetadata({
  title: 'Blog: Websites, Software & Automation Tips',
  description:
    'Practical advice for business owners on websites, custom software, automation and AI, from the DevFlowX Solutions team.',
  path: '/blog',
});

export default function BlogPage() {
  const posts = sortedPosts().map(({ slug, title, excerpt, category, date, readingMinutes }) => ({
    slug,
    title,
    excerpt,
    category,
    date,
    dateLabel: formatDate(date),
    readingMinutes,
  }));
  return (
    <>
      <PageHero eyebrow="Blog" title="Insights" description="Practical advice on websites, software, automation and AI for growing businesses." />
      <section className="pb-16">
        <Container>
          <BlogList posts={posts} categories={blogCategories} />
        </Container>
      </section>
      <Newsletter />
    </>
  );
}
