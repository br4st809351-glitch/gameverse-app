import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="description" content="GAMEVERSE - One App, Unlimited Games. Play hundreds of amazing games: Action, Racing, Puzzle, Multiplayer, Sports, and more!" />
        <meta name="keywords" content="games, gaming, arcade, multiplayer, action games, racing games, puzzle games" />
        <meta name="theme-color" content="#0A0E27" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Inter:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
      </Head>
      <body className="bg-gaming-black text-white font-gaming overflow-x-hidden">
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
