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
OPC.Compat = OPC.Compat or {}
local Compat = OPC.Compat
local Appearance = OPC.Appearance

local MALE_MODEL = "mp_m_freemode_01"
local FEMALE_MODEL = "mp_f_freemode_01"

-- Overlay names used by Illenium-style data, mapped to this resource's overlay names.
local OVERLAY_NAME_ALIASES = {
    blemishes = "blemishes",
    beard = "beard",
    eyebrows = "eyebrows",
    ageing = "ageing",
    makeUp = "makeup",
    makeup = "makeup",
    blush = "blush",
    complexion = "complexion",
    sunDamage = "sundamage",
    sundamage = "sundamage",
    lipstick = "lipstick",
    moleAndFreckles = "moles",
    moles = "moles",
    chestHair = "chesthair",
    chesthair = "chesthair",
    bodyBlemishes = "bodyblem",
    bodyblem = "bodyblem",
}

-- This resource's overlay names mapped to the Illenium overlay names.
local ILLENIUM_OVERLAY_NAMES = {
    blemishes = "blemishes",
    beard = "beard",
    eyebrows = "eyebrows",
    ageing = "ageing",
    makeup = "makeUp",
    blush = "blush",
    complexion = "complexion",
    sundamage = "sunDamage",
    lipstick = "lipstick",
    moles = "moleAndFreckles",
    chesthair = "chestHair",
    bodyblem = "bodyBlemishes",
}

-- Illenium face feature names mapped to this resource's face feature names.
local FACE_FEATURE_ALIASES = {
    noseWidth = "noseWidth",
    nosePeakHigh = "noseHeight",
    nosePeakSize = "noseTip",
    noseBoneHigh = "noseBridge",
    nosePeakLowering = "noseBridgeShift",
    noseBoneTwist = "noseBridgeShift",
    eyeBrownHigh = "browHeight",
    eyeBrownForward = "browWidth",
    cheeksBoneHigh = "cheekboneHeight",
    cheeksBoneWidth = "cheekboneWidth",
    cheeksWidth = "cheeksWidth",
    eyesOpening = "eyes",
    lipsThickness = "lips",
    jawBoneWidth = "jawWidth",
    jawBoneBackSize = "jawHeight",
    chinBoneLowering = "chinPosition",
    chinBoneLenght = "chinLength",
    chinBoneSize = "chinWidth",
    chinHole = "chinShape",
    neckThickness = "neckWidth",
}

-- Clothing slot names used by QB outfits, mapped to a component or prop id.
local CLOTHING_SLOTS = {
    arms = { kind = "component", id = 3 },
    ["t-shirt"] = { kind = "component", id = 8 },
    torso2 = { kind = "component", id = 11 },
    pants = { kind = "component", id = 4 },
    vest = { kind = "component", id = 9 },
    shoes = { kind = "component", id = 6 },
    bag = { kind = "component", id = 5 },
    mask = { kind = "component", id = 1 },
    accessory = { kind = "component", id = 7 },
    decals = { kind = "component", id = 10 },
    hat = { kind = "prop", id = 0 },
    glass = { kind = "prop", id = 1 },
    ear = { kind = "prop", id = 2 },
    watch = { kind = "prop", id = 6 },
    bracelet = { kind = "prop", id = 7 },
}

-- Skinchanger component slots: id, drawable key, texture key.
local SKINCHANGER_COMPONENTS = {
    { id = 1, drawable = "mask_1", texture = "mask_2" },
    { id = 3, drawable = "arms", texture = "arms_2" },
    { id = 4, drawable = "pants_1", texture = "pants_2" },
    { id = 5, drawable = "bags_1", texture = "bags_2" },
    { id = 6, drawable = "shoes_1", texture = "shoes_2" },
    { id = 7, drawable = "chain_1", texture = "chain_2" },
    { id = 8, drawable = "tshirt_1", texture = "tshirt_2" },
    { id = 9, drawable = "bproof_1", texture = "bproof_2" },
    { id = 10, drawable = "decals_1", texture = "decals_2" },
    { id = 11, drawable = "torso_1", texture = "torso_2" },
}

-- Skinchanger prop slots: id, drawable key, texture key.
local SKINCHANGER_PROPS = {
    { id = 0, drawable = "helmet_1", texture = "helmet_2" },
    { id = 1, drawable = "glasses_1", texture = "glasses_2" },
    { id = 2, drawable = "ears_1", texture = "ears_2" },
    { id = 6, drawable = "watches_1", texture = "watches_2" },
    { id = 7, drawable = "bracelets_1", texture = "bracelets_2" },
}

-- Skinchanger overlays: name, then style, opacity, color and second color keys (color and second are optional).
local SKINCHANGER_OVERLAYS = {
    { "beard", "beard_1", "beard_2", "beard_3", "beard_4" },
    { "eyebrows", "eyebrows_1", "eyebrows_2", "eyebrows_3", "eyebrows_4" },
    { "ageing", "age_1", "age_2" },
    { "makeup", "makeup_1", "makeup_2", "makeup_3", "makeup_4" },
    { "blush", "blush_1", "blush_2", "blush_3", "blush_4" },
    { "complexion", "complexion_1", "complexion_2" },
    { "sundamage", "sun_1", "sun_2" },
    { "lipstick", "lipstick_1", "lipstick_2", "lipstick_3", "lipstick_4" },
    { "moles", "moles_1", "moles_2" },
    { "chesthair", "chest_1", "chest_2", "chest_3" },
    { "bodyblem", "bodyb_1", "bodyb_2" },
}

-- Skinchanger face keys mapped to face feature names.
local SKINCHANGER_FACE_FEATURES = {
    nose_1 = "noseWidth",
    nose_2 = "noseHeight",
    nose_3 = "noseLength",
    nose_4 = "noseBridge",
    nose_5 = "noseTip",
    nose_6 = "noseBridgeShift",
    eyebrows_5 = "browHeight",
    eyebrows_6 = "browWidth",
    cheeks_1 = "cheekboneHeight",
    cheeks_2 = "cheekboneWidth",
    cheeks_3 = "cheeksWidth",
    eye_squint = "eyes",
    jaw_1 = "jawWidth",
    jaw_2 = "jawHeight",
    chin_1 = "chinLength",
    chin_2 = "chinPosition",
    chin_3 = "chinWidth",
    chin_4 = "chinShape",
    neck_thickness = "neckWidth",
    lips_thickness = "lips",
    lip_thickness = "lips",
}

-- Face feature names mapped to Skinchanger face keys.
local TO_SKINCHANGER_FACE_FEATURES = {
    noseWidth = "nose_1",
    noseHeight = "nose_2",
    noseLength = "nose_3",
    noseBridge = "nose_4",
    noseTip = "nose_5",
    noseBridgeShift = "nose_6",
    browHeight = "eyebrows_5",
    browWidth = "eyebrows_6",
    cheekboneHeight = "cheeks_1",
    cheekboneWidth = "cheeks_2",
    cheeksWidth = "cheeks_3",
    eyes = "eye_squint",
    lips = "lips_thickness",
    jawWidth = "jaw_1",
    jawHeight = "jaw_2",
    chinLength = "chin_1",
    chinPosition = "chin_2",
    chinWidth = "chin_3",
    chinShape = "chin_4",
    neckWidth = "neck_thickness",
}

-- Default overlay definitions for QB overlays that are migrated from an unstyled state.
local HEAD_OVERLAY_DEFAULTS = {
    eyebrows = { name = "eyebrows", defaultTexture = 1 },
    beard = { name = "beard", defaultTexture = 1 },
    blush = { name = "blush", defaultTexture = 1 },
    lipstick = { name = "lipstick", defaultTexture = 1 },
    makeup = { name = "makeup", defaultTexture = 1 },
    ageing = { name = "ageing", defaultTexture = 0 },
}

-- QB face feature names mapped to their indices.
local QB_FACE_FEATURE_INDEX = {
    nose_0 = 0,
    nose_1 = 1,
    nose_2 = 2,
    nose_3 = 3,
    nose_4 = 4,
    nose_5 = 5,
    eyebrown_high = 6,
    eyebrown_forward = 7,
    cheek_1 = 8,
    cheek_2 = 9,
    cheek_3 = 10,
    eye_opening = 11,
    lips_thickness = 12,
    jaw_bone_width = 13,
    jaw_bone_back_lenght = 14,
    chimp_bone_lowering = 15,
    chimp_bone_lenght = 16,
    chimp_bone_width = 17,
    chimp_hole = 18,
    neck_thikness = 19,
}

-- Rcore face indices mapped to face feature names.
local RCORE_FACE_NAMES = {
    [0] = "noseWidth",
    [1] = "noseHeight",
    [2] = "noseTip",
    [3] = "noseBridge",
    [4] = "noseBridgeShift",
    [5] = "noseBridgeShift",
    [6] = "browHeight",
    [7] = "browWidth",
    [8] = "cheekboneHeight",
    [9] = "cheekboneWidth",
    [10] = "cheeksWidth",
    [11] = "eyes",
    [12] = "lips",
    [13] = "jawWidth",
    [14] = "jawHeight",
    [15] = "chinPosition",
    [16] = "chinLength",
    [17] = "chinWidth",
    [18] = "chinShape",
    [19] = "neckWidth",
}

-- Rcore overlay indices mapped to overlay names.
local RCORE_OVERLAY_NAMES = {
    [0] = "blemishes",
    [1] = "beard",
    [2] = "eyebrows",
    [3] = "ageing",
    [4] = "makeup",
    [5] = "blush",
    [6] = "complexion",
    [7] = "sundamage",
    [8] = "lipstick",
    [9] = "moles",
    [10] = "chesthair",
    [11] = "bodyblem",
}

local function asTable(value)
    if type(value) == "table" then
        return value
    end
    return {}
end

local function componentValue(drawable, texture)
    return {
        drawable = tonumber(drawable) or 0,
        texture = tonumber(texture) or 0,
    }
end

local function propValue(index, texture)
    local drawable = tonumber(index)
    if drawable == nil or drawable < 0 then
        return { drawable = -1, texture = -1 }
    end
    return {
        drawable = drawable,
        texture = tonumber(texture) or 0,
    }
end

local function overlayValue(style, opacity, color, secondColor)
    return {
        style = tonumber(style) or 0,
        opacity = tonumber(opacity) or 0.0,
        color = tonumber(color) or 0,
        secondColor = tonumber(secondColor) or 0,
    }
end

local function defaultOverlay()
    return overlayValue(0, 0.0, 0, 0)
end

local function clampUnit(value)
    local n = tonumber(value) or 0.0
    if n > 1.0 then
        n = n / 10.0
    end
    if n < 0.0 then
        return 0.0
    elseif n > 1.0 then
        return 1.0
    end
    return n
end

local function isUnstyledOverlay(overlay)
    if type(overlay) ~= "table" then
        return false
    end
    return math.floor(tonumber(overlay.style) or -1) == 0
end

-- Parses "a_b_c" style Rcore ids. Returns the second and third numeric parts.
local function parseRcoreIndex(value)
    if type(value) ~= "string" then
        return nil
    end
    local numbers = {}
    for part in string.gmatch(value, "[^_]+") do
        local n = tonumber(part)
        if n ~= nil then
            numbers[#numbers + 1] = n
        end
    end
    if #numbers < 3 then
        return nil
    end
    return numbers[2], numbers[3]
end

local function writeLegacyHeadBlend(result, headBlend)
    result.mom = headBlend.shapeFirst
    result.dad = headBlend.shapeSecond
    result.face = headBlend.shapeFirst
    result.skin = headBlend.skinFirst
    result.face_md_weight = math.floor((headBlend.shapeMix or 0) * 100)
    result.skin_md_weight = math.floor((headBlend.skinMix or 0) * 100)
end

-- Returns the model name for a hash, a numeric string or a model name.
function Compat.ModelFromHash(value)
    if type(value) == "string" then
        local number = tonumber(value)
        if number == nil then
            if value == "" then
                return MALE_MODEL
            end
            return value
        end
        value = number
    end
    if value and value == joaat(FEMALE_MODEL) then
        return FEMALE_MODEL
    end
    return MALE_MODEL
end

function Compat.FromIllenium(data)
    local result = Appearance.Default(data.model or MALE_MODEL)

    if type(data.components) == "table" then
        for _, entry in ipairs(data.components) do
            local id = entry.component_id or entry.id
            if id ~= nil then
                result.components[tostring(id)] = componentValue(entry.drawable, entry.texture)
            end
        end
    end

    if type(data.props) == "table" then
        for _, entry in ipairs(data.props) do
            local id = entry.prop_id or entry.id
            if id ~= nil then
                result.props[tostring(id)] = propValue(entry.drawable, entry.texture)
            end
        end
    end

    if type(data.hair) == "table" then
        local fallback = result.components["2"] or { drawable = 0, texture = 0 }
        local hair = {
            style = tonumber(data.hair.style) or fallback.drawable or 0,
            texture = tonumber(data.hair.texture) or fallback.texture or 0,
            color = tonumber(data.hair.color) or 0,
            highlight = tonumber(data.hair.highlight) or 0,
            fade = tonumber(data.hair.fade) or 0,
            fadeColor = tonumber(data.hair.fadeColor) or 0,
        }
        local fadeOpacity = tonumber(data.hair.fadeOpacity)
        if fadeOpacity == nil then
            fadeOpacity = hair.fade > 0 and 1.0 or 0.0
        end
        hair.fadeOpacity = fadeOpacity
        result.hair = hair
        result.components["2"] = componentValue(hair.style, hair.texture)
    end

    if type(data.headBlend) == "table" then
        local blend = data.headBlend
        result.headBlend = {
            shapeFirst = blend.shapeFirst or 0,
            shapeSecond = blend.shapeSecond or 0,
            shapeThird = 0,
            skinFirst = blend.skinFirst or 0,
            skinSecond = blend.skinSecond or 0,
            skinThird = 0,
            shapeMix = blend.shapeMix or 0.0,
            skinMix = blend.skinMix or 0.0,
            thirdMix = 0.0,
        }
    end

    if type(data.faceFeatures) == "table" then
        for key, value in pairs(data.faceFeatures) do
            local name = FACE_FEATURE_ALIASES[key]
            if name then
                result.faceFeatures[name] = tonumber(value) or 0.0
            end
        end
    end

    if type(data.headOverlays) == "table" then
        for key, overlay in pairs(data.headOverlays) do
            local name = OVERLAY_NAME_ALIASES[key]
            if name and type(overlay) == "table" then
                result.headOverlays[name] = overlayValue(overlay.style, overlay.opacity, overlay.color, overlay.secondColor)
            end
        end
    end

    result.eyeColor = tonumber(data.eyeColor) or 0

    if type(data.tattoos) == "table" then
        for key, tattoo in pairs(data.tattoos) do
            if type(tattoo) == "table" and #tattoo > 0 then
                result.tattoos[key] = tattoo
            end
        end
    end

    return result
end

function Compat.FromSkinchanger(data)
    local sexModel = (data.sex == 1 or data.sex == "f") and FEMALE_MODEL or MALE_MODEL
    local model = sexModel
    if type(data.model) == "string" then
        model = data.model
    elseif type(data.model) == "number" and data.model ~= joaat(FEMALE_MODEL) then
        model = MALE_MODEL
    end

    local result = Appearance.Default(model)

    if data.mom or data.dad or data.face then
        result.headBlend = {
            shapeFirst = data.face or data.mom or 0,
            shapeSecond = data.dad or data.face or 0,
            shapeThird = 0,
            skinFirst = data.skin or data.mom or 0,
            skinSecond = data.dad or data.skin or 0,
            skinThird = 0,
            shapeMix = (data.face_md_weight or 0) / 100.0,
            skinMix = (data.skin_md_weight or 0) / 100.0,
            thirdMix = 0.0,
        }
    end

    for _, slot in ipairs(SKINCHANGER_COMPONENTS) do
        if data[slot.drawable] ~= nil then
            result.components[tostring(slot.id)] = componentValue(data[slot.drawable], data[slot.texture] or 0)
        end
    end

    if data.hair_1 ~= nil then
        result.hair = {
            style = data.hair_1,
            texture = data.hair_2 or 0,
            color = data.hair_color_1 or 0,
            highlight = data.hair_color_2 or 0,
        }
        result.components["2"] = componentValue(data.hair_1, data.hair_2 or 0)
    end

    for _, slot in ipairs(SKINCHANGER_PROPS) do
        if data[slot.drawable] ~= nil then
            result.props[tostring(slot.id)] = propValue(data[slot.drawable], data[slot.texture] or 0)
        end
    end

    for _, overlay in ipairs(SKINCHANGER_OVERLAYS) do
        local name, styleKey, opacityKey, colorKey, secondKey = overlay[1], overlay[2], overlay[3], overlay[4], overlay[5]
        if data[styleKey] ~= nil then
            result.headOverlays[name] = overlayValue(
                data[styleKey],
                (data[opacityKey] or 0) / 10.0,
                data[colorKey],
                data[secondKey])
        end
    end

    if data.eye_color ~= nil then
        result.eyeColor = data.eye_color
    end

    for key, featureName in pairs(SKINCHANGER_FACE_FEATURES) do
        if data[key] ~= nil then
            result.faceFeatures[featureName] = (tonumber(data[key]) or 0) / 10.0
        end
    end

    return result
end

function Compat.ApplyQbEntry(result, slotName, value)
    local slot = CLOTHING_SLOTS[slotName]
    if not slot or type(value) ~= "table" then
        return
    end

    local drawable = value.item or value.drawable
    local texture = value.texture or 0
    if slot.kind == "component" then
        result.components[tostring(slot.id)] = componentValue(drawable, texture)
    else
        result.props[tostring(slot.id)] = propValue(drawable, texture)
    end
end

function Compat.FromQbOutfit(data)
    if type(data) == "string" then
        local ok, decoded = pcall(json.decode, data)
        if not ok or not decoded then
            data = {}
        else
            data = decoded
        end
    end

    local result = Appearance.Default(MALE_MODEL)
    for slotName, value in pairs(data or {}) do
        Compat.ApplyQbEntry(result, slotName, value)
    end
    return result
end

-- Fills in the default overlay where a migrated QB overlay is still unstyled.
-- Returns the data and whether anything changed.
function Compat.RepairMigratedQbOverlays(data)
    if type(data) ~= "table" then
        return data, false
    end
    local overlays = data.headOverlays
    if type(overlays) ~= "table" then
        return data, false
    end

    local changed = false
    for _, definition in pairs(HEAD_OVERLAY_DEFAULTS) do
        if isUnstyledOverlay(overlays[definition.name]) then
            overlays[definition.name] = defaultOverlay()
            changed = true
        end
    end
    return data, changed
end

function Compat.FromQbSkin(data, model)
    data = data or {}

    model = model or data.model or MALE_MODEL
    if type(model) ~= "string" or model == "" then
        model = Compat.ModelFromHash(model)
    end

    local result = Appearance.Default(model)

    for key, value in pairs(data) do
        Compat.ApplyQbEntry(result, key, value)
    end

    local face = asTable(data.face)
    local face2 = asTable(data.face2)
    local facemix = asTable(data.facemix)
    result.headBlend = {
        shapeFirst = tonumber(face.item) or 0,
        shapeSecond = tonumber(face2.item) or 0,
        shapeThird = 0,
        skinFirst = tonumber(face.texture) or 0,
        skinSecond = tonumber(face2.texture) or 0,
        skinThird = 0,
        shapeMix = clampUnit(facemix.shapeMix),
        skinMix = clampUnit(facemix.skinMix),
        thirdMix = 0.0,
    }

    if type(data.hair) == "table" and data.hair.item ~= nil then
        local colorValue = tonumber(data.hair.texture) or 0
        result.hair = {
            style = tonumber(data.hair.item) or 0,
            texture = 0,
            color = colorValue,
            highlight = colorValue,
        }
        result.components["2"] = componentValue(result.hair.style, 0)
    end

    for qbName, definition in pairs(HEAD_OVERLAY_DEFAULTS) do
        local source = data[qbName]
        if type(source) == "table" and source.item ~= nil then
            local index = math.floor(tonumber(source.item) or -1)
            if not (index < 0) and not (index >= 255) then
                local texture = math.floor(tonumber(source.texture) or 0)
                result.headOverlays[definition.name] = overlayValue(index, 1.0, texture, texture)
            else
                result.headOverlays[definition.name] = defaultOverlay()
            end
        end
    end

    local moles = data.moles
    if type(moles) == "table" and moles.item ~= nil then
        local index = math.floor(tonumber(moles.item) or -1)
        if index <= 0 then
            result.headOverlays.moles = defaultOverlay()
        else
            local opacity = tonumber(moles.texture) or 0
            if opacity > 1.0 then
                opacity = opacity / 10.0
            end
            result.headOverlays.moles = overlayValue(index, opacity, 0, 0)
        end
    end

    for qbName, featureIndex in pairs(QB_FACE_FEATURE_INDEX) do
        local source = data[qbName]
        if type(source) == "table" and source.item ~= nil then
            local featureName = OPC.FACE_FEATURES[featureIndex + 1]
            if featureName then
                result.faceFeatures[featureName] = (tonumber(source.item) or 0) / 10.0
            end
        end
    end

    local eye = data.eye_color
    if type(eye) == "table" and eye.item ~= nil then
        local value = math.floor(tonumber(eye.item) or 0)
        if value < 0 then
            value = 0
        end
        result.eyeColor = value
    end

    return result
end

function Compat.FromRcore(data, model)
    if type(data) == "string" then
        local ok, decoded = pcall(json.decode, data)
        if not ok or not decoded then
            data = {}
        else
            data = decoded
        end
    end
    data = data or {}

    local resolvedModel = model or data.ped_model or data.model
    local result = Appearance.Default(Compat.ModelFromHash(resolvedModel))

    if type(data.components) == "table" then
        for key, value in pairs(data.components) do
            local drawable, texture = parseRcoreIndex(value)
            if drawable ~= nil then
                result.components[tostring(key)] = componentValue(drawable, texture)
            end
        end
    end

    if type(data.props) == "table" then
        for key, value in pairs(data.props) do
            local drawable, texture = parseRcoreIndex(value)
            if drawable ~= nil then
                result.props[tostring(key)] = propValue(drawable, texture)
            end
        end
    end

    if type(data.hair) == "table" then
        local style, texture = parseRcoreIndex(data.hair.id)
        result.hair = {
            style = style or 0,
            texture = texture or 0,
            color = tonumber(data.hair.color1) or 0,
            highlight = tonumber(data.hair.color2) or 0,
        }
        result.components["2"] = componentValue(result.hair.style, result.hair.texture)
    end

    local blend = data.headblend or data.headBlend
    if type(blend) == "table" then
        result.headBlend = {
            shapeFirst = tonumber(blend.maleModel) or 0,
            shapeSecond = tonumber(blend.femaleModel) or 0,
            shapeThird = 0,
            skinFirst = tonumber(blend.maleTone) or 0,
            skinSecond = tonumber(blend.femaleTone) or 0,
            skinThird = 0,
            shapeMix = tonumber(blend.modelBlend) or 0.0,
            skinMix = tonumber(blend.toneBlend) or 0.0,
            thirdMix = 0.0,
        }
    end

    if type(data.faceFeatures) == "table" then
        for key, value in pairs(data.faceFeatures) do
            local featureName = RCORE_FACE_NAMES[tonumber(key)]
            if featureName then
                result.faceFeatures[featureName] = tonumber(value) or 0.0
            end
        end
    end

    local overlays = data.headOverlay or data.headOverlays
    if type(overlays) == "table" then
        for key, overlay in pairs(overlays) do
            local overlayName = RCORE_OVERLAY_NAMES[tonumber(key)]
            if overlayName and type(overlay) == "table" then
                result.headOverlays[overlayName] = overlayValue(overlay.id, overlay.opacity, overlay.color1, overlay.color2)
            end
        end
    end

    result.eyeColor = tonumber(data.eyeColor) or 0
    return result
end

function Compat.ToQbOutfitData(data)
    local validated = Appearance.ExtractClothing(Appearance.Validate(data))

    local outfit = {}
    for slotName, slot in pairs(CLOTHING_SLOTS) do
        local source
        if slot.kind == "component" then
            source = validated.components[tostring(slot.id)]
        else
            source = validated.props[tostring(slot.id)]
        end
        if source then
            outfit[slotName] = {
                item = source.drawable,
                texture = source.texture or 0,
            }
        end
    end
    return outfit
end

function Compat.ToQbClothingSkin(data)
    return Compat.ToQbOutfitData(data)
end

function Compat.DetectFormat(data)
    if type(data) ~= "table" then
        return "unknown"
    end

    if data.model and type(data.headBlend) == "table" and data.headBlend.shapeFirst ~= nil then
        local firstComponent = type(data.components) == "table" and data.components[1]
        local firstProp = type(data.props) == "table" and data.props[1]
        if not (type(firstComponent) == "table" or type(firstProp) == "table") then
            return "opc"
        end
    end

    if type(data.headblend) == "table" then
        if data.headblend.maleModel ~= nil or data.headblend.modelBlend ~= nil then
            return "rcore"
        end
    end
    if type(data.headOverlay) == "table" then
        return "rcore"
    end

    local firstComponent = type(data.components) == "table" and data.components[1]
    if type(firstComponent) == "table" and (firstComponent.component_id ~= nil
        or firstComponent.componentId ~= nil
        or firstComponent.id ~= nil
        or firstComponent.drawable ~= nil) then
        return "illenium"
    end

    local firstProp = type(data.props) == "table" and data.props[1]
    if type(firstProp) == "table" and (firstProp.prop_id ~= nil
        or firstProp.propId ~= nil
        or firstProp.id ~= nil
        or firstProp.drawable ~= nil) then
        return "illenium"
    end

    if data.tshirt_1 or data.torso_1 or data.pants_1 or data.hair_1 then
        return "skinchanger"
    end
    if data.outfitData then
        return "qb_outfit"
    end
    if type(data.pants) == "table" and (data.pants.item or data.pants.drawable) then
        return "qb_skin"
    end
    if type(data.components) == "table" or type(data.props) == "table" then
        return "opc_partial"
    end
    return "unknown"
end

function Compat.Convert(data)
    local format = Compat.DetectFormat(data)
    if format == "illenium" then
        return Compat.FromIllenium(data)
    end
    if format == "rcore" then
        return Compat.FromRcore(data, data.ped_model or data.model)
    end
    if format == "skinchanger" then
        return Compat.FromSkinchanger(data)
    end
    if format == "qb_outfit" then
        return Compat.FromQbOutfit(data.outfitData)
    end
    if format == "qb_skin" then
        return Compat.FromQbSkin(data)
    end
    return data
end

function Compat.Normalize(data)
    if type(data) ~= "table" then
        return nil
    end
    return Appearance.Validate(Compat.Convert(data))
end

function Compat.NormalizeClothing(data)
    local normalized = Compat.Normalize(data) or {}
    return Appearance.ExtractClothing(normalized)
end

function Compat.ToIllenium(data)
    local validated = Appearance.Validate(data)

    local components = {}
    for _, id in ipairs(OPC.COMPONENT_IDS) do
        local comp = validated.components[tostring(id)]
        if comp then
            components[#components + 1] = {
                component_id = id,
                drawable = comp.drawable,
                texture = comp.texture or 0,
            }
        end
    end

    local props = {}
    for _, id in ipairs(OPC.PROP_IDS) do
        local prop = validated.props[tostring(id)]
        if prop then
            props[#props + 1] = {
                prop_id = id,
                drawable = prop.drawable,
                texture = prop.texture or 0,
            }
        end
    end

    local headOverlays = {}
    for name, illeniumName in pairs(ILLENIUM_OVERLAY_NAMES) do
        local overlay = validated.headOverlays[name]
        if overlay then
            headOverlays[illeniumName] = {
                style = overlay.style,
                opacity = overlay.opacity,
                color = overlay.color,
                secondColor = overlay.secondColor,
            }
        end
    end

    -- PRESERVED: the original looks feature names up in the last key of the alias table, a string,
    -- so normal feature names never match and faceFeatures comes out empty.
    local faceLookupKey
    for key in pairs(FACE_FEATURE_ALIASES) do
        faceLookupKey = key
    end
    local faceFeatures = {}
    for key, value in pairs(validated.faceFeatures) do
        local hit = faceLookupKey[key]
        if hit then
            faceFeatures[hit] = value
        end
    end

    local hair = validated.hair
    return {
        model = validated.model,
        components = components,
        props = props,
        headBlend = validated.headBlend,
        faceFeatures = faceFeatures,
        headOverlays = headOverlays,
        hair = {
            style = hair.style,
            texture = hair.texture,
            color = hair.color,
            highlight = hair.highlight,
            fade = hair.fade or 0,
            fadeColor = hair.fadeColor or 0,
            fadeOpacity = hair.fadeOpacity or 0.0,
        },
        eyeColor = validated.eyeColor,
        tattoos = validated.tattoos or {},
    }
end

function Compat.ToSkinchanger(data)
    local validated = Appearance.Validate(data)

    local result = {}
    result.model = validated.model
    result.sex = validated.model == FEMALE_MODEL and 1 or 0

    if validated.headBlend then
        writeLegacyHeadBlend(result, validated.headBlend)
    end

    for _, slot in ipairs(SKINCHANGER_COMPONENTS) do
        local comp = validated.components[tostring(slot.id)]
        if comp then
            result[slot.texture] = comp.texture or 0
            result[slot.drawable] = comp.drawable
        end
    end

    if validated.hair then
        result.hair_1 = validated.hair.style
        result.hair_2 = validated.hair.texture or 0
        result.hair_color_1 = validated.hair.color or 0
        result.hair_color_2 = validated.hair.highlight or 0
    end

    result.eye_color = validated.eyeColor or 0

    for _, overlayDef in ipairs(SKINCHANGER_OVERLAYS) do
        local overlay = validated.headOverlays[overlayDef[1]]
        if overlay then
            result[overlayDef[2]] = overlay.style
            result[overlayDef[3]] = math.floor((overlay.opacity or 0) * 10)
            if overlayDef[4] then
                result[overlayDef[4]] = overlay.color
            end
            if overlayDef[5] then
                result[overlayDef[5]] = overlay.secondColor
            end
        end
    end

    for name, key in pairs(TO_SKINCHANGER_FACE_FEATURES) do
        local value = validated.faceFeatures[name]
        if value ~= nil then
            result[key] = math.floor((value or 0) * 10)
        end
    end

    return result
end

function Compat.PrepareInput(data)
    if Config and Config.Compat and Config.Compat.Enabled then
        local normalized = Compat.Normalize(data)
        if not normalized then
            normalized = Appearance.Validate(data)
        end
        return normalized
    end
    return Appearance.Validate(data)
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
