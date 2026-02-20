#!/bin/sh

echo "Importing workflows into n8n..."

# On vérifie si le fichier existe
if ls /home/node/workflows/*.json 1> /dev/null 2>&1; then
  for file in /home/node/workflows/*.json; do
    echo "Importing: $file"
    n8n import:workflow --input="$file"
  done
else
  echo "Error  occured when trying to import workflows: No workflow files found."
fi

echo "Import done."

# Run n8n
exec n8n