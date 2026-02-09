import os
import csv
import yaml

def extract_front_matter(md_file):
    with open(md_file, 'r', encoding='utf-8') as f:
        lines = f.readlines()

    if lines[0].strip() != '---':
        return None  # Not a front-matter block

    front_matter_lines = []
    for line in lines[1:]:
        if line.strip() == '---':
            break
        front_matter_lines.append(line)

    return yaml.safe_load(''.join(front_matter_lines))


def convert_directory_to_csv(markdown_dir, output_csv):
    entries = []

    for filename in os.listdir(markdown_dir):
        if filename.endswith('.md'):
            filepath = os.path.join(markdown_dir, filename)
            data = extract_front_matter(filepath)
            if data:
                entries.append(data)

    if not entries:
        print("No front matter found.")
        return

    # Sort entries by graduation year (ascending)
    entries.sort(key=lambda x: x.get('graduation', 0) if isinstance(x.get('graduation'), (int, float)) else 0)

    # Write to CSV
    with open(output_csv, 'w', newline='', encoding='utf-8') as csvfile:
        fieldnames = ["name_en", "name_kr", "graduation", "position", "jobtitle"]
        writer = csv.DictWriter(csvfile, fieldnames=fieldnames)
        writer.writeheader()
        for entry in entries:
            entry = {k: entry[k] for k in fieldnames if k in entry}
            writer.writerow(entry)

    print(f"CSV written to {output_csv}")


# Example usage:
if __name__ == "__main__":
    convert_directory_to_csv(".", "../_data/alumni.csv")
