import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ArticleCover } from "@/components/ArticleCover";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommentsSection from "@/components/CommentsSection";
import { postsApi, type Post } from "@/lib/api";
import { setArticleSeo } from "@/lib/article-seo";

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setPost(null);
    if (!slug) { setLoading(false); return; }
    void postsApi.getPublic(slug).then(data => { if (active) setPost(data); })
      .catch(() => { if (active) setPost(null); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [slug]);

  useEffect(() => post ? setArticleSeo(post) : undefined, [post]);

  const date = post?.published_at || post?.created_at;
  const backLink = <a className="portfolio-secondary" href="/blog"><ArrowLeft size={17} /> Volver a la bitácora</a>;

  return <div className="lab-page portfolio-page portfolio-route">
    <Navbar />
    <main id="main-content" className="portfolio-route-main publication-page">
      {loading ? <div className="lab-shell publication-content"><p className="publication-state" role="status">Cargando artículo…</p></div> :
        !post ? <div className="lab-shell publication-content"><div className="publication-state">
          <h1>Artículo no encontrado</h1>
          {backLink}
        </div></div> : <>
          <article>
            <header className="publication-hero journal-article-hero">
              <div className="journal-reading">
                {backLink}
                <h1>{post.title}</h1>
                <time className="journal-date" dateTime={date}>Publicado el {new Date(date).toLocaleDateString()}</time>
              </div>
            </header>
            <div className="journal-reading journal-article-body bz-article">
              {post.image_url && <ArticleCover key={post.image_url} image={post.image_url} alt={`Portada de ${post.title}`} />}
              <div className="bz-article-content" dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>
          </article>
          <div className="journal-comments"><div className="journal-reading"><CommentsSection postId={post.id} /></div></div>
        </>}
    </main>
    <Footer />
  </div>;
}
