import { Link } from "react-router-dom";
import Reveal from "../components/ui/Reveal";
import { blog } from "../content/siteContent";
import { ArrowRightIcon } from "../components/icons/Icons";

export default function Blog() {
  return (
    <>
      <header className="page-hero container">
        <span className="eyebrow">{blog.eyebrow}</span>
        <h1>{blog.title}</h1>
      </header>

      <section className="section">
        <div className="container grid grid-2">
          {blog.posts.map((post, i) => (
            <Reveal as="div" delay={i * 70} key={post.slug}>
              <Link to={`/blog/${post.slug}`} className="card">
                <span className="badge">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="link-arrow">
                  {post.readTime} de lectura <ArrowRightIcon size={16} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
