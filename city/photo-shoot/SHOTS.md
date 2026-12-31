# Photo shoot: 80 photographs from the project screenshots

For a Claude session running on the owner's computer, with a browser tool (Claude in Chrome: `claude --chrome` or `/chrome`; or computer use).

## Get the files

    git clone https://github.com/vzsu/COGNITIVE-OS.git   # or git pull if already cloned
    cd COGNITIVE-OS && git checkout claude/relaxed-dijkstra-33kys2

`city/photo-shoot/shots.json` lists 80 shots. Each has `id`, `ref` (the screenshot to upload), `prompt`, `out` (where to save the result, relative to `city/`), `must` (Devanagari text that has to be exact) and `ratio`.

## For each shot

1. In the owner's already signed-in Gemini (gemini.google.com, image generation, the best image model offered) or ChatGPT, start a new chat.
2. Upload the `ref` image and send the `prompt` unchanged.
3. Download the full-size result and save it as `city/<out>` (JPEG, or PNG renamed with its own extension).
4. Look at it. Check the product or buildings match the reference, and that every word in `must` is spelled exactly. If not, ask once or twice more in the same chat, naming what was wrong.
5. Record it in `city/photos/status.json` as `{"<id>": "ok" | "text-wrong" | "not-made"}`, with the tool and model used.

Do these four first and report them before continuing: `p-1-01`, `p-1-02`, `t-mandir`, `t-ghar-parchhi`. Then carry on without waiting.

## Rules

- Use only the accounts already signed in. Do not sign in, type a password, start a trial, buy or upgrade anything. If a login, payment or daily-limit wall appears, stop and tell the owner.
- Do not remove or crop away any watermark.
- No real brand logos and no recognisable people.
- Commit after every ten photographs and push to `claude/relaxed-dijkstra-33kys2` (never force). Only add files under `city/photos/`.
- After the first four, after each forty and at the end, send a short report to the cloud session `session_01DLuMiCfkiyX1p5wtYpEf62` (ids done, ids with wrong text, anything blocking). If sending is refused, skip it: the pushed commits are the report.
- It is resumable: skip ids already `ok` in `status.json`.
