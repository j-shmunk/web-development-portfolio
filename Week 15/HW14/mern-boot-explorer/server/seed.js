import mongoose from "mongoose";
import dotenv from "dotenv";
import Colorway from "./models/colorway.js";

dotenv.config();

const articleUrl = (id) => `https://news.google.com/rss/articles/${id}?oc=5`;

const colorways = [
  {
    slug: "shadow-pack",
    name: "Shadow Pack",
    pack: "Shadow Pack",
    date: "2026-06-23",
    status: "Released",
    colors: [
      { label: "Black", hex: "#171A1D" },
      { label: "Charcoal", hex: "#454A4D" },
      { label: "Volt", hex: "#C9E73B" },
    ],
    description: "A stealthy, low-contrast entry from Nike's 2026 Shadow pack.",
    sourceName: "Footy Headlines - Nike 2026 Shadow Pack Released",
    sourceUrl: articleUrl("CBMic0FVX3lxTFAwY3BCSFhMazc1a0g5a3kyQVc0T3dfeTlRVW44ZkJZd3ZhdVFsOGplUHpOTzlBZ2FFdXJhWmdQSmRJWnJDbndnbDNpN0FyRnJqNHhCQkpEeXVHYWZDX1dhX0xTV2lsVEh2NjYwWlBuczVWOGM"),
  },
  {
    slug: "black-green-superfly",
    name: "Black / Green Superfly 11",
    pack: "Next-Gen Launch",
    date: "2026-06-19",
    status: "Reported",
    colors: [
      { label: "Black", hex: "#15191B" },
      { label: "Green", hex: "#83C438" },
      { label: "White", hex: "#EEEDE5" },
    ],
    description: "A black-and-green Superfly 11 colorway reported in June; not confirmed as a retail release.",
    sourceName: "Footy Headlines - Black/Green Superfly 11 Spotted",
    sourceUrl: articleUrl("CBMioAFBVV95cUxPQjRDMWMtWVRSdG9kZnd4NWFvd0pLVjZnTWhCUFJrLWhVMWtOd0I1M3lTUDRrejdHaVZiNnM1VkFaQkx6RGZzamgtQ1pfVTlMNUVlTWM5b0FsRy0tT20wR2Y1ZHpVV21aNUptWlA5amF1X2RoU2dVYXE1MEJ1aWFFRDU0aWdLcEdGUHlUaHl6NDRtb015UTZDaUd2RFRsY2Et"),
  },
  {
    slug: "cr7-gold-scorpion",
    name: "CR7 Gold Scorpion",
    pack: "Gold Scorpion",
    athlete: "Cristiano Ronaldo",
    date: "2026-06-27",
    status: "Released",
    colors: [
      { label: "Black", hex: "#202124" },
      { label: "Metallic gold", hex: "#C8A351" },
      { label: "Ivory", hex: "#EAE5D8" },
    ],
    description: "A limited Cristiano Ronaldo edition tied to his World Cup scoring streak.",
    sourceName: "House of Heat - CR7 Limited Superfly 11",
    sourceUrl: articleUrl("CBMilAFBVV95cUxON3lzTjRlOHg2TWtPZlUyWWZoNnk3a1VSTWhVaWZ2X2pZXzV2VjUxQUFyX2N4VkdxRWYxdk5pOWJrZDlkWGZ4WWt0cU9aV1BPeXB6TUx1QkswZkF1Q0tiTWNfMUY2V3RnMEswMHJZSElmOTlsUnBmbm14end4Tzkwekw3dHJTV1pyWVRxWXhMem8xU1N3"),
  },
  {
    slug: "breakout-pink-pack",
    name: "Breakout Pink Pack",
    pack: "Breakout",
    date: "2026-06-01",
    status: "Reported",
    colors: [
      { label: "Pink", hex: "#F04483" },
      { label: "Pale pink", hex: "#F4AFBE" },
      { label: "Purple", hex: "#792D76" },
    ],
    description: "A pink World Cup pack reported ahead of the tournament; Superfly-specific retail availability is unconfirmed.",
    sourceName: "House of Heat - Pink Breakout Pack",
    sourceUrl: articleUrl("CBMijgFBVV95cUxQX1UyajZrcnRCeU8tVEJ3OFhhcDRtR0RGTTVMSExjbXBGNlB3NHVoU05reVhpeWdmekJwRHpfVmZNOUgxSlBTdGhEZi00blh1Z0pHbHNTVV9fVlNsdTNFR1BIN2c1ZzJwNVdiclVaTWhVdzI5Z0phS3ozdWVoejdtNzE1aWMwUjBTRFZBTktR"),
  },
  {
    slug: "mbappe-golden-boot",
    name: "Mbappe Golden Boot",
    pack: "Golden Boot",
    athlete: "Kylian Mbappe",
    date: "2026-07-20",
    status: "Released",
    colors: [
      { label: "Gold", hex: "#E1BC4E" },
      { label: "White", hex: "#F2F0E7" },
      { label: "Red", hex: "#C94C43" },
    ],
    description: "A special Superfly 11 edition celebrating Mbappe's World Cup Golden Boot.",
    sourceName: "Sole Retriever - Mbappe Golden Boot Superfly 11",
    sourceUrl: articleUrl("CBMizAFBVV95cUxNUVZpSjJaeGRFSjFVaWxEMlNpMTY0VWgxUl9UMFdqTVM3dWx3WWhZUjBLZzVnLWtWLTdKZHFkZEhiRUZVVnhSSzQ4QmwtOEt3WkYtRm5TQVluRW1sa3hxYjZIb085MHA3aWpDM2NXd2M4clBMdUZ5WWxITWp6T2ZxMVBTLXFWQzRpYXlnMnJzZ0NyWGMyRmVsd0RVY19fU2NtdG1JRHRsS2F4OWNrS01raENIZkxOSV9wZzlIdWdvSGdnTzh4TDNOUzQ5Y3U"),
  },
  {
    slug: "break-em-pack",
    name: "Break 'Em Pack",
    pack: "Break 'Em",
    date: "2026-07-23",
    status: "Released",
    colors: [
      { label: "Bright crimson", hex: "#E84231" },
      { label: "Cream", hex: "#F0E6D1" },
      { label: "Black", hex: "#202329" },
    ],
    description: "A high-visibility pack led by Bright Crimson, released for the 2026-27 season.",
    sourceName: "House of Heat - Break 'Em Pack",
    sourceUrl: articleUrl("CBMib0FVX3lxTFAtWDBIVmdNZXYydVYxcWZHRWVMbHlTUnMtM3NxZmU0X2o2QU40Nk9obDBDV1Zubk9aSmpHTVNpMmZUMUo4azZpN1BWanpiQldHSlh6X3RCMTFFd3dXSW16cDNtdmtNZVZUZHdEYlRaRQ"),
  },
  {
    slug: "sam-kerr-signature",
    name: "Sam Kerr Signature",
    pack: "Signature Edition",
    athlete: "Sam Kerr",
    date: "2026-09-21",
    status: "Released",
    colors: [
      { label: "Green", hex: "#55A889" },
      { label: "Fuchsia", hex: "#E5418A" },
      { label: "White", hex: "#E9EEE6" },
    ],
    description: "Sam Kerr's second signature Mercurial Superfly, released in September 2026.",
    sourceName: "SoccerBible - Sam Kerr Signature Superfly",
    sourceUrl: articleUrl("CBMivwFBVV95cUxPWjFQaFlwZExZLTBJLXVGNW9wTS0wQnh5WVZrUmdaVGl0UWE4YWVWLTR2WXYxcXVuTHJIUHNLbGNwVzFfUjI2cmdjX1VjRUU1ZHVRbFNZSUNfRXdzX1hjNUE5QzV0Y3kzMGwyclNBYklXeDluYlloLVl3SjFEV0Nxc2xsMDQ3VFJ0elVDN21zWlFWM2hlbklpc0Q0eGd1Q05felRBblp6UHcwVnI5NlFMMWhmRXliNmdmdzNJYmE2QQ"),
  },
  {
    slug: "bright-lights-pack",
    name: "Bright Lights Pack",
    pack: "Bright Lights",
    date: "2026-10-01",
    status: "Released",
    colors: [
      { label: "White", hex: "#F1F1E9" },
      { label: "Silver", hex: "#AEB2B0" },
      { label: "Black", hex: "#25282B" },
    ],
    description: "A mostly white 2026-27 pack, introduced as a clean, high-contrast look.",
    sourceName: "SoccerBible - Bright Lights Pack",
    sourceUrl: articleUrl("CBMixwFBVV95cUxOWDBteXJ2N3Vyd1dPSHhGMEdhb2VMTE5jaDZoWTBRUi1yanliV0RDOWFuNUM1ckdzTTJkaFltaVVJQ0dHbkVYVkM5T2lidTE5VVB4Y0prYzN3N3paVE1KUkJnMGM4eExieS0wTjR2VnQ4dDJkYW9QenNpT1gyS3cyTHhpS1dBS0puRlgxYm1qZG84NUpKTFlueUl4cGlEUW84My0yZE9XX3VBVG80SEtSNzlkTW0yTFp3MkNEbHE0dzhTaWt0dFU0"),
  },
  {
    slug: "mambacurial",
    name: "Mambacurial",
    pack: "Mambacurial",
    athlete: "Kobe Bryant tribute",
    date: "2026-11-04",
    status: "Released",
    colors: [
      { label: "Pink", hex: "#DA4E9B" },
      { label: "Black", hex: "#1E2025" },
      { label: "Volt", hex: "#BEE449" },
    ],
    description: "A Kobe Bryant-inspired Mambacurial Superfly release that arrived for the holidays.",
    sourceName: "Sole Retriever - Mambacurial Superfly 11",
    sourceUrl: articleUrl("CBMiqwFBVV95cUxQUndnd3M2aEg0cUdwb2JoRUpDRGZxNVdIZENPbTNxNlRUd0NrbHZnbjktWjZaYnJMaERpczV3dG5KY2tjMkV2UENiNVg2NVREQmFMUHZQSHhyLTZxeGV5SUROWEk2NzFpcFJQdGU0YjQ5YjUzNnFaX0owejFseXpFeWkzenR3b1Z1ckZkTDZCSWFsT1BfVnp4d1RxYUtaWm93Vm9FOHpuRExGbkU"),
  },
];

try {
  await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/superfly11");
  await Colorway.bulkWrite(
    colorways.map((colorway) => ({
      updateOne: {
        filter: { slug: colorway.slug },
        update: { $set: colorway },
        upsert: true,
      },
    })),
  );
  console.log(`Seeded or updated ${colorways.length} colorway editions.`);
} catch (error) {
  console.error("Could not seed the colorway catalog:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
