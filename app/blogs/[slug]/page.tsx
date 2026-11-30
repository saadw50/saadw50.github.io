import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Photo from "@/components/Photo";
import { Footer } from "@/components/sections/Simple";
import { POSTS, postDate, readingMinutes } from "@/data/posts";
import { PERSON, SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return POSTS.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((entry) => entry.slug === slug);
  if (!post) notFound();
  return {
    title: `${post.title} · Shad Ebny Wahid`,
    description: post.description,
    alternates: { canonical: `/blogs/${post.slug}/` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.published, authors: [PERSON.name], images: [{ url: `/images/${post.photo}.jpg`, alt: post.alt }] },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = POSTS.find((entry) => entry.slug === slug);
  if (!post) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.published,
    dateModified: post.published,
    mainEntityOfPage: `${SITE_URL}/blogs/${post.slug}/`,
    image: `${SITE_URL}/images/${post.photo}.jpg`,
    author: { "@type": "Person", name: PERSON.name, url: `${SITE_URL}/` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main className="wrap" id="main" tabIndex={-1}>
        <article className="blog-article">
          <header className="blog-post-header">
            <Link href="/blogs/" className="blog-back">All blogs</Link>
            <p className="blog-category">{post.category}</p>
            <h1>{post.title}</h1>
            <p className="blog-deck">{post.description}</p>
            <div className="blog-meta"><span>{PERSON.name}</span><time dateTime={post.published}>{postDate(post.published)}</time><span>{readingMinutes(post)} min read</span></div>
          </header>
          <figure className="blog-post-image">
            <Photo name={post.photo} alt={post.alt} sizes="(max-width: 960px) calc(100vw - 40px), 900px" eager />
            <figcaption>{post.caption}</figcaption>
          </figure>
          <div className="blog-body">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
            <aside className="blog-status" aria-label="Project status"><h2>Current status</h2><p>{post.status}</p></aside>
            <div className="blog-sources"><h2>Project records</h2><ul>{post.sources.map((source) => <li key={source.href}><Link href={source.href}>{source.label}</Link></li>)}</ul></div>
            <div className="blog-related"><h2>More project notes</h2><ul>{POSTS.filter((entry) => entry.slug !== slug).map((entry) => <li key={entry.slug}><Link href={`/blogs/${entry.slug}/`}>{entry.title}</Link></li>)}</ul></div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
