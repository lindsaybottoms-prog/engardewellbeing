import { Link } from 'wouter';
import { ArrowRight, Tag } from 'lucide-react';
import { Navbar, Footer, PageHero, FadeIn } from '@/components/layout';
import { BLOG_POSTS, formatDate } from '@/data/blog-posts';

export default function Blog() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <PageHero
        label="Blog"
        title="Thoughts, research & reflections"
        subtitle="Writing on sport performance, wellbeing, chronic illness and what evidence-informed practice looks like in the real world."
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 md:px-10 max-w-3xl">
          {BLOG_POSTS.length === 0 ? (
            <p className="text-muted-foreground">No posts yet — check back soon.</p>
          ) : (
            <div className="divide-y divide-border">
              {BLOG_POSTS.map((post, i) => (
                <FadeIn key={post.slug} delay={i * 0.05}>
                  <article className="py-10 group">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="flex items-center gap-1.5 text-xs font-medium text-primary">
                        <Tag className="w-3 h-3" />
                        {post.category}
                      </span>
                      <span className="text-xs text-muted-foreground">{formatDate(post.date)}</span>
                    </div>
                    <h2 className="text-2xl font-display font-semibold mb-3 leading-snug group-hover:text-primary transition-colors">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-5">{post.excerpt}</p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all"
                    >
                      Read post <ArrowRight className="w-4 h-4" />
                    </Link>
                  </article>
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
