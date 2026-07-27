export const siteConfig = {
  name: "Meehoa",
  instagram: "https://www.instagram.com/meehoasg/",
  zaloUrl: process.env.NEXT_PUBLIC_ZALO_URL ?? "https://zalo.me/meehoasg",
  messengerUrl: process.env.NEXT_PUBLIC_MESSENGER_URL ?? "https://m.me/meehoasg",
  hotline: process.env.NEXT_PUBLIC_HOTLINE ?? "090 000 0000",
  hotlineHref: `tel:${(process.env.NEXT_PUBLIC_HOTLINE ?? "0900000000").replace(/\s/g, "")}`,
};
