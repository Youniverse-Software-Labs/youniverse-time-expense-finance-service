#!/bin/bash

# Directory containing the CSV files
DIRECTORY="./"

# Endpoint URL
URL="http://localhost:3000/upload"

# Loop through all CSV files in the directory
for file in "$DIRECTORY"*.csv
do
  if [ -f "$file" ]; then
    echo "Uploading $file..."
    curl -F "file=@$file" "$URL"
  else
    echo "No CSV files found in the directory."
  fi
done
