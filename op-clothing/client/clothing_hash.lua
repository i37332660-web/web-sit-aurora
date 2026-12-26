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
local currentResource = nil
if GetCurrentResourceName then
    currentResource = GetCurrentResourceName()
end
if not currentResource then
    currentResource = EXPECTED_RESOURCE
end
if currentResource ~= EXPECTED_RESOURCE then
    return
end

OPC = OPC or {}
OPC.ClothingHash = OPC.ClothingHash or {}
local ClothingHash = OPC.ClothingHash

local function localPed()
    return PlayerPedId()
end

local function ensurePed(ped)
    if ped and ped ~= 0 and DoesEntityExist(ped) then
        return ped
    end
    return localPed()
end

local function countDrawables(ped, kind, slot)
    if kind == "prop" then
        return GetNumberOfPedPropDrawableVariations(ped, slot)
    end
    return GetNumberOfPedDrawableVariations(ped, slot)
end

local function countTextures(ped, kind, slot, drawable)
    if kind == "prop" then
        return GetNumberOfPedPropTextureVariations(ped, slot, drawable)
    end
    return GetNumberOfPedTextureVariations(ped, slot, drawable)
end

-- True when the game's hash for this slot/drawable/texture equals the expected hash.
local function matchesSlot(ped, kind, slot, drawable, texture, expected)
    local hash
    if kind == "prop" then
        hash = GetHashNameForProp(ped, slot, drawable, texture)
    else
        hash = GetHashNameForComponent(ped, slot, drawable, texture)
    end
    if not hash or hash == 0 then
        return false
    end
    return tostring(hash) == tostring(expected)
end

-- Clamps a drawable/texture pair to the variations the ped actually has.
local function clampVariation(ped, kind, slot, drawable, texture)
    local maxDrawable = countDrawables(ped, kind, slot) - 1
    if maxDrawable < 0 then
        if kind == "prop" then
            return -1, -1
        end
        return 0, 0
    end

    if drawable < 0 or drawable > maxDrawable then
        drawable = 0
    end

    local maxTexture = countTextures(ped, kind, slot, drawable) - 1
    if maxTexture < 0 then
        maxTexture = 0
    end
    if texture < 0 or texture > maxTexture then
        texture = 0
    end
    return drawable, texture
end

-- Works out the drawable and texture for one slot from a stored entry.
-- Callers always pass a numeric fallback (0 for components and hair, -1 for props).
local function resolveSlot(ped, kind, slot, entry, fallback)
    if type(entry) ~= "table" then
        return fallback, 0
    end

    local normalized = ClothingHash.NormalizeHash(entry.hash)
    if not normalized then
        local texture = math.floor(tonumber(entry.texture) or 0)
        if kind == "prop" and fallback == -1 then
            return -1, -1
        end
        return clampVariation(ped, kind, slot, fallback, texture)
    end

    if kind == "prop" then
        local drawable = entry.drawable
        if (drawable == nil or drawable == -1) and entry.hash == nil then
            return -1, -1
        end
    end

    local drawable = math.floor(tonumber(entry.drawable) or -1)
    local texture = math.floor(tonumber(entry.texture) or 0)
    if drawable >= 0 and matchesSlot(ped, kind, slot, drawable, texture, normalized) then
        return drawable, texture
    end

    local maxDrawable = countDrawables(ped, kind, slot) - 1
    for candidate = 0, maxDrawable do
        local maxTexture = countTextures(ped, kind, slot, candidate) - 1
        for candidateTexture = 0, maxTexture do
            if matchesSlot(ped, kind, slot, candidate, candidateTexture, normalized) then
                return candidate, candidateTexture
            end
        end
    end

    local fallbackTexture = math.floor(tonumber(entry.texture) or 0)
    if kind == "prop" and fallback == -1 then
        return -1, -1
    end
    return clampVariation(ped, kind, slot, fallback, fallbackTexture)
end

local function resolveAppearance(appearance, requestedPed)
    local data = OPC.Appearance.Validate(appearance)
    local ped = ensurePed(requestedPed)

    for _, componentId in ipairs(OPC.COMPONENT_IDS) do
        local entry = data.components[tostring(componentId)]
        if entry then
            local drawable, texture = resolveSlot(ped, "component", componentId, entry, 0)
            entry.drawable = drawable
            entry.texture = texture
        end
    end

    for _, propId in ipairs(OPC.PROP_IDS) do
        local entry = data.props[tostring(propId)]
        if entry then
            local drawable, texture = resolveSlot(ped, "prop", propId, entry, -1)
            entry.drawable = drawable
            entry.texture = texture
        end
    end

    local hair = data.hair
    if hair then
        local hairEntry = {
            drawable = hair.style,
            texture = hair.texture,
            hash = hair.hash,
        }
        local drawable, texture = resolveSlot(ped, "component", 2, hairEntry, 0)
        hair.style = drawable
        hair.texture = texture
    end

    data.version = ClothingHash.APPEARANCE_VERSION
    return data
end
ClothingHash.Resolve = resolveAppearance

local function enrichAppearance(appearance, requestedPed)
    local data = OPC.Appearance.Validate(appearance)
    local ped = ensurePed(requestedPed)

    for _, componentId in ipairs(OPC.COMPONENT_IDS) do
        local entry = data.components[tostring(componentId)]
        if entry then
            local drawable = entry.drawable or 0
            local texture = entry.texture or 0
            local hash = GetHashNameForComponent(ped, componentId, drawable, texture)
            entry.hash = ClothingHash.NormalizeHash(hash)
        end
    end

    for _, propId in ipairs(OPC.PROP_IDS) do
        local entry = data.props[tostring(propId)]
        if entry then
            if entry.drawable == -1 then
                entry.hash = nil
            else
                local hash = GetHashNameForProp(ped, propId, entry.drawable, entry.texture or 0)
                entry.hash = ClothingHash.NormalizeHash(hash)
            end
        end
    end

    local hair = data.hair
    if hair then
        local hash = GetHashNameForComponent(ped, 2, hair.style or 0, hair.texture or 0)
        hair.hash = ClothingHash.NormalizeHash(hash)
    end

    data.version = ClothingHash.APPEARANCE_VERSION
    return data
end
ClothingHash.Enrich = enrichAppearance

ClothingHash.EnrichCurrent = function()
    return ClothingHash.Enrich((OPC.Engine.GetCurrent()))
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
