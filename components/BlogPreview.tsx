import Image from "next/image";
import { posts } from "@/lib/content";

export function BlogPreview() {
  return (
    <section className="section">
      <h2>From the blog</h2>
      <div className="posts">
        {posts.map((p) => (
          <a key={p.title} href={p.href} className="post">
            <Image
              src={p.img}
              alt=""
              sizes="(max-width: 700px) calc((100vw - 68px) / 2), (max-width: 1148px) calc((100vw - 88px) / 3), 353px"
            />
            <span className="muted">{p.date}</span>
            <h3>{p.title}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
