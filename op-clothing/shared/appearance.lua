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
OPC.Appearance = OPC.Appearance or {}
local Appearance = OPC.Appearance
local ClothingHash = OPC.ClothingHash

local COMPONENT_ID_KEYS = { "component_id", "componentId", "id" }
local PROP_ID_KEYS = { "prop_id", "propId", "id" }

local function clamp(value, minValue, maxValue)
    local n = tonumber(value) or 0
    if minValue > n then
        return minValue
    end
    if maxValue < n then
        return maxValue
    end
    return n
end

-- Re-keys a list of entries by the first id field each entry carries (as a string).
-- Returns the input unchanged when it is a table that is not a list of tables,
-- the re-keyed table when at least one entry had an id, and the input when none did.
local function keyedById(list, idKeys)
    if type(list) ~= "table" then
        return nil
    end
    if type(list[1]) ~= "table" then
        return list
    end

    local keyed = {}
    local found = false
    for _, entry in ipairs(list) do
        if type(entry) == "table" then
            local id
            for _, key in ipairs(idKeys) do
                if entry[key] ~= nil then
                    id = entry[key]
                    break
                end
            end
            if id ~= nil then
                keyed[tostring(id)] = entry
                found = true
            end
        end
    end

    if not found then
        return list
    end
    return keyed
end

local function propSlotFor(entry)
    local index = math.floor(tonumber(entry.drawable) or -1)
    if index < -1 then
        index = -1
    end
    if index == -1 then
        return { drawable = -1, texture = -1 }
    end
    return ClothingHash.PropSlotWithHash(index, entry.texture, entry.hash)
end

function Appearance.Default(model)
    local resolvedModel = model or "mp_m_freemode_01"

    local result = {}
    result.version = ClothingHash.APPEARANCE_VERSION
    result.model = resolvedModel
    result.headBlend = OPC.GetFreemodeHeadBlendDefault(resolvedModel)

    result.headOverlays = {}
    for name in pairs(OPC.HEAD_OVERLAYS) do
        result.headOverlays[name] = { style = 0, opacity = 0.0, color = 0, secondColor = 0 }
    end

    result.faceFeatures = {}
    for _, name in ipairs(OPC.FACE_FEATURES) do
        result.faceFeatures[name] = 0.0
    end

    result.components = {}
    for _, id in ipairs(OPC.COMPONENT_IDS) do
        result.components[tostring(id)] = { drawable = 0, texture = 0 }
    end

    result.props = {}
    for _, id in ipairs(OPC.PROP_IDS) do
        result.props[tostring(id)] = { drawable = -1, texture = -1 }
    end

    result.hair = {
        style = 0,
        texture = 0,
        color = 0,
        highlight = 0,
        fade = 0,
        fadeColor = 0,
        fadeOpacity = 0.0,
    }
    result.eyeColor = 0
    result.tattoos = {}
    return result
end

function Appearance.Validate(data)
    local model = type(data) == "table" and data.model or nil
    local result = Appearance.Default(model)
    if type(data) ~= "table" then
        return result
    end

    local version = tonumber(data.version)
    if version then
        result.version = math.floor(version)
    end

    if type(data.model) == "string" and data.model ~= "" then
        result.model = data.model
    end

    if type(data.headBlend) == "table" then
        local maxValue = OPC.GetHeadBlendParentRanges().max
        local source = data.headBlend
        local blend = {
            shapeFirst = math.floor(clamp(source.shapeFirst, 0, maxValue)),
            shapeSecond = math.floor(clamp(source.shapeSecond, 0, maxValue)),
            shapeThird = math.floor(clamp(source.shapeThird, 0, maxValue)),
            skinFirst = math.floor(clamp(source.skinFirst, 0, maxValue)),
            skinSecond = math.floor(clamp(source.skinSecond, 0, maxValue)),
            skinThird = math.floor(clamp(source.skinThird, 0, maxValue)),
            shapeMix = clamp(source.shapeMix, 0.0, 1.0),
            skinMix = clamp(source.skinMix, 0.0, 1.0),
            thirdMix = clamp(source.thirdMix, 0.0, 1.0),
        }
        result.headBlend = OPC.NormalizeHeadBlendForModel(result.model, blend)
    end

    if type(data.faceFeatures) == "table" then
        for _, name in ipairs(OPC.FACE_FEATURES) do
            local value = data.faceFeatures[name]
            if value ~= nil then
                result.faceFeatures[name] = clamp(value, -1.0, 1.0)
            end
        end
    end

    if type(data.headOverlays) == "table" then
        for name in pairs(OPC.HEAD_OVERLAYS) do
            local source = data.headOverlays[name]
            if type(source) == "table" then
                result.headOverlays[name] = {
                    style = math.floor(clamp(source.style, 0, 255)),
                    opacity = clamp(source.opacity, 0.0, 1.0),
                    color = math.floor(clamp(source.color, 0, 255)),
                    secondColor = math.floor(clamp(source.secondColor, 0, 255)),
                }
            end
        end
    end

    local components = keyedById(data.components, COMPONENT_ID_KEYS)
    if components then
        for _, id in ipairs(OPC.COMPONENT_IDS) do
            local entry = components[tostring(id)] or components[id]
            if type(entry) == "table" then
                result.components[tostring(id)] = ClothingHash.CopySlot(entry, { drawable = 0, texture = 0 })
            end
        end
    end

    local props = keyedById(data.props, PROP_ID_KEYS)
    if props then
        for _, id in ipairs(OPC.PROP_IDS) do
            local entry = props[tostring(id)] or props[id]
            if type(entry) == "table" then
                result.props[tostring(id)] = propSlotFor(entry)
            end
        end
    end

    if type(data.hair) == "table" then
        local slot = ClothingHash.CopySlot({
            drawable = data.hair.style,
            texture = data.hair.texture,
            hash = data.hair.hash,
        }, { drawable = 0, texture = 0 })

        local hair = {}
        hair.style = slot.drawable
        hair.texture = slot.texture
        hair.color = math.floor(clamp(data.hair.color, 0, 255))
        hair.highlight = math.floor(clamp(data.hair.highlight, 0, 255))
        hair.fade = math.max(0, math.floor(tonumber(data.hair.fade) or 0))
        hair.fadeColor = math.max(0, math.min(63, math.floor(tonumber(data.hair.fadeColor) or 0)))

        local fadeOpacity = tonumber(data.hair.fadeOpacity)
        if fadeOpacity == nil then
            fadeOpacity = (tonumber(data.hair.fade) or 0) > 0 and 1.0 or 0.0
        end
        hair.fadeOpacity = clamp(fadeOpacity, 0.0, 1.0)

        result.hair = hair
        if slot.hash then
            result.hair.hash = slot.hash
        end
    end

    result.eyeColor = math.floor(clamp(data.eyeColor, 0, 64))

    if type(data.tattoos) == "table" then
        for _, zone in ipairs(OPC.TATTOO_ZONES) do
            local list = data.tattoos[zone]
            if type(list) == "table" then
                local kept = {}
                for _, tattoo in ipairs(list) do
                    if type(tattoo) == "table" and tattoo.collection then
                        if tattoo.hashMale or tattoo.hashFemale then
                            kept[#kept + 1] = {
                                id = tattoo.id,
                                collection = tattoo.collection,
                                hashMale = tattoo.hashMale or "",
                                hashFemale = tattoo.hashFemale or "",
                                opacity = clamp(tattoo.opacity or 1.0, 0.1, 1.0),
                            }
                        end
                    end
                end
                if #kept > 0 then
                    result.tattoos[zone] = kept
                end
            end
        end
    end

    return result
end

function Appearance.ExtractClothing(data)
    local result = { components = {}, props = {} }
    if type(data) ~= "table" then
        return result
    end

    local components = keyedById(data.components, COMPONENT_ID_KEYS)
    for _, id in ipairs(OPC.COMPONENT_IDS) do
        local entry
        if components then
            entry = components[tostring(id)] or components[id]
        end
        if type(entry) == "table" then
            result.components[tostring(id)] = ClothingHash.CopySlot(entry, { drawable = 0, texture = 0 })
        end
    end

    local props = keyedById(data.props, PROP_ID_KEYS)
    for _, id in ipairs(OPC.PROP_IDS) do
        local entry
        if props then
            entry = props[tostring(id)] or props[id]
        end
        if type(entry) == "table" then
            result.props[tostring(id)] = propSlotFor(entry)
        end
    end

    return result
end

function Appearance.MergeClothing(base, source)
    local merged = Appearance.Validate(base)
    if type(source) ~= "table" then
        return merged
    end

    if type(source.components) == "table" then
        for key, entry in pairs(source.components) do
            if type(entry) == "table" then
                local name = tostring(key)
                merged.components[name] = ClothingHash.CopySlot(entry, merged.components[name] or { drawable = 0, texture = 0 })
            end
        end
    end

    if type(source.props) == "table" then
        for key, entry in pairs(source.props) do
            if type(entry) == "table" then
                merged.props[tostring(key)] = propSlotFor(entry)
            end
        end
    end

    return merged
end

function Appearance.OutfitPayload(data)
    return Appearance.ExtractClothing(data)
end

function Appearance.ThumbnailKey(gender, kind, index, drawable, texture)
    return string.format("%s_%s_%d_%d_%d",
        gender or "male",
        kind or "component",
        tonumber(index) or 0,
        tonumber(drawable) or 0,
        tonumber(texture) or 0)
end

function Appearance.ParseThumbnailKey(key)
    if type(key) ~= "string" or key == "" then
        return nil
    end
    local gender, kind, index, drawable, texture = string.match(key, "^(%a+)_(component|prop)_(%d+)_(%-?%d+)_(%d+)$")
    if not gender then
        return nil
    end
    return {
        gender = gender,
        kind = kind,
        index = tonumber(index),
        drawable = tonumber(drawable),
        texture = tonumber(texture),
    }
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
