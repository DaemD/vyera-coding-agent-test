import { posts } from "@/lib/content";

export function BlogPreview() {
  return (
    <section className="section">
      <h2>From the blog</h2>
      <div className="posts">
        {posts.map((p) => (
          <a key={p.title} href={p.href} className="post">
            <img src={p.img} alt="" />
            <span className="muted">{p.date}</span>
            <h3>{p.title}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
