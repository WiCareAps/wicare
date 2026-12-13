import { posts, getPost } from '@/lib/blog';
import { notFound } from 'next/navigation';
import BlogArticle from '@/components/BlogArticle';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://wicare.vip';

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const c = post.da;
  return {
    title: `${c.title} | WiCare ApS`,
    description: c.description,
    keywords: [post.category, 'København og omegn', 'Hellerup', 'Gentofte', 'WiCare ApS'],
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      title: c.title,
      description: c.description,
      url: `/blog/${post.slug}/`,
      siteName: 'WiCare ApS',
      locale: 'da_DK',
      type: 'article',
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const c = post.da;
  // Sections whose heading is a question become FAQPage structured data (e.g. the price guide).
  const faq = c.sections.filter((x): x is { h: string; p: string } => !!x.h && x.h.trim().endsWith('?'));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Forside', item: `${siteUrl}/` },
              { '@type': 'ListItem', position: 2, name: 'Indsigt', item: `${siteUrl}/blog/` },
              { '@type': 'ListItem', position: 3, name: c.title, item: `${siteUrl}/blog/${post.slug}/` },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: c.title,
            description: c.description,
            datePublished: post.date,
            dateModified: post.date,
            inLanguage: 'da',
            url: `${siteUrl}/blog/${post.slug}/`,
            mainEntityOfPage: `${siteUrl}/blog/${post.slug}/`,
            image: `${siteUrl}/og-chef.jpg`,
            author: { '@type': 'Organization', name: 'WiCare ApS' },
            publisher: {
              '@type': 'Organization',
              name: 'WiCare ApS',
              logo: { '@type': 'ImageObject', url: `${siteUrl}/logo.png` },
            },
          }),
        }}
      />
      {faq.length >= 2 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              inLanguage: 'da',
              mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.h, acceptedAnswer: { '@type': 'Answer', text: f.p } })),
            }),
          }}
        />
      )}
      <BlogArticle slug={slug} />
    </>
  );
}
