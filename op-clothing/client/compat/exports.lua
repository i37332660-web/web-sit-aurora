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

local EXPECTED_RESOURCE = "op-clothing"
local currentResource = GetCurrentResourceName and GetCurrentResourceName() or EXPECTED_RESOURCE
if currentResource ~= EXPECTED_RESOURCE then
    return
end

OPC = OPC or {}
OPC.Exports = OPC.Exports or {}

local Engine = OPC.Engine
local Compat = OPC.Compat
local Appearance = OPC.Appearance

local function enrichAppearance(appearance)
    local hash = OPC.ClothingHash
    if hash and hash.Enrich then
        return hash.Enrich(appearance)
    end
    return appearance
end

local function getCurrentAppearance(ped)
    local hash = OPC.ClothingHash
    if hash and hash.EnrichCurrent and (not ped or ped == PlayerPedId()) then
        return hash.EnrichCurrent()
    end
    return Engine.GetCurrent(ped)
end

local function resolveNetPed(netId)
    if not netId or netId == 0 then
        return PlayerPedId()
    end
    local entity = NetworkGetEntityFromNetworkId(netId)
    if entity and entity ~= 0 and DoesEntityExist(entity) then
        return entity
    end
    return nil
end

local function applyClothingPayload(payload, ped)
    ped = ped or PlayerPedId()
    local current = Engine.GetCurrent(ped)
    local input1, input2 = Compat.PrepareInput(payload)
    local extracted1, extracted2, extracted3 = Appearance.ExtractClothing(input1, input2)
    local merged = Appearance.MergeClothing(current, extracted1, extracted2, extracted3)
    Engine.ApplyClothing(merged, ped)
end

local function buildOptions(options, onComplete)
    if type(options) ~= "table" or not options then
        options = {}
    end
    if onComplete ~= nil then
        options.onComplete = onComplete
    end
    return options
end

local function openShop(shop)
    OPC.Shops.Open(shop)
end

local function applyOutfitExport(payload, ped)
    if type(payload) ~= "table" then
        return
    end
    applyClothingPayload(payload, ped)
end

local function applyIndexedSlots(ped, list, idField, slotField)
    if type(list) ~= "table" then
        return
    end
    local appearance = Engine.GetCurrent(ped)
    for _, item in ipairs(list) do
        local id = item[idField] or item.id
        if id ~= nil then
            appearance[slotField][tostring(id)] = {
                drawable = item.drawable,
                texture = item.texture or 0,
            }
        end
    end
    Engine.ApplyClothing(appearance, ped)
end

local function applyPedSection(ped, field, values)
    local appearance = Engine.GetCurrent(ped)
    local converted = Compat.FromIllenium({
        model = appearance.model,
        [field] = values or {},
        components = {},
        props = {},
    })
    for key, value in pairs(converted[field]) do
        appearance[field][key] = value
    end
    Engine.Apply(appearance, ped)
end

-- Net event handler for ApplyClothingTarget. Also the function that the
-- illenium getters below reach at runtime (see readIlleniumField).
local function applyClothingTargetHandler(netId, clothing)
    if type(clothing) ~= "table" then
        return
    end
    local ped = resolveNetPed(netId)
    if not ped then
        return
    end
    Engine.ApplyClothing(clothing, ped)
end

exports("OpenClothingShop", openShop)
exports("OpenBarber", openShop)
exports("OpenBarberShop", openShop)

exports("OpenTattooShop", function(shop)
    if not OPC.IsTattooSystemEnabled() then
        return
    end
    OPC.Shops.Open(shop)
end)

exports("OpenCharacterCreator", function(options, onComplete)
    OPC.CharCreator.Open(buildOptions(options, onComplete))
end)

exports("OpenSurgeon", function(options, onComplete)
    options = buildOptions(options, onComplete)
    if OPC.Menu and OPC.Menu.OpenSurgeon then
        OPC.Menu.OpenSurgeon(options)
    end
end)

exports("GetAppearance", function(ped)
    return getCurrentAppearance(ped)
end)

exports("SetAppearance", function(appearance, target)
    if type(appearance) ~= "table" then
        return
    end
    Engine.Apply(appearance, target)
end)

exports("SetPedSkin", function(ped, skin)
    -- Argument order kept from the original: the table check is on the second argument.
    if type(skin) ~= "table" then
        return
    end
    Engine.Apply(skin, ped)
end)

exports("SetClothing", function(clothing, ped)
    if type(clothing) ~= "table" then
        return
    end
    Engine.ApplyClothing(clothing, ped)
end)

exports("SaveAppearance", function()
    local appearance = enrichAppearance(Engine.GetCurrent())
    TriggerServerEvent(OPC.NET.SaveAppearance, appearance)
end)

exports("ApplyOutfit", applyOutfitExport)

exports("IsMenuOpen", function()
    return OPC.Menu.open == true
end)

exports("NormalizeAppearance", function(appearance)
    local result = Compat
    if result then
        result = Compat.Normalize(appearance)
    end
    return result
end)

exports("ConvertAppearance", function(appearance)
    local result = Compat
    if result then
        result = Compat.Convert(appearance)
    end
    return result
end)

exports("GetPlayerClothing", function(ped)
    local outfit, extra = getCurrentAppearance(ped)
    return Appearance.OutfitPayload(outfit, extra)
end)

exports("SetPlayerClothing", applyOutfitExport)

exports("StripPlayerClothing", function(ped)
    return Engine.StripClothing(ped)
end)

exports("DressPlayerClothing", function(clothing, ped)
    return Engine.DressClothing(clothing, ped)
end)

exports("IsPlayerClothingStripped", function(ped)
    return Engine.IsClothingStripped(ped)
end)

exports("OpenWardrobe", function()
    -- The original's options check always resolves to a fresh table,
    -- so the caller's argument is never forwarded.
    OPC.Menu.OpenWardrobe({})
end)

exports("ReloadAppearance", function()
    OPC.LoadAppearance()
end)

exports("WarmupClothingAssets", function(enabled)
    OPC.Engine.WarmupClothingAssets(enabled == true)
end)

if Config.Compat and Config.Compat.Enabled and Config.Compat.IlleniumExports then
    local appearanceProvider = OPC.Compat.Providers.appearance

    local function registerAppearanceExport(name, handler)
        OPC.Compat.RegisterExport(name, handler, appearanceProvider)
    end

    -- The illenium getters below reach a slot that the original reuses: it is
    -- reassigned later in the file to the ApplyClothingTarget handler. At runtime,
    -- they therefore call that handler with only the ped, which returns nothing.
    -- This is preserved as-is. See the reply for the one-line fix.
    local function readIlleniumField(ped, field)
        local appearance = applyClothingTargetHandler(ped)
        return appearance[field]
    end

    registerAppearanceExport("getPedModel", function(ped)
        ped = ped or PlayerPedId()
        return Engine.GetModelName(ped)
    end)

    registerAppearanceExport("getPedComponents", function(ped)
        ped = ped or PlayerPedId()
        return readIlleniumField(ped, "components")
    end)

    registerAppearanceExport("getPedProps", function(ped)
        ped = ped or PlayerPedId()
        return readIlleniumField(ped, "props")
    end)

    registerAppearanceExport("getPedHeadBlend", function(ped)
        ped = ped or PlayerPedId()
        return readIlleniumField(ped, "headBlend")
    end)

    registerAppearanceExport("getPedFaceFeatures", function(ped)
        ped = ped or PlayerPedId()
        return readIlleniumField(ped, "faceFeatures")
    end)

    registerAppearanceExport("getPedHeadOverlays", function(ped)
        ped = ped or PlayerPedId()
        return readIlleniumField(ped, "headOverlays")
    end)

    registerAppearanceExport("getPedHair", function(ped)
        ped = ped or PlayerPedId()
        return readIlleniumField(ped, "hair")
    end)

    registerAppearanceExport("getPedAppearance", function(ped)
        ped = ped or PlayerPedId()
        return applyClothingTargetHandler(ped)
    end)

    registerAppearanceExport("setPedAppearance", function(ped, appearance)
        if type(appearance) ~= "table" then
            return
        end
        Engine.Apply(appearance, ped)
    end)

    registerAppearanceExport("setPlayerAppearance", function(appearance)
        if type(appearance) ~= "table" then
            return
        end
        Engine.Apply(appearance, PlayerPedId())
    end)

    registerAppearanceExport("setPedComponents", function(ped, list)
        applyIndexedSlots(ped, list, "component_id", "components")
    end)

    registerAppearanceExport("setPedProps", function(ped, list)
        applyIndexedSlots(ped, list, "prop_id", "props")
    end)

    registerAppearanceExport("setPedComponent", function(ped, component)
        applyIndexedSlots(ped, { component }, "component_id", "components")
    end)

    registerAppearanceExport("setPedProp", function(ped, prop)
        applyIndexedSlots(ped, { prop }, "prop_id", "props")
    end)

    registerAppearanceExport("setPedHair", function(ped, hair)
        if type(hair) ~= "table" then
            return
        end
        local appearance = Engine.GetCurrent(ped)
        local oldHair = appearance.hair
        local newHair = {
            style = hair.style or oldHair.style,
            texture = hair.texture or oldHair.texture,
            color = hair.color or oldHair.color,
            highlight = hair.highlight or oldHair.highlight,
        }
        appearance.hair = newHair
        appearance.components["2"] = {
            drawable = newHair.style,
            texture = newHair.texture,
        }
        Engine.Apply(appearance, ped)
    end)

    registerAppearanceExport("setPedHeadBlend", function(ped, headBlend)
        local appearance = Engine.GetCurrent(ped)
        appearance.headBlend = headBlend
        Engine.Apply(appearance, ped)
    end)

    registerAppearanceExport("setPedFaceFeatures", function(ped, faceFeatures)
        applyPedSection(ped, "faceFeatures", faceFeatures)
    end)

    registerAppearanceExport("setPedHeadOverlays", function(ped, headOverlays)
        applyPedSection(ped, "headOverlays", headOverlays)
    end)

    registerAppearanceExport("setPedEyeColor", function(ped, eyeColor)
        local appearance = Engine.GetCurrent(ped)
        appearance.eyeColor = eyeColor
        Engine.Apply(appearance, ped)
    end)

    registerAppearanceExport("setPedTattoos", function(ped, tattoos)
        if not OPC.IsTattooSystemEnabled() then
            return
        end
        local appearance = Engine.GetCurrent(ped)
        appearance.tattoos = tattoos or {}
        Engine.Apply(appearance, ped)
    end)

    registerAppearanceExport("setPlayerModel", function(model)
        Engine.SetModel(model)
    end)

    registerAppearanceExport("startPlayerCustomization", function(callback)
        OPC.CharCreator.Open({
            onComplete = function(appearance)
                if type(callback) == "function" then
                    local illeniumAppearance, extra = Compat.ToIllenium(appearance)
                    callback(illeniumAppearance, extra)
                end
            end,
        })
    end)
end

RegisterNetEvent("op-clothing:client:openShop", openShop)

RegisterNetEvent("op-clothing:client:openWardrobe", function()
    -- Same as the export: the original's options check always yields a fresh table.
    OPC.Menu.OpenWardrobe({})
end)

RegisterNetEvent("op-clothing:client:openCharacterCreator", function()
    -- Same as the export: the original's options check always yields a fresh table.
    OPC.CharCreator.Open({})
end)

RegisterNetEvent("op-clothing:client:openJobLocker", function(job)
    if OPC.JobLockers then
        if OPC.JobLockers.OpenByJob then
            if type(job) == "string" then
                OPC.JobLockers.OpenByJob(job)
            end
        end
    else
        local resource = exports[OPC.RESOURCE_NAME]
        if resource then
            resource.OpenJobLocker(resource, job)
        end
    end
end)

RegisterNetEvent("op-clothing:client:reloadAppearance", function()
    OPC.LoadAppearance()
end)

RegisterNetEvent("op-clothing:client:saveAppearance", function()
    local current = Engine.GetCurrent()
    local enriched, extra = enrichAppearance(current)
    TriggerServerEvent(OPC.NET.SaveAppearance, enriched, extra)
end)

RegisterNetEvent(OPC.NET.ApplyAppearanceTarget, function(netId, appearance)
    if type(appearance) ~= "table" then
        return
    end
    local ped = resolveNetPed(netId)
    if not ped then
        return
    end
    Engine.Apply(appearance, ped)
end)

RegisterNetEvent(OPC.NET.ApplyClothingTarget, applyClothingTargetHandler)

--[[
    ╔══════════════════════════════════════════════╗
    ║                                              ║
    ║          Cleaned & Fixed by Foxy.al          ║
    ║                                              ║
    ║             Posted by Fivevault.net          ║
    ║                                              ║
    ╚══════════════════════════════════════════════╝
]]
