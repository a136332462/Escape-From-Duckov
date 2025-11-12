import { SiteConfig } from "@/types/siteConfig";

export const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.escapefromduckov.io";

const GITHUB_URL = 'https://github.com/a136332462/Escape-From-Duckov'
// const TWITTER_URL = ''
// const BSKY_URL = ''
// const DISCORD_URL = process.env.NEXT_PUBLIC_DISCORD_INVITE_URL
const EMAIL_URL = 'mailto:support@escapefromduckov.io'

export const siteConfig: SiteConfig = {
  name: "Escape From Duckov Wiki",
  url: BASE_URL,
  authors: [
    {
      name: "Escape From Duckov",
      url: "https://www.escapefromduckov.io",
    }
  ],
  creator: '@Escape From Duckov',
  socialLinks: {
    github: GITHUB_URL,
    // bluesky: BSKY_URL,
    // twitter: TWITTER_URL,
    // discord: DISCORD_URL,
    email: EMAIL_URL,
  },
  themeColors: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
  defaultNextTheme: 'light', // next-theme option: system | dark | light
  icons: {
    icon: "/favicon.ico",
    shortcut: "/logo.png",
    apple: "/logo.png", // apple-touch-icon.png
  },
}
