# 12. Nagar: 3D shehar

Browser me chalne wala shehar, jise planner aur architect khol kar jaanch sake. Sab kuch code se banta hai.

## Naap

Taroud, zila Balod, Chhattisgarh. Census 2011: 2,604 log, 571 ghar, 515.66 hectare. Shehar me yahi teen number hain. Sadkon ka naksha asli Taroud ka survey nahi hai, code ka banaya hua hai. Mall, bus adda aur bijli ghar jode gaye hain kyunki ye maange gaye the.

## Naksha kahan se aaya

- Prastara: abaadi 16 khand me, beech se do mukhya raaste, bahar mangalavithi (Manasara, Mayamata).
- Disha: mandir aur talab ishan (uttar-purv) ki taraf, bijli ghar agni kon (dakshin-purv) me, paani ki tanki pashchim me jahan zameen oonchi hai, gande paani ka plant purv me jahan zameen neechi hai.
- Mandir: Brihat Samhita adhyay 56. Oonchai = 2 x chaudai, kati = oonchai ka tihaai, garbhagriha = chaudai ka aadha, dwar = garbha ka chauthai, dwar ki oonchai = 2 x chaudai, 64 pad.

## Kya bana-banaya liya, kya likha

| Hissa | Kahan se |
|---|---|
| 3D | three.js |
| Paani ka dabaav | EPANET 2.2 (epanet-js, wasm). US EPA ka engine |
| Ped ka dhaancha | ez-tree |
| Moodboard ka zoom | d3-zoom |
| Roshni (GI) | Apna C code, wasm me |
| Dhundh, material, log, jaanwar, naksha, label, icon | Apna code |

## 4 GB RAM ka hisaab

Ye naape hue number hain (1280 x 720, bina GPU wale server par, 31 December 2026).

| Cheez | Naapa |
|---|---|
| Triangle ek frame me, parchhai jod kar | 14 se 17 lakh |
| Draw call | 106 se 124 |
| Geometry, GPU par | 103 MB |
| JS heap | 117 MB |
| GI ka wasm hissa | 35 MB |
| Page ka size | nagar 2.9 MB, moodboard 6.1 MB |

Pehle 9 lakh triangle ka lakshya tha, wo poora nahi hua. FPS asli graphics card par naapna baaki hai. Quality "Auto" par apne aap ghatti-badhti hai: pehle resolution, phir parchhai, phir dhundh ke kadam.

## Kaise chalayein

`city/dist/nagar.html` aur `city/dist/moodboard.html` seedha browser me khol lo. Internet nahi chahiye.

| Kaam | Kaise |
|---|---|
| Ghoomna | Drag se khisko, right-drag se ghumao, wheel se paas aao |
| Paidal | Walk dabao, phir W A S D. Phone par gol pad |
| Product utaarna | Product par right-click (phone par dabaye rakho), phir "Download ..." |
| Naksha | Plan dabao. Layers me paani, sewer, naali, bijli, zameen ka upyog |
| Chhat uthana | Ghar chuno, "Lift roof" |
| Manzil jodna | Ghar chuno, Floors me +. Paani aur bijli ka load dobara nikalta hai |
| Paani band karna | Water layer me pipe chuno, valve band karo. EPANET turant hal karta hai |
| CAD me kholna | Drawings me "Plan as DXF for CAD" |

Code badalne par: `cd city && npm install && node build.mjs`. Jaanch: `npm test`. Naksha PNG: `node scripts/export.mjs`, sab `city/naksha/` me jaate hain.

## Kya pakka hai, kya nahi

- Pakka jaancha: 609 ghar me koi ek doosre par nahi chadhta, 5,582 kamron me sab tak raasta hai, sewer har jagah dhalaan par hai, sabse kam paani ka dabaav 14.9 m.
- Mandir ke anupaat doosre darje ke srot se mile. Shikhar ki golai karigar parampara se hai, granth me iska number nahi mila.
- URDPFI aur CPHEEO ke number yaad se liye gaye hain, asli kitaab se milana baaki hai.
- Shlok yaad se likhe hain. Chhapne se pehle Sanskrit jaankar se jaanch karwao.
- Naksha code ka banaya hai, Taroud ka survey nahi.

## Catalogue book and photo shoot

The moodboard has a picture book: a Book button, a Catalogue section and PDF export (119 pages).
It shows the files in `city/photos/` where they exist, and the screenshot with a "photo pending" tag where they do not.
As committed here, no photograph has been made yet.

`city/photo-shoot/` holds 80 reference screenshots, one prompt each (`shots.json`) and the steps (`SHOTS.md`) for making the photographs
in Gemini or ChatGPT from a browser session on the owner's computer. After new photographs arrive: `node build.mjs moodboard`.

