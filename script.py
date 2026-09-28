from pathlib import Path
import xml.etree.ElementTree as ET
from copy import deepcopy

INPUT = Path(r"C:\Users\Ayush\Documents\Projects0\Bhatkhande\BhatkhandeDataset")
OUTPUT = INPUT.parent / "dataset"

CATEGORIES = ["bhairav", "poorvi", "todi"]


def text(parent, tag):
    x = parent.find(tag)
    return x.text.strip() if x is not None and x.text else ""


def category(root):
    raag = root.find("RAAG")
    name = text(raag, "RAAG_NAME").lower()
    return name if name in CATEGORIES else "unknown"


# Read original XML files
files = sorted(INPUT.glob("*.xml"))

if not files:
    raise Exception("No XML files found.")

if OUTPUT.exists():
    raise Exception(f"{OUTPUT} already exists. Delete it first.")

OUTPUT.mkdir()
(OUTPUT / "compositions").mkdir()


raags = {}
taals = {}
records = []


for file in files:
    old = ET.parse(file).getroot()
    cat = category(old)

    # Store complete Raag
    r = old.find("RAAG")
    rkey = ET.tostring(r, encoding="unicode")

    if rkey not in raags:
        raags[rkey] = {
            "id": f"R{len(raags) + 1:03}",
            "element": deepcopy(r),
            "category": cat
        }

    # Store complete Taal
    t = old.find("TAAL")
    tkey = ET.tostring(t, encoding="unicode")

    if tkey not in taals:
        taals[tkey] = {
            "id": f"T{len(taals) + 1:03}",
            "element": deepcopy(t)
        }

    records.append((file, old, cat, rkey, tkey))


# Write Raag master
root = ET.Element("RAAGS")

for r in raags.values():
    e = deepcopy(r["element"])
    e.set("id", r["id"])
    ET.SubElement(e, "CATEGORY").text = r["category"].capitalize()
    root.append(e)

ET.indent(root)

ET.ElementTree(root).write(
    OUTPUT / "raags.xml",
    encoding="utf-8",
    xml_declaration=True
)


# Write Taal master
root = ET.Element("TAALS")

for t in taals.values():
    e = deepcopy(t["element"])
    e.set("id", t["id"])
    root.append(e)

ET.indent(root)

ET.ElementTree(root).write(
    OUTPUT / "taals.xml",
    encoding="utf-8",
    xml_declaration=True
)


# Write compositions
count = {}

for file, old, cat, rkey, tkey in records:

    count[cat] = count.get(cat, 0) + 1

    prefix = {
        "bhairav": "Bhairav",
        "poorvi": "Poorvi",
        "todi": "Todi"
    }.get(cat, "Unknown")

    cid = f"{prefix}-{count[cat]:03}"

    root = ET.Element("COMPOSITION", id=cid)

    # Copy metadata
    info = old.find("INFO")
    if info is not None:
        root.append(deepcopy(info))

    # Add references
    ET.SubElement(root, "CATEGORY").text = cat.capitalize()
    ET.SubElement(root, "RAAG_REF").text = raags[rkey]["id"]
    ET.SubElement(root, "TAAL_REF").text = taals[tkey]["id"]

    # Copy notation
    sheet = old.find("SHEET")
    if sheet is not None:
        root.append(deepcopy(sheet))

    ET.SubElement(root, "SOURCE_FILE").text = file.name

    folder = OUTPUT / "compositions" / cat
    folder.mkdir(exist_ok=True)

    ET.indent(root)

    ET.ElementTree(root).write(
        folder / f"{cid}.xml",
        encoding="utf-8",
        xml_declaration=True
    )


print(f"Processed: {len(records)} compositions")
print(f"Raags: {len(raags)}")
print(f"Taals: {len(taals)}")
print(f"Output: {OUTPUT}")