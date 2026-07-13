import { Link, useParams } from 'wouter';
import { ArrowLeft, Tag } from 'lucide-react';
import { Navbar, Footer } from '@/components/layout';
import { getPost, formatDate } from '@/data/blog-posts';
import NotFound from '@/pages/not-found';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPost(slug);

  if (!post) return <NotFound />;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="pt-32 md:pt-40 pb-4 bg-foreground text-background">
        <div className="container mx-auto px-6 md:px-10 max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-background/50 hover:text-background transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <div className="flex items-center gap-3 mb-5">
            <span className="flex items-center gap-1.5 text-xs font-medium text-primary">
              <Tag className="w-3 h-3" />
              {post.category}
            </span>
            <span className="text-xs text-background/50">{formatDate(post.date)}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-semibold leading-tight text-background">
            {post.title}
          </h1>
          <p className="mt-5 text-lg text-background/65 leading-relaxed">{post.excerpt}</p>
        </div>
      </div>

      <article className="py-14 md:py-20">
        <div className="container mx-auto px-6 md:px-10 max-w-3xl">
          <div className="prose prose-lg prose-slate max-w-none">
            {post.sections.map((section, si) => (
              <div key={si} className="mb-10">
                {section.heading && (
                  <h2 className="text-2xl font-display font-semibold text-foreground mt-12 mb-5 leading-snug">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((para, pi) => (
                  <p
                    key={pi}
                    className="text-foreground/80 leading-relaxed mb-5 text-[1.0625rem]"
                  >
                    {para}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <div className="mt-14 pt-10 border-t border-border">
            <p className="text-sm text-muted-foreground mb-1 font-medium">Written by</p>
            <p className="text-foreground font-semibold">Professor Lindsay Bottoms</p>
            <p className="text-sm text-muted-foreground">En Garde Wellbeing</p>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:gap-3 transition-all mt-6"
            >
              <ArrowLeft className="w-4 h-4" /> Back to all posts
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
