

Database.Themes = {}

-- Self-migrating storage for the REDLINE theme studio.
CreateThread(function()
    MySQL.query.await([[CREATE TABLE IF NOT EXISTS `appearance_ui_themes` (
        `id` INT NOT NULL AUTO_INCREMENT,
        `theme_id` VARCHAR(50) NOT NULL,
        `label` VARCHAR(64) DEFAULT NULL,
        `data` LONGTEXT NOT NULL,
        `is_active` TINYINT(1) NOT NULL DEFAULT 0,
        PRIMARY KEY (`id`),
        UNIQUE KEY `theme_id` (`theme_id`)
    )]])
end)

function Database.Themes.GetAll()
    return MySQL.query.await("SELECT theme_id, label, data, is_active FROM appearance_ui_themes") or {}
end

function Database.Themes.Upsert(themeId, label, dataJson)
    return MySQL.query.await(
        "INSERT INTO appearance_ui_themes (theme_id, label, data) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE label = VALUES(label), data = VALUES(data)",
        { themeId, label, dataJson }
    )
end

function Database.Themes.SetActive(themeId, dataJson)
    MySQL.query.await("UPDATE appearance_ui_themes SET is_active = 0", {})
    MySQL.query.await(
        "INSERT INTO appearance_ui_themes (theme_id, data, is_active) VALUES (?, ?, 1) ON DUPLICATE KEY UPDATE is_active = 1",
        { themeId, dataJson }
    )
end

function Database.Themes.Delete(themeId)
    MySQL.query.await("DELETE FROM appearance_ui_themes WHERE theme_id = ?", { themeId })
end

