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

-- Thumbnail store on the server: default and local hash maps, CDN skip map, and the list of done keys.
-- Screenshots are taken by the client. See captureThumbnail below for the current limit.

OPC = OPC or {}

local Thumbs = {}
OPC.ServerThumbs = Thumbs

local HASHMAP_LOCAL = 'thumbnails/hashmap-local.json'
local HASHMAP_DEFAULT = 'thumbnails/default-hashmap.json'
local MANIFEST = 'thumbnails/manifest.json'
local GENDERS = { male = true, female = true }

local cdnMap = nil
local cdnFetching = false

local function isGender(value)
    return GENDERS[value] == true
end

local function isHashString(value)
    return type(value) == 'string' and value:match('^%-?%d+$') ~= nil
end

local function isKey(value)
    return type(value) == 'string' and value ~= '' and value:match('^[%w_]+$') ~= nil
end

function Thumbs.ReadManifestKeys()
    local manifest = OPC.Store.read(MANIFEST) or {}
    local keys = {}
    if type(manifest.keys) == 'table' then
        for _, key in ipairs(manifest.keys) do
            if isKey(key) then
                keys[#keys + 1] = key
            end
        end
    end
    return keys
end

-- Values of the local hash map, one per key, as a list.
local function localKeyList(localMap)
    local seen, list = {}, {}
    for _, gender in ipairs({ 'male', 'female' }) do
        for _, key in pairs(localMap[gender] or {}) do
            if isKey(key) and not seen[key] then
                seen[key] = true
                list[#list + 1] = key
            end
        end
    end
    return list
end

local function readLocalMap()
    local data = OPC.Store.read(HASHMAP_LOCAL) or {}
    return {
        male = type(data.male) == 'table' and data.male or {},
        female = type(data.female) == 'table' and data.female or {},
    }
end

-- Merges hash → key entries into one gender of the local map and writes the file.
local function mergeLocal(gender, entries)
    local localMap = readLocalMap()
    local target = localMap[gender]
    local added = 0
    for hash, key in pairs(entries) do
        if isHashString(tostring(hash)) and isKey(key) then
            target[tostring(hash)] = key
            added = added + 1
        end
    end
    if added > 0 then
        OPC.Store.write(HASHMAP_LOCAL, localMap)
    end
    return localMap, added
end

-- Fetches the CDN hash map once. Returns the decoded table or nil.
local function cdnHashMap()
    local cdn = (Config.Thumbnails or {}).Cdn or {}
    if cdn.Enabled == false or not cdn.HashMapUrl then
        return nil
    end
    if cdnMap then
        return cdnMap
    end
    if cdnFetching then
        return nil
    end
    cdnFetching = true

    local p = promise.new()
    PerformHttpRequest(cdn.HashMapUrl, function(status, body)
        if status == 200 and type(body) == 'string' and body ~= '' then
            local ok, decoded = pcall(json.decode, body)
            if ok and type(decoded) == 'table' then
                cdnMap = decoded
            end
        else
            print(('^3[op-clothing] CDN hash map request failed (status %s)^7'):format(tostring(status)))
        end
        p:resolve(cdnMap)
    end, 'GET')

    local result = Citizen.Await(p)
    cdnFetching = false
    return result
end

-- ---------------------------------------------------------------------------
-- Events
-- ---------------------------------------------------------------------------

RegisterNetEvent('opc:server:requestThumbMap', function()
    local defaults = OPC.Store.read(HASHMAP_DEFAULT) or { male = {}, female = {} }
    TriggerClientEvent('opc:client:thumbMapData', source, defaults)
end)

-- Client screenshots are uploaded through the client; this server only answers the request.
-- The client has no capture path wired in this resource, so the request is answered as failed.
RegisterNetEvent('opc:server:captureThumbnail', function(key, token)
    print(('^3[op-clothing] thumbnail capture requested for %s but no capture backend is wired on the server^7'):format(tostring(key)))
    TriggerClientEvent('opc:client:thumbnailCaptureDone', source, key, false, token)
end)

RegisterNetEvent('opc:server:saveHashMap', function(gender, map, reload)
    if not isGender(gender) or type(map) ~= 'table' then
        return
    end
    mergeLocal(gender, map)
    if reload == true then
        TriggerClientEvent('opc:client:thumbMapReloaded', -1)
    end
end)

RegisterNetEvent('opc:server:saveHashMapLocal', function(gender, map)
    if not isGender(gender) or type(map) ~= 'table' then
        return
    end
    local localMap = mergeLocal(gender, map)
    TriggerClientEvent('opc:client:localThumbKeys', source, localKeyList(localMap))
end)

RegisterNetEvent('opc:server:reloadThumbStore', function()
    TriggerClientEvent('opc:client:thumbStoreReloaded', -1, Thumbs.ReadManifestKeys())
end)

-- ---------------------------------------------------------------------------
-- Callbacks
-- ---------------------------------------------------------------------------

Fr.RegisterServerCallback(OPC.CB.GetThumbCdnMap, function(_)
    return cdnHashMap()
end)

Fr.RegisterServerCallback(OPC.CB.GetThumbDoneKeys, function(_)
    return Thumbs.ReadManifestKeys()
end)

--[[
    ╔══════════════════════════════════════════════╗
    ║                                              ║
    ║          Cleaned & Fixed by Foxy.al          ║
    ║                                              ║
    ║             Posted by Fivevault.net          ║
    ║                                              ║
    ╚══════════════════════════════════════════════╝
]]
