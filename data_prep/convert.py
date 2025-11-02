import csv
import chardet
import itertools

# Source to Target mapping
mapping = {
    "Buchungstag": "Buchungsdatum",
    "Wert": "Valuta",
    "Begünstigter / Auftraggeber": "Empfaenger 1",
    "Abweichender Empfänger": "Empfaenger 2",
    "Verwendungszweck": "Verwendungszweck",
    "Betrag": "Betrag",
    "Währung": "Waehrung"
}

# Function to convert the source to target CSV
def convert_csv(source_file, target_file):
    with open(source_file, mode='r', encoding='windows-1252') as src_file:
        # Skip the first 4 lines and use itertools.islice to start processing from the 5th line
        reader = csv.DictReader(itertools.islice(src_file, 4, None), delimiter=';')

        # Read all the rows to a list to skip the last line
        rows = list(reader)

        # Skip the last line by slicing the list
        rows = rows[:-1]

        # Create a new target CSV with only the mapped columns
        with open(target_file, mode='w', newline='', encoding='utf-8') as tgt_file:
            # Set the target headers using the mapping values
            target_headers = list(mapping.values())
            writer = csv.DictWriter(tgt_file, fieldnames=target_headers, delimiter=';')

            # Write the headers to the target file
            writer.writeheader()

            # Iterate over each row in the source file
            for row in rows:
                # Create a new row for the target CSV based on the mapping
                new_row = {mapping[src_col]: row[src_col] for src_col in mapping if src_col in row}

                # Custom handling for "Betrag" (Soll / Haben)
                # If "Soll" has a value, use it. If not, use "Haben" if available.
                new_row['Betrag'] = row['Soll'] if row['Soll'] else row['Haben']

                # Append IBAN and Kundenreferenz to Verwendungszweck
                new_row['Verwendungszweck'] += (" " + str(row.get('IBAN', '')) + " " + str(row.get('Kundenreferenz', '')))

                # Write the new row to the target file
                writer.writerow(new_row)

# Example usage
source_file = './source.csv'  # Replace with your source file path
target_file = '../imported/01.2024_target.csv'  # Replace with your target file path

# Detect file encoding
with open(source_file, 'rb') as f:
    rawdata = f.read()

result = chardet.detect(rawdata)
encoding = result['encoding']
confidence = result['confidence']

print(f'Detected encoding: {encoding} with confidence: {confidence}')

# Convert the CSV file
convert_csv(source_file, target_file)