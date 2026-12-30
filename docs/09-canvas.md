# 9. Infinite canvas

Apple ke Freeform jaisa: ek khula maidan jisme sab kuch ek saath rakha hai. Ungli se khisko, chutki se zoom karo. Koi page nahi, koi menu dhoondhna nahi. Apple ka icon, naam ya koi asset istemal nahi hoga, sirf wo aaraam.

## Kya dikhega

- Zameen: chuna rang par halke bindu, pulli kolam ki tarah. Zoom karne par bindu ka grid saath me barha-ghata hai.
- 8 ilaake, ek samooh ka ek. Beech me poore project ka naam.
- Har ilaake me 8 item. Har item ka ek jhund: label, 3 photo, naam ka matlab, ek line ki soch.
- Door se sirf rang aur bade akshar. Paas aane par photo. Aur paas aane par poori jaankari aur prompt.

## Kya kar sakte ho

| Kaam | Phone | Computer |
|---|---|---|
| Khiskana | Ek ungli | Drag ya trackpad |
| Zoom | Chutki | Ctrl + scroll, ya + aur - |
| Photo badi karna | Tap | Click |
| Item dhoondhna | Upar search | / dabao |
| Poora canvas dekhna | Kone ka button | 0 dabao |
| Gemini aur ChatGPT ko saath me dekhna | Photo khol kar swipe | Teer ke button |

Search Devanagari, Roman aur item ke naam, teeno se chalegi.

## Technical

- Ek HTML page, CSS transform se pan aur zoom. Koi framework nahi, koi login nahi.
- Har photo teen size me: 400 px (40 KB tak), 1200 px (350 KB tak), aur original sirf ZIP me. 192 photo ka bojh isse 75 MB ke aas-paas rahega, aur ek baar me sirf wahi load hoga jo screen par hai.
- Screen se bahar ki photo hata di jaayegi, isliye phone garam nahi hoga.
- Font page ke saath hi jaayenge.
- `prefers-reduced-motion` chalu ho to fisalna band. Keyboard se poora chalega. Har photo ka alt text catalogue se.

## Paas hone ki shartein

1. 390 px ke phone aur 1440 px ke laptop par, Chromium me khol kar screenshot se jaancha gaya.
2. Saare 64 item search se milte hain aur camera sahi jagah jaata hai.
3. Khiskate waqt kaam atakta nahi: sabse lamba atkaav 50 ms se kam.
4. Internet band karke ZIP wala version khulta hai.
5. Har photo par tool ka naam aur "AI visualisation" dikhta hai.
