# Vidya Abhyas

A drill deck for Charak Samhita, Nadi Vigyan, Jyotish, Atharva Veda, Samudrik (face reading), Naam-Ank and Vastu. It runs in Hinglish, Hindi or Sanskrit and is separate from the MINDOS app in this repo.

- **Seekho**: MCQs that show the right answer and the reason as soon as you pick one. A wrong answer comes back later in the same session.
- **Pariksha**: a timed or untimed exam. Answers stay hidden until you submit, then you get a score for each section and a review of every question.
- **Prayog**: 16 case studies, plus three drills that make a new question every time (Live Kundali, Naam se Rashi, Ank).
- **Pragati**: a dashboard with mastery and accuracy for each subject and section, weak sections, exam history and streak.
- **80/20 Path**: what to learn first in each subject, which books to read, a daily practice plan, red flags and ethics.

## Files

```
content/*.js     the questions, written as "Hinglish|हिंदी|संस्कृतम्"; o[0] is always the correct option (options are shuffled when shown)
content/roadmap.js
build.mjs        checks the content and writes data/bank.json
data/bank.json   built question bank that the page fetches
index.html       the whole app (no build step, no dependencies)
```

After you edit the content, run `node vidya-abhyas/build.mjs`. To keep saved progress lined up, add new questions at the end of a section, because question ids come from their position.

Progress is saved in the browser. When the page is opened as a Claude artifact, it is also saved to a private document for each viewer (`data/users/<id>/progress`).
