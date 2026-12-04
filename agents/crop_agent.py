class CropAgent:

    def analyze(self, crop, soil_type, season):
        crop = crop.strip().title()
        soil_type = soil_type.strip().title()
        season = season.strip().title()

        if not crop or not soil_type or not season:
            return {
                "success": False,
                "message": "Please provide crop, soil type and season."
            }

        return {
            "success": True,
            "agent": "Crop Planning Agent",
            "crop": crop,
            "soil_type": soil_type,
            "season": season,
            "message": "Crop details received successfully. Further analysis is required."
        }
