import Link from "next/link";
import Photo from "@/components/Photo";
import { POSTS, postDate, readingMinutes } from "@/data/posts";

export default function Blogs({ standalone = false }: { standalone?: boolean }) {
  return (
    <section id="blogs" className="blog-list-section" aria-labelledby="blogs-h">
      <div className="sec-head">
        <div className="label">Project notes</div>
        <div>
          <h2 id="blogs-h">{standalone ? "Recent posts" : "Blogs from my workbench"}</h2>
          <p className="sec-sub">Design choices, bench findings and the work still ahead.</p>
        </div>
      </div>
      <div className="blog-list">
        {POSTS.map((post) => (
          <article className="blog-card" key={post.slug}>
            <Link className="blog-card-image" href={`/blogs/${post.slug}/`} tabIndex={-1} aria-hidden="true">
              <Photo name={post.photo} alt="" sizes="(max-width: 600px) calc(100vw - 40px), 260px" />
            </Link>
            <div className="blog-card-copy">
              <span className="blog-category">{post.category}</span>
              <h3><Link href={`/blogs/${post.slug}/`}>{post.title}</Link></h3>
              <p>{post.description}</p>
              <div className="blog-meta"><time dateTime={post.published}>{postDate(post.published)}</time><span>{readingMinutes(post)} min read</span></div>
            </div>
          </article>
        ))}
      </div>
      {!standalone && <Link className="btn blog-all" href="/blogs/">View all blogs</Link>}
    </section>
  );
}
