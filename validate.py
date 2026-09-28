from pathlib import Path
import xml.etree.ElementTree as ET

INPUT = Path(r"C:\Users\Ayush\Documents\Projects0\Bhatkhande\BhatkhandeDataset")
OUTPUT = INPUT.parent / "dataset"

original = sorted(INPUT.glob("*.xml"))
normalized = list((OUTPUT / "compositions").rglob("*.xml"))

print("Original files :", len(original))
print("Normalized     :", len(normalized))

assert len(original) == len(normalized), "File count mismatch!"

original_names = {f.name for f in original}

normalized_names = {
    ET.parse(f).getroot().findtext("SOURCE_FILE")
    for f in normalized
}

assert original_names == normalized_names, "Some files are missing!"

# Check references
raags = ET.parse(OUTPUT / "raags.xml").getroot()
taals = ET.parse(OUTPUT / "taals.xml").getroot()

raag_ids = {r.get("id") for r in raags.findall("RAAG")}
taal_ids = {t.get("id") for t in taals.findall("TAAL")}

for file in normalized:

    root = ET.parse(file).getroot()

    raag_id = root.findtext("RAAG_REF")
    taal_id = root.findtext("TAAL_REF")

    assert raag_id in raag_ids, f"Invalid Raag reference: {file.name}"
    assert taal_id in taal_ids, f"Invalid Taal reference: {file.name}"

    assert root.find("INFO") is not None, f"Missing INFO: {file.name}"
    assert root.find("SHEET") is not None, f"Missing SHEET: {file.name}"

print("Validation passed.")
print("No missing compositions.")
print("All Raag/Taal references are valid.")
print("INFO and SHEET exist in every composition.")