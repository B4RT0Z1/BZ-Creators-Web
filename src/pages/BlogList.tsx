import { useEffect, useState } from "react";
import { ArrowUpRight, NotebookText } from "lucide-react";
import { ArticleCover } from "@/components/ArticleCover";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PublicationHero from "@/components/PublicationHero";
import { postsApi, type Post } from "@/lib/api";

function textExcerpt(post: Post) {
  if (post.meta_description?.trim()) return post.meta_description.trim();
  const container = document.createElement("div");
  container.innerHTML = post.content;
  const text = (container.textContent || "").replace(/\s+/g, " ").trim();
  return text.length > 150 ? `${text.slice(0, 150)}…` : text;
}

function ArticleCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const date = post.published_at || post.created_at;
  const Title = featured ? "h2" : "h3";
  return <article className={featured ? "journal-card journal-feature" : "journal-card"}>
    <a className="journal-card-link" href={`/blog/${post.slug}`} aria-labelledby={`journal-title-${post.id}`}>
      <ArticleCover image={post.image_url} />
      <div className="journal-card-copy">
        {featured && <p className="portfolio-kicker">Última publicación</p>}
        <time className="journal-date" dateTime={date}>{new Date(date).toLocaleDateString()}</time>
        <Title id={`journal-title-${post.id}`}>{post.title}</Title>
        <p className="journal-excerpt">{textExcerpt(post)}</p>
        <span className="journal-read">Leer artículo <ArrowUpRight size={16} /></span>
      </div>
    </a>
  </article>;
}

export default function BlogList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Bitácora | BZ Creators";
    return () => { document.title = previousTitle; };
  }, []);

  useEffect(() => {
    let active = true;
    void postsApi.listPublic().then(data => {
      if (active) { setPosts(data); setStatus("ready"); }
    }).catch(() => { if (active) setStatus("error"); });
    return () => { active = false; };
  }, [attempt]);

  const [latest, ...archive] = posts;

  return <div className="lab-page portfolio-page portfolio-route">
    <Navbar />
    <main id="main-content" className="portfolio-route-main publication-page">
      <PublicationHero label={<><NotebookText size={16} /> Publicaciones de BZ Creators</>}
        title={<>Bitácora<br /><em>del laboratorio.</em></>}
        description="Notas sobre inteligencia artificial, ingeniería y los productos que estamos construyendo." />
      <div className="lab-shell publication-content">
        {status === "loading" ? <p className="publication-state" role="status">Cargando artículos…</p> :
          status === "error" ? <div className="publication-state" role="status">
            <p>No pudimos cargar los artículos.</p>
            <button type="button" className="portfolio-secondary" onClick={() => { setStatus("loading"); setAttempt(value => value + 1); }}>Volver a intentar</button>
          </div> : latest ? <>
            <ArticleCard post={latest} featured />
            {archive.length > 0 && <section className="journal-archive" aria-labelledby="journal-archive-title">
              <h2 id="journal-archive-title">Más artículos</h2>
              <div className="journal-grid">{archive.map(post => <ArticleCard key={post.id} post={post} />)}</div>
            </section>}
          </> : <p className="publication-state">Pronto publicaremos nuevos artículos.</p>}
      </div>
    </main>
    <Footer />
  </div>;
}
