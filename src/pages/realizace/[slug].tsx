import type { GetStaticPaths, GetStaticProps } from "next";
import PortfolioDetailPage from "../../app/pages/PortfolioDetailPage";
import {
  PORTFOLIO_PROJECT_SLUGS,
  getPortfolioProjectBySlug,
} from "../../app/data/portfolioProjects";

export default function PortfolioDetailNextPage({ slug }: { slug: string }) {
  // Data se vybírají až při vykreslení, aby odpovídala jazyku stránky.
  return <PortfolioDetailPage project={getPortfolioProjectBySlug(slug)!} />;
}

export const getStaticPaths: GetStaticPaths = async ({ locales = [] }) => {
  return {
    paths: locales.flatMap((locale) => PORTFOLIO_PROJECT_SLUGS.map((slug) => ({ params: { slug }, locale }))),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async (context) => {
  const slug = context.params?.slug;
  const resolvedSlug = Array.isArray(slug) ? slug[0] : slug;
  const project = resolvedSlug ? getPortfolioProjectBySlug(resolvedSlug) : null;

  if (!project) {
    return { notFound: true };
  }

  return { props: { slug: project.slug } };
};
