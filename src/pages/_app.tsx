import type { AppProps } from "next/app";
import LegacyLayout from "../app/components/layout/Layout";
import NextSeoHead from "../next/NextSeoHead";
import { setLocale } from "../i18n";
import "../styles/index.css";

export default function App({ Component, pageProps, router }: AppProps) {
  setLocale(router.locale);
  // Po přepnutí jazyka se stránka sestaví znovu, aby nezůstal starý text ve stavu komponent.
  return (
    <>
      <NextSeoHead />
      <LegacyLayout key={router.locale}>
        <Component {...pageProps} />
      </LegacyLayout>
    </>
  );
}
