

-- REDLINE v2 theme defaults.
-- The full theme catalog (8 presets) is compiled into the NUI; the server can
-- override or extend it live via the in-game Theme Studio (/appearancetheme),
-- persisted in the appearance_ui_themes table. This file only provides the
-- fallback default used before any theme was ever saved.
Config.Theme = {
    currentTheme = "redline",
    themes = {
        {
            id = "redline",
            label = "Redline",
            accent = "230, 57, 70",
            accentHover = "242, 84, 96",
            textOnAccent = "255, 255, 255",
            bgPanel = "11, 12, 15",
            surface = "20, 22, 27",
            surfaceAlt = "27, 30, 37",
            surfaceActive = "36, 40, 49",
            text = "236, 238, 243",
            textMuted = "151, 156, 168",
            textFaint = "99, 104, 116",
            border = "255, 255, 255",
            borderSoft = "255, 255, 255",
            success = "54, 211, 141",
            warning = "240, 177, 76",
            danger = "235, 87, 87",
            radius = "10px",
            radiusSmall = "7px",
            radiusLarge = "16px",
            chamfer = 12,
            fontFamily = "Nexa-Book",
            panelSide = "left",
            brandName = "YOUR SERVER NAME",
            glow = 0.55,
            noise = true,
            sheen = true,
            sounds = true
        }
    }
}

