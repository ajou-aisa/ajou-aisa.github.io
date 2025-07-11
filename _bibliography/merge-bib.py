import sys, re
from collections import OrderedDict

def normalize_title_field(entry_text):
    def fix_title(match):
        prefix = match.group(1)
        title_content = match.group(2).strip()

        # Already enclosed in {...}, skip
        if title_content.startswith('{"') and title_content.endswith('"}'):
            return match.group(0)
        elif title_content.startswith('{') and title_content.endswith('}'):
            title_content = title_content[1:-1]
            return f'{prefix}{{"{title_content}"}}'
        elif title_content.startswith('"') and title_content.endswith('"'):
            return f'{prefix}{{{title_content}}}'
        else:
            return f'{prefix}{{"{title_content}"}}'

    title_pattern = re.compile(r'(?i)(title\s*=\s*)([^,]+)', re.IGNORECASE)
    return title_pattern.sub(fix_title, entry_text, count=1)

def parse_bib_file(file_path):
    entries = OrderedDict()
    current_key = None
    buffer = []

    with open(file_path, 'r', encoding='utf-8') as f:
        for line in f:
            stripped = line.strip()
            if stripped.startswith('@') and '{' in stripped:
                # Store the previous entry
                if current_key and buffer:
                    full_entry = ''.join(buffer).strip()
                    txt = normalize_title_field(full_entry)
                    entries[current_key] = txt
                    buffer = []
                # Start a new entry
                start = stripped.find('{') + 1
                end = stripped.find(',')
                current_key = stripped[start:end].strip()
                buffer.append(line)
            elif current_key:
                buffer.append(line)

        # Add the last entry
        if current_key and buffer:
            full_entry = ''.join(buffer).strip()
            entries[current_key] = normalize_title_field(full_entry)

    return entries

def merge_bib_files(files, output):
    merged_entries = OrderedDict()

    for file in files:
        entries = parse_bib_file(file)
        for key, entry in entries.items():
            if key not in merged_entries:
                merged_entries[key] = entry
            else:
                print(f"Duplicate key skipped: {key} (from {file})")

    with open(output, 'w', encoding='utf-8') as out:
        for entry in merged_entries.values():
            out.write(entry + '\n\n')

    print(f"Merged {len(merged_entries)} entries into '{output}'")

if __name__ == "__main__":
    if len(sys.argv) < 4:
        print("Usage: python merge_bib.py file1.bib file2.bib output.bib")
        sys.exit(1)

    input_files = sys.argv[1:-1]
    output_file = sys.argv[-1]
    merge_bib_files(input_files, output_file)
