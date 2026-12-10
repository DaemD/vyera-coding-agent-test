import Image from "next/image";
import { posts } from "@/lib/content";
import post1 from "@/public/images/blog/post-1.jpg";
import post2 from "@/public/images/blog/post-2.jpg";
import post3 from "@/public/images/blog/post-3.jpg";

const postImages = {
  "/images/blog/post-1.jpg": post1,
  "/images/blog/post-2.jpg": post2,
  "/images/blog/post-3.jpg": post3,
} as const;

export function BlogPreview() {
  return (
    <section className="section">
      <h2>From the blog</h2>
      <div className="posts">
        {posts.map((p) => (
          <a key={p.title} href={p.href} className="post">
            <Image
              src={postImages[p.img as keyof typeof postImages]}
              alt=""
              sizes="(max-width: 700px) 172px, 353px"
              style={{ height: "auto" }}
            />
            <span className="muted">{p.date}</span>
            <h3>{p.title}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
