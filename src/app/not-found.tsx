import Link from "next/link";

// Vangnet voor URL's buiten een taalsegment. Zonder root-layout moet deze
// pagina zelf <html> en <body> renderen.
export default function RootNotFound() {
  return (
    <html lang="nl">
      <body>
        <Link href="/nl/">GeoMappr</Link>
      </body>
    </html>
  );
}
