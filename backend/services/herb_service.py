import os  # make sure this is imported

def identify_herb(file_path: str):
    """
    Dummy herb identification function.
    """
    # Extract just the filename (lowercase) from the full file path
    filename = os.path.basename(file_path).lower()
    print(f"Looking up herb for filename: {filename}")  # <-- Add this line here to debug actual filename

    herb_db = {
        "aloe_vera.jpg": {
            "name": "Aloe Vera",
            "scientific_name": "Aloe barbadensis",
            "use": "Skin care, digestion"
        },
        "tulsi.jpg": {
            "name": "Tulsi",
            "scientific_name": "Ocimum sanctum",
            "use": "Immunity booster, respiratory health"
        }
    }

    herb_data = herb_db.get(filename, {
        "name": "Unknown",
        "scientific_name": "Unknown",
        "use": "Unknown"
    })

    return herb_data
