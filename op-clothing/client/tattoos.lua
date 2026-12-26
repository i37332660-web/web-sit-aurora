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
OPC.Tattoos = OPC.Tattoos or {}
local Tattoos = OPC.Tattoos

local byId = {}
for _, entry in ipairs(Config.Tattoos or {}) do
    byId[entry.id] = entry
end

local function nonEmpty(value)
    return value and value ~= ""
end

-- Key for a tattoo entry: its id, or an orphan key built from its collection and hash.
local function tattooKey(entry)
    if type(entry) ~= "table" then
        return nil
    end
    if type(entry.id) == "string" and entry.id ~= "" then
        return entry.id
    end
    local hash = ""
    if nonEmpty(entry.hashMale) then
        hash = entry.hashMale
    elseif nonEmpty(entry.hashFemale) then
        hash = entry.hashFemale
    end
    if entry.collection and hash ~= "" then
        return string.format("orphan_%s_%s", entry.collection, hash)
    end
    return nil
end

local function tattooLabel(entry, id)
    local known = id and byId[id]
    if known and known.label then
        return known.label
    end
    if type(entry.label) == "string" and entry.label ~= "" then
        return entry.label
    end
    return TranslateIt("ui.unknown_tattoo")
end

local function matchesId(entry, id)
    return entry.id == id or tattooKey(entry) == id
end

-- First entry in the applied (engine) tattoo lists that matches id.
local function engineEntryFor(id)
    for _, list in pairs(OPC.Engine.tattoos) do
        for _, entry in ipairs(list) do
            if matchesId(entry, id) then
                return entry
            end
        end
    end
    return nil
end

local function buildShopData(shop)
    if not OPC.IsTattooSystemEnabled() then
        return { zones = {}, items = {} }
    end

    local zones = {}
    for _, zone in ipairs(Config.TattooZones or {}) do
        if zone.id ~= "ZONE_HAIR" then
            zones[#zones + 1] = { id = zone.id, order = zone.order or 0 }
        end
    end
    table.sort(zones, function(a, b)
        return a.order < b.order
    end)

    local isMale = OPC.Util.GetPedGender(PlayerPedId()) == "male"
    local applied = {}
    local items = {}

    for _, tattoo in ipairs(OPC.GetShopTattoos(shop)) do
        if tattoo.zone ~= "ZONE_HAIR" then
            local hash = (isMale and tattoo.hashMale) or tattoo.hashFemale
            if nonEmpty(hash) then
                applied[tattoo.id] = true
                items[#items + 1] = {
                    id = tattoo.id,
                    label = tattoo.label,
                    zone = tattoo.zone,
                    price = tattoo.price or OPC.ResolvePrice(shop, { id = "tattoo", module = "tattoo" }),
                    owned = Tattoos.IsApplied(tattoo.id),
                    opacity = Tattoos.GetOpacity(tattoo.id),
                }
            end
        end
    end

    -- Engine tattoos are not filtered by ZONE_HAIR here, unlike the shop tattoos above.
    for _, list in pairs(OPC.Engine.tattoos) do
        for _, entry in ipairs(list) do
            local key = tattooKey(entry)
            if key and not applied[key] then
                applied[key] = true
                local hash = (isMale and entry.hashMale) or entry.hashFemale
                if hash == "" then
                    hash = entry.hashMale or entry.hashFemale
                end
                if nonEmpty(hash) then
                    items[#items + 1] = {
                        id = key,
                        label = tattooLabel(entry, key),
                        zone = entry.zone or "ZONE_TORSO",
                        owned = true,
                        opacity = tonumber(entry.opacity) or 1.0,
                    }
                end
            end
        end
    end

    return { zones = zones, items = items }
end

local function clampOpacity(value)
    if value < 0.1 then
        return 0.1
    end
    if value > 1.0 then
        return 1.0
    end
    return value
end

Tattoos.Get = function(id)
    return byId[id]
end

Tattoos.BuildShopData = buildShopData

Tattoos.IsApplied = function(id)
    return engineEntryFor(id) ~= nil
end

Tattoos.GetOpacity = function(id)
    local entry = engineEntryFor(id)
    if not entry then
        return 1.0
    end
    local value = tonumber(entry.opacity)
    if value == nil then
        return 1.0
    end
    return clampOpacity(value)
end

Tattoos.Preview = function(id, opacityArg)
    if not OPC.IsTattooSystemEnabled() then
        return
    end

    local tattoo = byId[id]
    if Tattoos.IsApplied(id) then
        OPC.Engine.ApplyTattoos()
        return
    end
    if not tattoo then
        tattoo = engineEntryFor(id)
    end
    if not tattoo then
        OPC.Engine.ApplyTattoos()
        return
    end

    local ped = PlayerPedId()
    local isMale = OPC.Util.GetPedGender(ped) == "male"
    local hash = (isMale and tattoo.hashMale) or tattoo.hashFemale
    if hash == "" then
        hash = tattoo.hashMale or tattoo.hashFemale
    end
    if not (nonEmpty(hash) and nonEmpty(tattoo.collection)) then
        OPC.Engine.ApplyTattoos()
        return
    end

    local opacity = tonumber(opacityArg)
    if opacity == nil then
        opacity = tonumber(tattoo.opacity) or 1.0
    end
    opacity = clampOpacity(opacity)

    OPC.Engine.ApplyTattoosOnPed(ped, OPC.Engine.tattoos, {
        preview = {
            collection = tattoo.collection,
            overlay = hash,
            opacity = opacity,
        },
    })
end

Tattoos.Add = function(id, opacityArg)
    if not OPC.IsTattooSystemEnabled() then
        return false
    end

    local tattoo = byId[id]
    if not tattoo or Tattoos.IsApplied(id) then
        return false
    end

    local opacity = clampOpacity(tonumber(opacityArg) or 1.0)

    local zoneList = OPC.Engine.tattoos[tattoo.zone]
    if not zoneList then
        zoneList = {}
        OPC.Engine.tattoos[tattoo.zone] = zoneList
    end
    table.insert(zoneList, {
        id = tattoo.id,
        collection = tattoo.collection,
        hashMale = tattoo.hashMale or "",
        hashFemale = tattoo.hashFemale or "",
        opacity = opacity,
    })

    OPC.Engine.ApplyTattoos()
    return true
end

Tattoos.SetOpacity = function(id, value)
    if not OPC.IsTattooSystemEnabled() then
        return false
    end
    if type(id) ~= "string" or id == "" then
        return false
    end
    local opacityValue = tonumber(value)
    if opacityValue == nil then
        return false
    end
    opacityValue = clampOpacity(opacityValue)

    local found = false
    -- Sets every matching entry, unlike the read functions, which use the first match.
    for _, list in pairs(OPC.Engine.tattoos) do
        for _, entry in ipairs(list) do
            if matchesId(entry, id) then
                entry.opacity = opacityValue
                found = true
            end
        end
    end

    if found then
        OPC.Engine.ApplyTattoos()
    end
    return found
end

Tattoos.Remove = function(id)
    if not OPC.IsTattooSystemEnabled() then
        return false
    end

    local removed = false
    for zone, list in pairs(OPC.Engine.tattoos) do
        for i = #list, 1, -1 do
            if matchesId(list[i], id) then
                table.remove(list, i)
                removed = true
            end
        end
        if #list == 0 then
            OPC.Engine.tattoos[zone] = nil
        end
    end

    if removed then
        OPC.Engine.ApplyTattoos()
    end
    return removed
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
