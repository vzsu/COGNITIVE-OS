# 8. Process

Ab tak planning thi. "Go for it" bolne ke baad ye chalega. Har charan ka ek darwaza hai; darwaza paas hue bina agla charan shuru nahi hota.

## Charan 0. Planning (ho gaya)

Itihas, bhasha, niyam, 55 naam, 64 item, har item ke prompt, process, canvas ka naksha.

## Charan 1. Chalu karne se pehle ki jaanch

1. Aap: Chrome khula, Claude extension juda, gemini.google.com aur chatgpt.com me login.
2. Aap: extension me dono site ko ijaazat.
3. Aap: Chrome ka download folder batao, aur "download se pehle poocho" band rakho.
4. Main: dono site par bachi hui image limit dekhunga. Dono companiyan limit badalti rehti hain.
5. Main: dono jagah ek saadi test image, download, aur file sahi mili ya nahi.

Darwaza: do test image folder me mil gayi aur khul rahi hain.

Ek zaroori baat. Ye session cloud me chalta hai aur aapke computer tak nahi pahunchta. Browser wala hissa ya to Claude Desktop app me aapke computer par chalega, ya phir is session se aapka folder jodna padega. Sabse aasaan: Claude Desktop me yahi repository kholo aur bolo "docs/08-process.md padh kar go for it". Saari jaankari repository me hai, kuch dobara samjhana nahi padega.

## Charan 2. Label

AI ko akshar nahi likhne dena (niyam L1). Har item ka sapaat label pehle HTML se banega, asli font ke saath, aur 2000 px PNG me niklega.

- Naap: `labels/1-01-godhuma.png`
- Label par: Devanagari naam, Roman naam, item kya hai, aur jahan kanoon maange wahan "namoona" wala khaana.
- Jaanch: har akshar catalogue se milaya jaayega.

Is raaste ki jaanch ho chuki hai. Rozha One, Khand aur Tiro Devanagari Sanskrit me क्ष, ङ्क, ञ्ज, र्ध, द्व jaise mushkil akshar is machine par sahi bane.

Darwaza: 64 label bane, har ek khol kar dekha gaya.

## Charan 3. Namoona: sirf 2 item

1-01 GODHUMA biscuit aur 7-01 SARANI gali ka patta. Ek pack hai, ek sadak ki cheez, isliye dono tarah ki dikkat yahin saamne aa jaayegi.

Dono item dono tool me banenge. Phir main aapko dikhaunga aur aap bologe: photo kitni raw chahiye, kaunsa tool behtar hai, label ka andaaz theek hai ya nahi.

Darwaza: aapki haan. Iske bina baaki 62 shuru nahi honge.

## Charan 4. Poora kaam, 8-8 ke jatthe

Har item ke liye:

1. Gemini me nayi chat. Label PNG lagao, Prompt 1 (kareeb se) bhejo.
2. Image poori size me download. Naam badlo.
3. ChatGPT me nayi chat. Wahi label, wahi Prompt 1.
4. Dono ko neeche ki jaanch se guzaro. Jo jeete, usi chat me Prompt 2 (istemal me) bhejo.
5. `data/status.csv` me likho.

Har item ki 3 photo, yaani kam se kam 192 image. Dobara koshish milakar lagbhag 290 maan kar chalo. Kitne din lagenge ye aapke plan ki limit par hai, isliye pehle din ki asli limit dekh kar batunga.

File ke naam: `photos/1-01-godhuma-gemini-1-v1.png`. Matlab item, brand, tool, shot number, koshish.

Har jatthe ke baad 8 item ki ek contact sheet aapko dikhegi, aur kaam commit hoga.

### Har photo ki jaanch

| # | Sawaal | Naa hua to |
|---|---|---|
| 1 | Naam ka har akshar sahi? | Label dobara lagakar edit, ya khaali label ke saath bana kar label yahan chipkao |
| 2 | Kahin aur nakli ya toote akshar? | Us hisse ko dhundhla karne ko bolo |
| 3 | Photo lagti hai, render nahi? | Prompt me daag, dhool aur roshni ko aur saaf likho |
| 4 | Haath, ungliyan, parchhai theek? | Shot 2 bina haath ke |
| 5 | Design ki soch dikh rahi hai (jaise saat seedhi, 1:2:4)? | Sirf wahi baat dobara likh kar edit |
| 6 | Jagah sahi lag rahi hai? | Jagah ki do pakki nishaniyan jodo |
| 7 | Devta, jhanda, Ashok chinh, asli brand? | Photo hatao, dobara banao |
| 8 | Kisi asli vyakti ka chehra? | Photo hatao |

1, 7 aur 8 me fail matlab photo nahi jaayegi, chahe kitni sundar ho.

## Charan 5. Canvas

`09-canvas.md` ke hisaab se. Pehla jattha aate hi canvas ban jaayega, phir har jatthe ke saath bharta jaayega. Aakhir tak intezaar nahi.

## Charan 6. Dena

1. Infinite canvas ka private link.
2. ZIP: saari photo poori size me, saare label, prompt, catalogue, canvas ka offline version.
3. Ek panne ki list: kya bana, kya nahi bana, kyun.
