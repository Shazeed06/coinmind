// Listings link only indexable posts. Noindexed posts stay reachable at their URL.
import { indexablePosts } from "@/lib/data";
import { resolveCoverImageUrl } from "@/components/CoverArt";
import { breadcrumb, collectionPage, graph } from "@/lib/ld";
import { BLOG } from "@/lib/seo";
import BlogIndex from "./BlogIndex";

const POSTS = indexablePosts.map((p) => ({
  slug: p.slug,
  title: p.title,
  excerpt: p.excerpt,
  category: p.category,
  readMinutes: p.readMinutes,
  cover: resolveCoverImageUrl(p.slug, p.category, p.art.variant),
}));

const jsonLd = graph([
  collectionPage(
    "Personal finance guides for India",
    String(BLOG.description),
    POSTS.slice(0, 20).map((p) => ({ name: p.title, url: `/blog/${p.slug}` })),
    "/blog",
  ),
  breadcrumb([
    { name: "Home", path: "/" },
    { name: "Guides", path: "/blog" },
  ]),
]);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BlogIndex posts={POSTS} />
    </>
  );
}
