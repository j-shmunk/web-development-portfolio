# The Mercurial Archive

A MERN catalog of 2026 Nike Mercurial Superfly 11 editions. The archive organizes nine reported pack and signature-edition entries, with cited source links and original, illustrative SVG artwork.

## Features

1. **Advanced catalog search** - Search names, pack names, players, descriptions, and palette labels. Combine search with pack, player, and source-status filters; sort by release/report date or name.
2. **Saved collection and comparison board** - Save favorites and compare up to three editions side by side. Both are stored in the browser and remain available after reload.
3. **Colorway Studio** - Change three palette colors, preview a custom boot illustration, and save/delete named concepts in browser storage.
4. **Loading and error states** - The client shows loading feedback, API error details with retry, and an explicit notice if browser storage cannot be written.

The server validates query inputs and performs the catalog search, filters, and sort against MongoDB. User favorites, comparisons, and custom concepts are intentionally local to the browser.

## Run locally

Requirements: Node.js, npm, and MongoDB.

1. Start MongoDB. Optionally create `server/.env` with:

   ```env
   MONGO_URI=mongodb://localhost:27017/superfly11
   PORT=5001
   ```

2. In `server`, install dependencies and seed the catalog:

   ```powershell
   npm ci
   npm run seed
   npm run dev
   ```

3. In a separate terminal, install and start the client:

   ```powershell
   npm ci
   npm run dev
   ```

   Open the Vite URL printed in the terminal. Vite proxies `/api` requests to the Express server on port 5001.

## Catalog scope and sources

The records are edition/pack-level, not a SKU-by-SKU inventory of every boot tier, surface, or regional retail listing. Public reporting does not establish a definitive complete SKU list. Two entries remain labeled **Reported** because the cited coverage does not confirm a Superfly 11 retail release. The other entries are marked **Released** based on the cited coverage. The dates for reported items are the first-report dates, not confirmed launch dates.

Swatches are editorial visual interpretations for browsing and are **not official Nike color codes**. The app uses original SVG illustrations, not Nike product photos. Source links are Google News article redirects to the publications below.

| Edition | Status | Source |
| --- | --- | --- |
| Shadow Pack | Released | [Footy Headlines - Nike 2026 Shadow Pack Released](https://news.google.com/rss/articles/CBMic0FVX3lxTFAwY3BCSFhMazc1a0g5a3kyQVc0T3dfeTlRVW44ZkJZd3ZhdVFsOGplUHpOTzlBZ2FFdXJhWmdQSmRJWnJDbndnbDNpN0FyRnJqNHhCQkpEeXVHYWZDX1dhX0xTV2lsVEh2NjYwWlBuczVWOGM?oc=5) |
| Black / Green Superfly 11 | Reported | [Footy Headlines - Black/Green Superfly 11 Spotted](https://news.google.com/rss/articles/CBMioAFBVV95cUxPQjRDMWMtWVRSdG9kZnd4NWFvd0pLVjZnTWhCUFJrLWhVMWtOd0I1M3lTUDRrejdHaVZiNnM1VkFaQkx6RGZzamgtQ1pfVTlMNUVlTWM5b0FsRy0tT20wR2Y1ZHpVV21aNUptWlA5amF1X2RoU2dVYXE1MEJ1aWFFRDU0aWdLcEdGUHlUaHl6NDRtb015UTZDaUd2RFRsY2Et?oc=5) |
| CR7 Gold Scorpion | Released | [House of Heat - CR7 Limited Superfly 11](https://news.google.com/rss/articles/CBMilAFBVV95cUxON3lzTjRlOHg2TWtPZlUyWWZoNnk3a1VSTWhVaWZ2X2pZXzV2VjUxQUFyX2N4VkdxRWYxdk5pOWJrZDlkWGZ4WWt0cU9aV1BPeXB6TUx1QkswZkF1Q0tiTWNfMUY2V3RnMEswMHJZSElmOTlsUnBmbm14end4Tzkwekw3dHJTV1pyWVRxWXhMem8xU1N3?oc=5) |
| Breakout Pink Pack | Reported | [House of Heat - Pink Breakout Pack](https://news.google.com/rss/articles/CBMijgFBVV95cUxQX1UyajZrcnRCeU8tVEJ3OFhhcDRtR0RGTTVMSExjbXBGNlB3NHVoU05reVhpeWdmekJwRHpfVmZNOUgxSlBTdGhEZi00blh1Z0pHbHNTVV9fVlNsdTNFR1BIN2c1ZzJwNVdiclVaTWhVdzI5Z0phS3ozdWVoejdtNzE1aWMwUjBTRFZBTktR?oc=5) |
| Mbappe Golden Boot | Released | [Sole Retriever - Mbappe Golden Boot Superfly 11](https://news.google.com/rss/articles/CBMizAFBVV95cUxNUVZpSjJaeGRFSjFVaWxEMlNpMTY0VWgxUl9UMFdqTVM3dWx3WWhZUjBLZzVnLWtWLTdKZHFkZEhiRUZVVnhSSzQ4QmwtOEt3WkYtRm5TQVluRW1sa3hxYjZIb085MHA3aWpDM2NXd2M4clBMdUZ5WWxITWp6T2ZxMVBTLXFWQzRpYXlnMnJzZ0NyWGMyRmVsd0RVY19fU2NtdG1JRHRsS2F4OWNrS01raENIZkxOSV9wZzlIdWdvSGdnTzh4TDNOUzQ5Y3U?oc=5) |
| Break 'Em Pack | Released | [House of Heat - Break 'Em Pack](https://news.google.com/rss/articles/CBMib0FVX3lxTFAtWDBIVmdNZXYydVYxcWZHRWVMbHlTUnMtM3NxZmU0X2o2QU40Nk9obDBDV1Zubk9aSmpHTVNpMmZUMUo4azZpN1BWanpiQldHSlh6X3RCMTFFd3dXSW16cDNtdmtNZVZUZHdEYlRaRQ?oc=5) |
| Sam Kerr Signature | Released | [SoccerBible - Sam Kerr Signature Superfly](https://news.google.com/rss/articles/CBMivwFBVV95cUxPWjFQaFlwZExZLTBJLXVGNW9wTS0wQnh5WVZrUmdaVGl0UWE4YWVWLTR2WXYxcXVuTHJIUHNLbGNwVzFfUjI2cmdjX1VjRUU1ZHVRbFNZSUNfRXdzX1hjNUE5QzV0Y3kzMGwyclNBYklXeDluYlloLVl3SjFEV0Nxc2xsMDQ3VFJ0elVDN21zWlFWM2hlbklpc0Q0eGd1Q05felRBblp6UHcwVnI5NlFMMWhmRXliNmdmdzNJYmE2QQ?oc=5) |
| Bright Lights Pack | Released | [SoccerBible - Bright Lights Pack](https://news.google.com/rss/articles/CBMixwFBVV95cUxOWDBteXJ2N3Vyd1dPSHhGMEdhb2VMTE5jaDZoWTBRUi1yanliV0RDOWFuNUM1ckdzTTJkaFltaVVJQ0dHbkVYVkM5T2lidTE5VVB4Y0prYzN3N3paVE1KUkJnMGM4eExieS0wTjR2VnQ4dDJkYW9QenNpT1gyS3cyTHhpS1dBS0puRlgxYm1qZG84NUpKTFlueUl4cGlEUW84My0yZE9XX3VBVG80SEtSNzlkTW0yTFp3MkNEbHE0dzhTaWt0dFU0?oc=5) |
| Mambacurial | Released | [Sole Retriever - Mambacurial Superfly 11](https://news.google.com/rss/articles/CBMiqwFBVV95cUxQUndnd3M2aEg0cUdwb2JoRUpDRGZxNVdIZENPbTNxNlRUd0NrbHZnbjktWjZaYnJMaERpczV3dG5KY2tjMkV2UENiNVg2NVREQmFMUHZQSHhyLTZxeGV5SUROWEk2NzFpcFJQdGU0YjQ5YjUzNnFaX0owejFseXpFeWkzenR3b1Z1ckZkTDZCSWFsT1BfVnp4d1RxYUtaWm93Vm9FOHpuRExGbkU?oc=5) |

## Screenshots

- [Catalog and filters](screenshots/catalog.png)
- [Comparison board](screenshots/compare-board.png)
- [Colorway Studio](screenshots/color-studio.png)
