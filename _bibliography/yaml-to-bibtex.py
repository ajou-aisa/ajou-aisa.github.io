import yaml
import re
import sys
from pathlib import Path

def sanitize_key(title):
    # Create a BibTeX key from the title: remove punctuation, spaces, lowercase
    key = re.sub(r'\W+', '', title).lower()
    return key[:15]  # limit length

def yaml_to_bibtex(yaml_str):
    data = yaml.safe_load(yaml_str)["papers"]
    bibtex_entries = []

    for entry in data:
        title = entry.get("title", "")
        authors = entry.get("authors", "")
        year = entry.get("year", "")
        url = entry.get("url", "")
        conf = entry.get("conf", "")
        award = entry.get("award", "")
        abbrev = entry.get("abbrev", "")
        # date = entry.get("date", "")

        key = sanitize_key(title)

        # Convert authors to BibTeX format: "Last, First and Last, First"
        author_list = [a.strip() for a in authors.replace(" and ", "").split(",")]
        author_bib = " and ".join(author_list)

        bibtex = f"@inproceedings{{{key},\n" \
                 f"  title={{\"{title}\"}},\n" \
                 f"  author={{{author_bib}}},\n" \
                 f"  booktitle={{{conf}}},\n" \
                 f"  year={{{year}}},\n"

        if url:
            bibtex += f"  url={{{url}}},\n"
        if award:
            bibtex += f"  award={{{award}}},\n"
        if abbrev:
            bibtex += f"  abbr={{{abbrev}}},\n"
        # if date:
        #     bibtex += f"  date={{{date}}},\n"

        bibtex = bibtex.rstrip(",\n") + "\n}\n"
        bibtex_entries.append(bibtex)

    return "\n".join(bibtex_entries)

# Example usage:
if __name__ == "__main__":
    path = Path(__file__).parent / sys.argv[1]
    with path.open() as yaml_input:
        bibtex_output = yaml_to_bibtex(yaml_input)
    with open("references.bib", "w") as out:
        out.write(bibtex_output)
    print("BibTeX conversion complete: references.bib")
