--[[
    ╔═══════════════════════════════════════════════════════════════════════════════════════════════════════════════╗
    ║                                                                                                               ║
    ║                     ██████╗██╗     ███████╗ █████╗ ███╗   ██╗███████╗██████╗     ████╗                        ║
    ║                    ██╔════╝██║     ██╔════╝██╔══██╗████╗  ██║██╔════╝██╔══██╗   ██╔═██╗                       ║
    ║                    ██║     ██║     █████╗  ███████║██╔██╗ ██║█████╗  ██║  ██║    ████╔╝██╗                    ║
    ║                    ██║     ██║     ██╔══╝  ██╔══██║██║╚██╗██║██╔══╝  ██║  ██║   ██╔═██╔═╝                     ║
    ║                    ╚██████╗███████╗███████╗██║  ██║██║ ╚████║███████╗██████╔╝   ╚████║██╗                     ║
    ║                     ╚═════╝╚══════╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝╚══════╝╚═════╝     ╚═══╝╚═╝                     ║
    ║                                                                                                               ║
    ║                                      ███████╗██╗██╗  ██╗███████╗██████╗                                       ║
    ║                                      ██╔════╝██║╚██╗██╔╝██╔════╝██╔══██╗                                      ║
    ║                                      █████╗  ██║ ╚███╔╝ █████╗  ██║  ██║                                      ║
    ║                                      ██╔══╝  ██║ ██╔██╗ ██╔══╝  ██║  ██║                                      ║
    ║                                      ██║     ██║██╔╝ ██╗███████╗██████╔╝                                      ║
    ║                                      ╚═╝     ╚═╝╚═╝  ╚═╝╚══════╝╚═════╝                                       ║
    ║                                                                                                               ║
    ║                                                                                                               ║
    ║                                               ██████╗ ██╗   ██╗                                               ║
    ║                                               ██╔══██╗╚██╗ ██╔╝                                               ║
    ║                                               ██████╔╝ ╚████╔╝                                                ║
    ║                                               ██╔══██╗  ╚██╔╝                                                 ║
    ║                                               ██████╔╝   ██║                                                  ║
    ║                                               ╚═════╝    ╚═╝                                                  ║
    ║                                                                                                               ║
    ║                             ███████╗ ██████╗ ██╗  ██╗██╗   ██╗    █████╗ ██╗                                  ║
    ║                             ██╔════╝██╔═══██╗╚██╗██╔╝╚██╗ ██╔╝   ██╔══██╗██║                                  ║
    ║                             █████╗  ██║   ██║ ╚███╔╝  ╚████╔╝    ███████║██║                                  ║
    ║                             ██╔══╝  ██║   ██║ ██╔██╗   ╚██╔╝     ██╔══██║██║                                  ║
    ║                             ██║     ╚██████╔╝██╔╝ ██╗   ██║   ██╗██║  ██║███████╗                             ║
    ║                             ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝╚═╝  ╚═╝╚══════╝                             ║
    ║                                                                                                               ║
    ║                                                                                                               ║
    ║                     ██████╗  ██████╗ ███████╗████████╗███████╗██████╗    ██████╗ ██╗   ██╗                    ║
    ║                     ██╔══██╗██╔═══██╗██╔════╝╚══██╔══╝██╔════╝██╔══██╗   ██╔══██╗╚██╗ ██╔╝                    ║
    ║                     ██████╔╝██║   ██║███████╗   ██║   █████╗  ██║  ██║   ██████╔╝ ╚████╔╝                     ║
    ║                     ██╔═══╝ ██║   ██║╚════██║   ██║   ██╔══╝  ██║  ██║   ██╔══██╗  ╚██╔╝                      ║
    ║                     ██║     ╚██████╔╝███████║   ██║   ███████╗██████╔╝   ██████╔╝   ██║                       ║
    ║                     ╚═╝      ╚═════╝ ╚══════╝   ╚═╝   ╚══════╝╚═════╝    ╚═════╝    ╚═╝                       ║
    ║                                                                                                               ║
    ║     ███████╗██╗██╗   ██╗███████╗██╗   ██╗ █████╗ ██╗   ██╗██╗     ████████╗   ███╗   ██╗███████╗████████╗     ║
    ║     ██╔════╝██║██║   ██║██╔════╝██║   ██║██╔══██╗██║   ██║██║     ╚══██╔══╝   ████╗  ██║██╔════╝╚══██╔══╝     ║
    ║     █████╗  ██║██║   ██║█████╗  ██║   ██║███████║██║   ██║██║        ██║      ██╔██╗ ██║█████╗     ██║        ║
    ║     ██╔══╝  ██║╚██╗ ██╔╝██╔══╝  ╚██╗ ██╔╝██╔══██║██║   ██║██║        ██║      ██║╚██╗██║██╔══╝     ██║        ║
    ║     ██║     ██║ ╚████╔╝ ███████╗ ╚████╔╝ ██║  ██║╚██████╔╝███████╗   ██║   ██╗██║ ╚████║███████╗   ██║        ║
    ║     ╚═╝     ╚═╝  ╚═══╝  ╚══════╝  ╚═══╝  ╚═╝  ╚═╝ ╚═════╝ ╚══════╝   ╚═╝   ╚═╝╚═╝  ╚═══╝╚══════╝   ╚═╝        ║
    ║                                                                                                               ║
    ║                                                                                                               ║
    ║                                                                                                               ║
    ╚═══════════════════════════════════════════════════════════════════════════════════════════════════════════════╝
]]

-- Server persistence: JSON data files in the resource folder and oxmysql tables.

OPC = OPC or {}
OPC.Store = OPC.Store or {}
OPC.DB = OPC.DB or {}

local Store = OPC.Store
local DB = OPC.DB

local function resourceName()
    return OPC.RESOURCE_NAME or 'op-clothing'
end

-- Reads and decodes a JSON file from the resource. Returns nil when missing or invalid.
function Store.read(path)
    local raw = LoadResourceFile(resourceName(), path)
    if not raw or raw == '' then
        return nil
    end
    local ok, decoded = pcall(json.decode, raw)
    if not ok or type(decoded) ~= 'table' then
        print(('^1[op-clothing] could not parse %s^7'):format(path))
        return nil
    end
    return decoded
end

-- Encodes and writes a JSON file in the resource. Returns true on success.
function Store.write(path, data)
    local ok, encoded = pcall(json.encode, data, { indent = true })
    if not ok then
        print(('^1[op-clothing] could not encode %s^7'):format(path))
        return false
    end
    return SaveResourceFile(resourceName(), path, encoded, -1) == true
end

-- ---------------------------------------------------------------------------
-- Framework skin table
-- ---------------------------------------------------------------------------

local function skinTarget()
    local fw = (OPC_ResolveFramework and OPC_ResolveFramework()) or Config.Framework
    if fw == 'esx' then
        return Config.Database.ESX, 'esx'
    end
    return Config.Database.QB, 'qb'
end

local function decodeAppearance(raw)
    if type(raw) ~= 'string' or raw == '' then
        return nil
    end
    local ok, decoded = pcall(json.decode, raw)
    if ok and type(decoded) == 'table' then
        return decoded
    end
    return nil
end

-- Returns the saved appearance for a framework identifier, or nil.
function DB.loadSkin(identifier)
    if not identifier then
        return nil
    end
    local cols, kind = skinTarget()
    local query
    if kind == 'esx' then
        query = ('SELECT `%s` AS skin FROM `%s` WHERE `%s` = ? LIMIT 1'):format(cols.SkinColumn, cols.Table, cols.IdColumn)
    else
        query = ('SELECT `%s` AS skin FROM `%s` WHERE `%s` = ? AND `%s` = 1 LIMIT 1'):format(
            cols.SkinColumn, cols.Table, cols.IdColumn, cols.ActiveColumn)
    end
    local row = MySQL.single.await(query, { identifier })
    return row and decodeAppearance(row.skin) or nil
end

-- Writes the appearance for a framework identifier. Updates the active row, or inserts one.
function DB.saveSkin(identifier, appearance)
    if not identifier or type(appearance) ~= 'table' then
        return false
    end
    local cols, kind = skinTarget()
    local encoded = json.encode(appearance)
    local model = appearance.model

    if kind == 'esx' then
        local affected = MySQL.update.await(
            ('UPDATE `%s` SET `%s` = ? WHERE `%s` = ?'):format(cols.Table, cols.SkinColumn, cols.IdColumn),
            { encoded, identifier })
        return (affected or 0) > 0
    end

    local affected = MySQL.update.await(
        ('UPDATE `%s` SET `%s` = ?, `%s` = ? WHERE `%s` = ? AND `%s` = 1'):format(
            cols.Table, cols.SkinColumn, cols.ModelColumn, cols.IdColumn, cols.ActiveColumn),
        { encoded, model, identifier })
    if (affected or 0) > 0 then
        return true
    end
    local inserted = MySQL.insert.await(
        ('INSERT INTO `%s` (`%s`, `%s`, `%s`, `%s`) VALUES (?, ?, ?, 1)'):format(
            cols.Table, cols.IdColumn, cols.SkinColumn, cols.ModelColumn, cols.ActiveColumn),
        { identifier, encoded, model })
    return inserted ~= nil
end

-- ---------------------------------------------------------------------------
-- Personal outfits
-- ---------------------------------------------------------------------------

function DB.listOutfits(owner)
    local rows = MySQL.query.await(
        ('SELECT id, name, appearance FROM `%s` WHERE owner = ? ORDER BY id ASC'):format(Config.Database.OutfitsTable),
        { owner }) or {}
    local result = {}
    for _, row in ipairs(rows) do
        local appearance = decodeAppearance(row.appearance)
        if appearance then
            result[#result + 1] = { id = row.id, name = row.name, appearance = appearance }
        end
    end
    return result
end

function DB.insertOutfit(owner, name, appearance)
    return MySQL.insert.await(
        ('INSERT INTO `%s` (owner, name, appearance) VALUES (?, ?, ?)'):format(Config.Database.OutfitsTable),
        { owner, name, json.encode(appearance) })
end

-- Deletes an outfit only when it belongs to the owner. Returns true when a row was removed.
function DB.deleteOutfit(owner, id)
    local affected = MySQL.update.await(
        ('DELETE FROM `%s` WHERE id = ? AND owner = ?'):format(Config.Database.OutfitsTable),
        { id, owner })
    return (affected or 0) > 0
end

-- ---------------------------------------------------------------------------
-- Job locker outfits
-- ---------------------------------------------------------------------------

function DB.listJobOutfits(lockerId)
    local rows = MySQL.query.await(
        ('SELECT id, locker_id, name, min_grade, manage_min_grade, appearance FROM `%s` WHERE locker_id = ? ORDER BY id ASC')
            :format(Config.Database.JobOutfitsTable),
        { lockerId }) or {}
    local result = {}
    for _, row in ipairs(rows) do
        local appearance = decodeAppearance(row.appearance)
        if appearance then
            result[#result + 1] = {
                id = row.id,
                lockerId = row.locker_id,
                name = row.name,
                minGrade = tonumber(row.min_grade) or 0,
                manageMinGrade = tonumber(row.manage_min_grade) or 0,
                appearance = appearance,
            }
        end
    end
    return result
end

function DB.getJobOutfit(id)
    local row = MySQL.single.await(
        ('SELECT id, locker_id, name, min_grade, manage_min_grade, appearance FROM `%s` WHERE id = ? LIMIT 1')
            :format(Config.Database.JobOutfitsTable),
        { id })
    if not row then
        return nil
    end
    local appearance = decodeAppearance(row.appearance)
    if not appearance then
        return nil
    end
    return {
        id = row.id,
        lockerId = row.locker_id,
        name = row.name,
        minGrade = tonumber(row.min_grade) or 0,
        manageMinGrade = tonumber(row.manage_min_grade) or 0,
        appearance = appearance,
    }
end

function DB.insertJobOutfit(lockerId, name, minGrade, manageMinGrade, appearance, createdBy)
    return MySQL.insert.await(
        ('INSERT INTO `%s` (locker_id, name, min_grade, manage_min_grade, appearance, created_by) VALUES (?, ?, ?, ?, ?, ?)')
            :format(Config.Database.JobOutfitsTable),
        { lockerId, name, minGrade, manageMinGrade, json.encode(appearance), createdBy })
end

function DB.updateJobOutfit(id, name, minGrade, manageMinGrade, appearance)
    local affected = MySQL.update.await(
        ('UPDATE `%s` SET name = ?, min_grade = ?, manage_min_grade = ?, appearance = ? WHERE id = ?')
            :format(Config.Database.JobOutfitsTable),
        { name, minGrade, manageMinGrade, json.encode(appearance), id })
    return (affected or 0) > 0
end

function DB.deleteJobOutfit(id)
    local affected = MySQL.update.await(
        ('DELETE FROM `%s` WHERE id = ?'):format(Config.Database.JobOutfitsTable),
        { id })
    return (affected or 0) > 0
end

-- ---------------------------------------------------------------------------
-- Custom ped permissions
-- ---------------------------------------------------------------------------

function DB.hasPedPermission(identifier, pedId)
    local row = MySQL.single.await(
        ('SELECT 1 AS granted FROM `%s` WHERE identifier = ? AND ped_id = ? LIMIT 1')
            :format(Config.Database.CustomPedPermissionsTable),
        { identifier, pedId })
    return row ~= nil
end

function DB.grantPedPermission(identifier, pedId)
    MySQL.insert.await(
        ('INSERT IGNORE INTO `%s` (identifier, ped_id) VALUES (?, ?)'):format(Config.Database.CustomPedPermissionsTable),
        { identifier, pedId })
end

function DB.revokePedPermission(identifier, pedId)
    MySQL.update.await(
        ('DELETE FROM `%s` WHERE identifier = ? AND ped_id = ?'):format(Config.Database.CustomPedPermissionsTable),
        { identifier, pedId })
end

--[[
    ╔══════════════════════════════════════════════╗
    ║                                              ║
    ║          Cleaned & Fixed by Foxy.al          ║
    ║                                              ║
    ║             Posted by Fivevault.net          ║
    ║                                              ║
    ╚══════════════════════════════════════════════╝
]]
