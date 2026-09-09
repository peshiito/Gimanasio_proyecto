import { useParams, Link, Navigate } from "react-router-dom";
import Reveal from "../components/ui/Reveal";
import { blog } from "../content/siteContent";
import "./BlogPost.css";

export default function BlogPost() {
  const { slug } = useParams();
  const post = blog.posts.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/blog" replace />;

  return (
    <article className="section">
      <div className="container blog-post">
        <Link to="/blog" className="eyebrow">
          ← Blog
        </Link>
        <span className="badge" style={{ marginTop: "1rem" }}>
          {post.category}
        </span>
        <h1 className="blog-post__title">{post.title}</h1>
        <span className="mono blog-post__meta">{post.readTime} de lectura</span>

        <div className="blog-post__body">
          {post.body.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
