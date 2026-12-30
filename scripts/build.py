#!/usr/bin/env python3
"""catalogue.json se docs/05, docs/07, naam ki table, CSV, status aur ZIP banata hai.

    python3 scripts/build.py          sab banao
    python3 scripts/build.py --check  sirf jaancho
"""
import csv, json, re, sys, unicodedata, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
D = json.loads((ROOT / "data/catalogue.json").read_text(encoding="utf-8"))
J = json.loads((ROOT / "data/naam-jaanch.json").read_text(encoding="utf-8"))
ITEMS, RANG, SAMOOH = D["items"], D["rang"], D["samooh"]
ZIP = "bharat-design-plan.zip"

MAHAPRANA = set("खघछझठढथधफभह")
MURDHANYA = set("टठडढणषरऋ")  # Sanskrit me र aur ऋ bhi moordha se
PEECHE = set("ओोऊू")
GHOSHA = set("गघजझडढदधबभ")
SWAR = set("अआइईउऊऋएऐओऔ")
MATRA = set("ािीुूृेैोौ")
VIRAMA = "्"

PHOTO = (
    "Real photograph, not a 3D render or illustration. Shot handheld on a full-frame camera, 50mm lens at f/4, "
    "available light only, slight grain, true colour, no retouching. The place looks lived in: ordinary wear, dust, "
    "smudges, uneven surfaces. The product is in use, not posed. No studio glow, no HDR, no floating objects, no bokeh balls."
)
LABEL = (
    "The attached image is the finished label artwork. Reproduce its lettering and layout exactly. Do not redraw, "
    "translate, correct or add any letters. If some lettering is too small to be sharp, let it fall out of focus "
    "instead of inventing characters."
)
AVOID = (
    "Do not include: any deity or religious symbol, the Indian flag, the Ashoka lions or chakra, any real company's "
    "logo or packaging, any recognisable face, extra text or watermark."
)


def slug(i):
    return f"{i['id']}-{i['brand'].lower()}"


def khand(dev):
    """Bole jaane wale akshar-khand. Ant ka 'a' Sanskrit ke hisaab se gina jaata hai."""
    n = 0
    for k, c in enumerate(dev):
        nxt = dev[k + 1] if k + 1 < len(dev) else ""
        if c in SWAR or ("क" <= c <= "ह" and nxt != VIRAMA):
            n += 1
    return n


def awaaz(dev):
    out = []
    for naam, s in (("mahapran", MAHAPRANA), ("moordhanya", MURDHANYA), ("ghosh", GHOSHA), ("peeche ka swar", PEECHE)):
        hit = [c for c in dict.fromkeys(dev) if c in s]
        if hit:
            out.append(f"{naam} {' '.join(hit)}")
    conj = re.findall(r"(?:[क-ह]्)+[क-ह]", dev)
    if conj:
        out.append("sanyukt " + " ".join(conj))
    return ", ".join(out)


def jaancho():
    err = []
    need = {"id", "item", "brand", "dev", "iast", "arth", "jad", "soch", "rang", "obj", "s1", "s2"}
    ids = [i["id"] for i in ITEMS]
    if len(ITEMS) != 64:
        err.append(f"64 item chahiye, {len(ITEMS)} mile")
    if len(set(ids)) != len(ids):
        err.append("id dohraya gaya")
    for g in SAMOOH:
        n = sum(i["id"].startswith(g + "-") for i in ITEMS)
        if n != 8:
            err.append(f"samooh {g} me {n} item")
    seen = {}
    for i in ITEMS:
        if set(i) != need:
            err.append(f"{i['id']}: field {need ^ set(i)}")
        if any(not i[k] for k in need & set(i)):
            err.append(f"{i['id']}: khaali field")
        if not 1 <= len(i["rang"]) <= 3 or any(r not in RANG for r in i["rang"]):
            err.append(f"{i['id']}: rang")
        if not 2 <= khand(i["dev"]) <= 4:
            err.append(f"{i['id']}: {i['brand']} me {khand(i['dev'])} khand (niyam N2)")
        if not awaaz(i["dev"]):
            err.append(f"{i['id']}: {i['brand']} me vazni awaaz nahi (niyam N3)")
        if seen.setdefault(i["brand"], i["dev"]) != i["dev"]:
            err.append(f"{i['brand']}: do tarah ki Devanagari")
        if i["dev"] != unicodedata.normalize("NFC", i["dev"]):
            err.append(f"{i['id']}: Devanagari NFC nahi")
    for k in ("takrav_nahi_mila", "seedha_naam", "milta_julta", "matlab_pakka"):
        for b in J[k]:
            if b not in seen:
                err.append(f"naam-jaanch: {b} catalogue me nahi")
    return err


def rang_txt(i):
    return ", ".join(f"{RANG[r]['naam']} {RANG[r]['hex']}" for r in i["rang"])


def catalogue_md():
    o = ["# 5. Catalogue: 64 cheezein", "",
         "Ye file `scripts/build.py` se banti hai. Badalna ho to `data/catalogue.json` badlo.", "",
         "64 isliye ki Harappa ke wazan do-gune hote the: 1, 2, 4, 8, 16, 32, 64.", ""]
    for g, naam in SAMOOH.items():
        o += [f"## Samooh {g}. {naam}", ""]
        for i in (x for x in ITEMS if x["id"].startswith(g + "-")):
            o += [f"### {i['id']} {i['item']}: {i['brand']} {i['dev']}", "",
                  f"- Matlab: {i['arth']}", f"- Jad: {i['jad']}", f"- Rang: {rang_txt(i)}", "", i["soch"], ""]
    return "\n".join(o)


def prompts_md():
    o = ["# 7. Prompt", "",
         "Ye file `scripts/build.py` se banti hai. Prompt English me hain kyunki dono tool me English sabse barabar chalti hai.", "",
         "Istemal: nayi chat, label PNG lagao, Prompt 1 bhejo. Jeeti hui photo wali chat me Prompt 2 bhejo.", "",
         "Agar photo render jaisi aaye to ye ek line bhejo: `Same scene, but as a plain unedited phone photo taken by a shopkeeper: flatter light, slightly crooked frame, visible smudges.`", ""]
    for i in ITEMS:
        rang = ", ".join(f"{RANG[r]['naam'].split('(')[1].rstrip(')')} ({RANG[r]['hex']})" for r in i["rang"])
        o += [f"## {i['id']} {i['brand']} ({i['item']})", "", f"Label: `labels/{slug(i)}.png`", "",
              "Prompt 1, kareeb se:", "", "```text",
              f"{PHOTO}\n\nSubject: {i['obj']}.\n\nPlace and moment: {i['s1']}.\n\nPrinted colours on the product: {rang}.\n\n{LABEL}\n\n{AVOID}\n\nFrame: 4:5 vertical, product fills about half the frame.",
              "```", "", "Prompt 2, istemal me:", "", "```text",
              f"Keep exactly the same product, label, colours and proportions as the image above. New photograph, same camera and same raw, unretouched look.\n\nPlace and moment: {i['s2']}.\n\nFaces must not be recognisable. {AVOID}\n\nFrame: 3:2 horizontal, product smaller in the scene but clearly readable.",
              "```", ""]
    return "\n".join(o)


def takrav(b):
    if b not in J["takrav_nahi_mila"]:
        return "dekhna baaki"
    paas = J["milta_julta"].get(b)
    return f"nahi mila. Paas ka naam: {paas}" if paas else "nahi mila"


def naam_table():
    rows = ["| Naam | Devanagari | Matlab | Kiske liye | Vazni awaaz | Tarah | Web par takrav | Dictionary |",
            "|---|---|---|---|---|---|---|---|"]
    done = {}
    for i in ITEMS:
        done.setdefault(i["brand"], []).append(i)
    for b, L in done.items():
        i = L[0]
        kiske = i["item"] if len(L) == 1 else ("Padhai ke 3 item" if b == "BHURJA" else "Sadak ke 8 item")
        rows.append("| " + " | ".join([
            b, i["dev"], i["arth"], kiske, awaaz(i["dev"]),
            "seedha" if b in J["seedha_naam"] else "ishaara",
            takrav(b),
            J["matlab_pakka"].get(b, "milana baaki")]) + " |")
    return "\n".join(rows)


def likho(rel, txt):
    (ROOT / rel).write_text(txt.rstrip() + "\n", encoding="utf-8")


def main():
    err = jaancho()
    if err:
        print("\n".join(err))
        sys.exit(1)
    print(f"jaanch theek: {len(ITEMS)} item, {len({i['brand'] for i in ITEMS})} naam")
    if "--check" in sys.argv:
        return
    likho("docs/05-catalogue.md", catalogue_md())
    likho("docs/07-prompts.md", prompts_md())
    p = ROOT / "docs/04-naam.md"
    s = p.read_text(encoding="utf-8")
    s = re.sub(r"<!-- NAAM-TABLE -->.*?(?=\n\nAwaaz wale khaane)", lambda m: "<!-- NAAM-TABLE -->\n" + naam_table(), s, flags=re.S)
    p.write_text(s, encoding="utf-8")
    with open(ROOT / "data/catalogue.csv", "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["id", "item", "brand", "devanagari", "matlab", "jad", "soch", "rang"])
        for i in ITEMS:
            w.writerow([i["id"], i["item"], i["brand"], i["dev"], i["arth"], i["jad"], i["soch"], rang_txt(i)])
    st = ROOT / "data/status.csv"
    if not st.exists():  # chalte kaam ka record kabhi overwrite nahi
        with open(st, "w", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            w.writerow(["id", "brand", "label", "gemini_1", "chatgpt_1", "jeeta", "shot_2", "koshish", "tareekh", "note"])
            for i in ITEMS:
                w.writerow([i["id"], i["brand"]] + [""] * 8)
    files = [ROOT / "README.md", *sorted((ROOT / "docs").glob("*.md")), *sorted((ROOT / "data").glob("*")), ROOT / "scripts/build.py"]
    with zipfile.ZipFile(ROOT / ZIP, "w", zipfile.ZIP_DEFLATED) as z:
        for f in files:
            info = zipfile.ZipInfo("bharat-design-plan/" + str(f.relative_to(ROOT)), (2026, 1, 1, 0, 0, 0))
            info.compress_type, info.external_attr = zipfile.ZIP_DEFLATED, 0o644 << 16
            z.writestr(info, f.read_bytes())
    print(f"{ZIP}: {len(files)} file, {(ROOT / ZIP).stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
