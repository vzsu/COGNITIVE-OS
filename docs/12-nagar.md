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
| Icon | Lucide |
| Roshni (GI) | Apna C code, wasm me |
| Dhundh, material, log, jaanwar, naksha, label | Apna code |

## 4 GB RAM ka budget

| Cheez | Hadd |
|---|---|
| Triangle ek frame me | 9 lakh |
| Draw call | 180 |
| GPU texture | 120 MB |
| JS heap | 250 MB |

Quality apne aap ghatti-badhti hai: pehle resolution, phir parchhai, phir dhundh ke kadam.
