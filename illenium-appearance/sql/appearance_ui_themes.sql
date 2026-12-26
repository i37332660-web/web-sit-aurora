-- REDLINE theme studio storage (also auto-created on resource start)
CREATE TABLE IF NOT EXISTS `appearance_ui_themes` (
    `id` INT NOT NULL AUTO_INCREMENT,
    `theme_id` VARCHAR(50) NOT NULL,
    `label` VARCHAR(64) DEFAULT NULL,
    `data` LONGTEXT NOT NULL,
    `is_active` TINYINT(1) NOT NULL DEFAULT 0,
    PRIMARY KEY (`id`),
    UNIQUE KEY `theme_id` (`theme_id`)
);
