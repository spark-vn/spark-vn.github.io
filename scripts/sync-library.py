"""Copy Spark Library content (../../spark-vn-library/content.json) into src/data/library.json.

Usage: python scripts/sync-library.py [path/to/content.json]
Resolves every document to a full URL and replaces em dashes with "-" (site style rule).
"""
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent.parent / "spark-vn-library" / "content.json"
KIND_PATH = {"docx": "/docx/", "base": "/base/", "file": "/file/", "wiki": "/wiki/", "slides": "/slides/"}


def clean(s):
    return s.replace(" — ", " - ").replace("—", "-") if isinstance(s, str) else s


def doc(d, base, sub=None):
    url = d.get("url") or base + KIND_PATH.get(d.get("kind", "docx"), "/docx/") + d["token"]
    out = {k: clean(d[k]) for k in ("title", "desc", "level", "lang", "minutes") if k in d}
    out.update(kind=d.get("kind", "docx"), url=url, created=d.get("created", ""))
    if d.get("highlight"):
        out["highlight"] = True
    if sub:
        out["sub"] = sub
    return out


data = json.loads(SRC.read_text(encoding="utf-8"))
base = data["meta"]["doc_base"]
groups = []
for g in data["groups"]:
    if "subgroups" in g:
        docs = [doc(d, base, sg["name"]) for sg in g["subgroups"] for d in sg["docs"]]
    else:
        docs = [doc(d, base) for d in g.get("docs", [])]
    if g["template"] != "split" and not g.get("keep_order"):
        docs.sort(key=lambda x: (bool(x.get("highlight")), x["created"]), reverse=True)
    groups.append({
        "id": g["id"], "name": clean(g["name"]), "nav": g.get("nav", g["name"]), "lead": clean(g["lead"]),
        "subs": [sg["name"] for sg in g.get("subgroups", [])],
        "channels": [{k: clean(v) for k, v in c.items()} for c in g.get("channels", [])],
        "docs": docs,
    })
meta = data["meta"]
out = {"featured": {k: clean(v) for k, v in meta.get("featured", {}).items()},
       "form": meta.get("deploy_form"), "groups": groups}
dst = ROOT / "src" / "data" / "library.json"
dst.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
print(f"wrote {dst}: {sum(len(g['docs']) for g in groups)} docs in {len(groups)} groups")
