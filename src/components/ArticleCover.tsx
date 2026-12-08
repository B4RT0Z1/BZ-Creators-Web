import { useState } from "react";
import { NotebookText } from "lucide-react";
import { assetUrl } from "@/lib/api";

export function ArticleCover({ image, alt = "" }: { image: string | null; alt?: string }) {
  const [failed, setFailed] = useState(false);
  return <figure className={image && !failed ? "article-cover has-image" : "article-cover"} aria-hidden={!alt || failed}>
    {image && !failed
      ? <img src={assetUrl(image)} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      : <div className="journal-cover-empty"><NotebookText size={40} strokeWidth={1.25} /></div>}
  </figure>;
}
