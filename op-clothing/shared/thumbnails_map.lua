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

local RESOURCE_NAME = "op-clothing"

local currentResource = (GetCurrentResourceName and GetCurrentResourceName()) or RESOURCE_NAME
if currentResource ~= RESOURCE_NAME then
    return
end

OPC = OPC or {}
OPC.ThumbMap = OPC.ThumbMap or {}
local ThumbMap = OPC.ThumbMap

-- Cached state. Each cache is cleared by Invalidate or by the setter that changes its source.
local remoteDefault        -- set by SetRemoteDefault
local remoteCdnDefault     -- set by SetRemoteCdnDefault
local defaultCache         -- Default(), read from default-hashmap.json
local cdnDefaultCache      -- CdnDefault(), read from default-hashmap.json
local localCache           -- Local(), read from hashmap-local.json
local localKeysCache       -- LocalKeys()
local defaultColorsCache   -- DefaultColors(), read from default-colors.json
local localColorsCache     -- LocalColors(), read from colors.json
local ownerCache           -- KeyOwnerHash() lookup table, built from Default() and Local()
local localKeySet          -- keys registered through SetLocalKeyList or RegisterLocalKey

local function emptyMap()
    return { male = {}, female = {} }
end

-- Copies the male and female tables of source into a new map. Missing or non-table entries stay empty.
local function remoteMapFrom(source)
    local map = emptyMap()
    if type(source.male) == "table" then
        map.male = source.male
    end
    if type(source.female) == "table" then
        map.female = source.female
    end
    return map
end

-- Returns the resource name and the path "<store path>/<name>" for a file in the thumbnail store.
local function thumbFile(name)
    return OPC.ThumbnailStoreResource(), string.format("%s/%s", OPC.ThumbnailStorePath(), name)
end

-- Decodes a JSON file from the thumbnail store. Returns nil unless the file decodes to a table.
local function readJsonFile(name)
    local resource, path = thumbFile(name)
    local contents = LoadResourceFile(resource, path)
    if contents and contents ~= "" then
        local ok, decoded = pcall(json.decode, contents)
        if ok and type(decoded) == "table" then
            return decoded
        end
    end
    return nil
end

-- Loads a male/female hash map from a file. Missing or non-table entries stay empty.
local function loadHashMap(fileName)
    local map = emptyMap()
    local data = readJsonFile(fileName)
    if data then
        if type(data.male) == "table" then
            map.male = data.male
        end
        if type(data.female) == "table" then
            map.female = data.female
        end
    end
    return map
end

-- Converts a hash to its signed 32-bit decimal string. Returns nil for nil, 0 and "0".
local function normalizeHash(value)
    if value == nil or value == 0 or value == "0" then
        return nil
    end
    if type(value) == "string" then
        value = tonumber(value)
    end
    if type(value) ~= "number" then
        return nil
    end
    if value > 2147483647 then
        value = value - 4294967296
    end
    if value < -2147483648 then
        value = value + 4294967296
    end
    return tostring(value)
end

-- True when the thumbnail key's gender part equals gender (default "male").
local function matchesGender(key, gender)
    local parsed = OPC.Appearance.ParseThumbnailKey(key)
    if not parsed then
        return false
    end
    return parsed.gender == (gender or "male")
end

function ThumbMap.SetLocalKeyList(list)
    localKeySet = {}
    if type(list) ~= "table" then
        -- PRESERVED: the key set is cleared, but localKeysCache is not, so LocalKeys() keeps returning the old keys.
        return
    end
    for _, key in ipairs(list) do
        if type(key) == "string" and key ~= "" then
            localKeySet[key] = true
        end
    end
    localKeysCache = nil
end

function ThumbMap.RegisterLocalKey(key)
    if type(key) ~= "string" or key == "" then
        return
    end
    if not localKeySet then
        localKeySet = {}
    end
    localKeySet[key] = true
    localKeysCache = nil
end

function ThumbMap.Invalidate()
    defaultCache = nil
    cdnDefaultCache = nil
    localCache = nil
    localKeysCache = nil
    defaultColorsCache = nil
    localColorsCache = nil
    ownerCache = nil
end

function ThumbMap.SetRemoteDefault(source)
    if type(source) ~= "table" then
        return
    end
    remoteDefault = remoteMapFrom(source)
    defaultCache = nil
    ownerCache = nil
end

function ThumbMap.SetRemoteCdnDefault(source)
    if type(source) ~= "table" then
        return
    end
    remoteCdnDefault = remoteMapFrom(source)
    cdnDefaultCache = nil
end

function ThumbMap.Default()
    if remoteDefault ~= nil then
        return remoteDefault
    end
    if defaultCache == nil then
        defaultCache = loadHashMap("default-hashmap.json")
    end
    return defaultCache
end

function ThumbMap.CdnDefault()
    if remoteCdnDefault ~= nil then
        return remoteCdnDefault
    end
    if cdnDefaultCache == nil then
        -- PRESERVED: this reads default-hashmap.json, the same file as Default(). Confirm the intended CDN file name.
        cdnDefaultCache = loadHashMap("default-hashmap.json")
    end
    return cdnDefaultCache
end

function ThumbMap.Local()
    if localCache == nil then
        localCache = loadHashMap("hashmap-local.json")
    end
    return localCache
end

function ThumbMap.DefaultColors()
    if defaultColorsCache == nil then
        defaultColorsCache = readJsonFile("default-colors.json") or {}
    end
    return defaultColorsCache
end

function ThumbMap.LocalColors()
    if localColorsCache == nil then
        localColorsCache = readJsonFile("colors.json") or {}
    end
    return localColorsCache
end

function ThumbMap.IsLocalKey(key)
    return type(key) == "string" and key ~= ""
end

function ThumbMap.LocalKeys()
    if localKeysCache ~= nil then
        return localKeysCache
    end

    local keys = {}
    localKeysCache = keys

    if type(localKeySet) == "table" then
        for key in pairs(localKeySet) do
            keys[key] = true
        end
        return keys
    end

    local manifest = readJsonFile("manifest.json")
    if manifest and type(manifest.keys) == "table" then
        for _, key in ipairs(manifest.keys) do
            if type(key) == "string" and key ~= "" then
                keys[key] = true
            end
        end
    end
    return keys
end

function ThumbMap.LocalKeysList()
    local list = {}
    for key in pairs(ThumbMap.LocalKeys()) do
        list[#list + 1] = key
    end
    table.sort(list)
    return list
end

function ThumbMap.ColorForKey(key)
    if not key then
        return nil
    end
    local localColor = ThumbMap.LocalColors()[key]
    if localColor then
        return localColor
    end
    return ThumbMap.DefaultColors()[key]
end

function ThumbMap.Merged()
    local result = emptyMap()
    for _, gender in ipairs({ "male", "female" }) do
        for key, value in pairs(ThumbMap.Default()[gender] or {}) do
            result[gender][key] = value
        end
        for key, value in pairs(ThumbMap.Local()[gender] or {}) do
            result[gender][key] = value
        end
    end
    return result
end

function ThumbMap.IsCdnHash(gender, rawHash)
    local hash = normalizeHash(rawHash)
    if not hash and type(rawHash) == "string" and rawHash ~= "" then
        hash = rawHash
    end
    if not hash then
        return false
    end

    local config = Config.Thumbnails or {}
    local cdn = config.Cdn
    if not (cdn and cdn.Enabled == true) then
        return false
    end
    if config.SkipCdnCapture == false then
        return false
    end

    local entry = ThumbMap.CdnDefault()[gender]
    if not entry then
        return nil
    end
    return entry[hash] ~= nil
end

function ThumbMap.ShouldSkipCdnCapture(gender, _, _, _, rawHash, name)
    local config = Config.Thumbnails or {}
    if config.SkipCdnCapture == false then
        return false
    end
    local cdn = config.Cdn
    if not (cdn and cdn.Enabled == true) then
        return false
    end

    local key = normalizeHash(rawHash)
    if not key and type(name) == "string" and name ~= "" then
        key = name
    end
    if not key then
        return false
    end

    local entry = ThumbMap.CdnDefault()[gender]
    local value = entry and entry[key]
    if not value then
        return false
    end
    return matchesGender(value, gender)
end

-- Builds thumbnail key -> hash for each gender, from Default() and then Local().
local function buildOwnerCache()
    local owners = emptyMap()
    for _, gender in ipairs({ "male", "female" }) do
        for hash, thumbKey in pairs(ThumbMap.Default()[gender] or {}) do
            owners[gender][thumbKey] = hash
        end
        for hash, thumbKey in pairs(ThumbMap.Local()[gender] or {}) do
            owners[gender][thumbKey] = hash
        end
    end
    return owners
end

function ThumbMap.KeyOwnerHash(gender, key)
    if not key then
        return nil
    end
    if ownerCache == nil then
        ownerCache = buildOwnerCache()
    end
    local owners = ownerCache[gender]
    local hash = owners and owners[key]
    if hash then
        return hash
    end
    return nil
end

function ThumbMap.ResolveKey(gender, kind, index, drawable, rawHash)
    local key = OPC.Appearance.ThumbnailKey(gender, kind, index, drawable, 0)

    local hash = rawHash
    if hash == nil then
        local engine = OPC.Engine
        if kind == "prop" then
            if engine then
                hash = engine.PropHash(index, drawable, 0)
            end
        elseif engine then
            hash = engine.ComponentHash(index, drawable, 0)
        end
    end

    if ThumbMap.IsLocalKey(key) then
        return key
    end

    local normalized = normalizeHash(hash)
    if normalized then
        local localMap = ThumbMap.Local()[gender]
        local localName = localMap and localMap[normalized]
        if localName then
            return localName
        end

        local defaultMap = ThumbMap.Default()[gender]
        local defaultName = defaultMap and defaultMap[normalized]
        if defaultName then
            return defaultName
        end

        local owner = ThumbMap.KeyOwnerHash(gender, key)
        if owner and owner ~= normalized then
            return nil
        end
    end

    return key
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
