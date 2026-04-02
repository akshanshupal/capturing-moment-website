import { notFound } from "next/navigation";
import Home from "@/components/Home/Home";
import About from "@/components/About/About";
import BlogList from "@/components/Blog/BlogList";
import BlogDetail from "@/components/Blog/BlogDetail";
import Contact from "@/components/Contact/Contact";
import Gallery from "@/components/Gallery/Gallery";
import Packages from "@/components/Packages/Packages";
import Services from "@/components/Services/Services";

// Example dynamic data fetch
async function getPageData(slug) {
  const url = slug?.length ? slug.join("/") : "home";

  const res = await fetchAPI(`/your-endpoint`, { cache: "no-store" });

  if (!res.ok) return null;

  return res.json();
}

const componentMap = {
  home: Home,
  about: About,
  blog: BlogList,
  contact: Contact,
  gallery: Gallery,
  packages: Packages,
  services: Services,
  blogDetail: BlogDetail,
};

export default async function DynamicPage({ params }) {
  const slug = params.slug || [];

  const pageData = await getPageData(slug);

  if (!pageData) return notFound();

  const Component = componentMap[pageData.type];

  if (!Component) return notFound();

  return <Component data={pageData.data} />;
}