import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="ko">
      <Head>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content="PawMart is your one-stop online pet shop in Korea. Discover a wide range of pet food, accessories, toys, and adoptable pets — all in one place. Shop smart, care better."
        />
        <meta
          name="keywords"
          content="pet shop, dog, cat, pet food, pet accessories, 반려동물, 펫샵, 애완동물"
        />
        <meta name="author" content="PawMart" />
        <link rel="icon" href="/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
