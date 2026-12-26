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
OPC.Engine = OPC.Engine or {}
local Engine = OPC.Engine
local ClothingHash = OPC.ClothingHash

Engine.tattoos = {}
Engine.hairFade = 0
Engine.hairFadeColor = 0
Engine.hairFadeOpacity = 1.0
Engine.currentModel = nil
Engine.headBlend = Engine.headBlend or nil
Engine.hairColor = Engine.hairColor or nil
Engine.overlayColors = Engine.overlayColors or {}
Engine._clothingGen = Engine._clothingGen or {}

local TATTOO_BUDGET = 30
local HEAD_BLEND_NATIVE = 2830157900151113168
local WARMUP_MODELS = { "mp_m_freemode_01", "mp_f_freemode_01" }
local strippedOutfit = nil

---------------------------------------------------------------------------
-- Small helpers
---------------------------------------------------------------------------

local function localPed()
    return PlayerPedId()
end

local function resolvePed(netOrPed)
    if netOrPed == nil or netOrPed == 0 then
        return PlayerPedId(), true
    end
    if DoesEntityExist(netOrPed) then
        return netOrPed, netOrPed == PlayerPedId()
    end
    return nil, false
end
Engine.ResolvePed = resolvePed

local function prepareInput(data)
    if OPC.Compat and OPC.Compat.PrepareInput then
        return OPC.Compat.PrepareInput(data)
    end
    return OPC.Appearance.Validate(data)
end

local function bumpClothingGen(ped)
    local gens = Engine._clothingGen
    local current = gens[ped]
    if current then
        gens[ped] = current + 1
    end
end

local function applyHeadBlendData(ped, blend)
    if type(blend) ~= "table" then
        return
    end
    SetPedHeadBlendData(ped,
        math.floor(blend.shapeFirst or 0),
        math.floor(blend.shapeSecond or 0),
        math.floor(blend.shapeThird or 0),
        math.floor(blend.skinFirst or 0),
        math.floor(blend.skinSecond or 0),
        math.floor(blend.skinThird or 0),
        (blend.shapeMix or 0.0) + 0.0,
        (blend.skinMix or 0.0) + 0.0,
        (blend.thirdMix or 0.0) + 0.0,
        false)
end

local function applyHairColor(ped)
    if not OPC.Util.IsFreemode(ped) then
        return
    end
    local color, highlight
    if type(Engine.hairColor) == "table" then
        if Engine.hairColor.color ~= nil then
            color = Engine.hairColor.color
            highlight = Engine.hairColor.highlight
        end
    else
        color = GetPedHairColor(ped)
        highlight = GetPedHairHighlightColor(ped)
    end
    if color == nil then
        return
    end
    SetPedHairColor(ped, color, highlight or color)
end

local function refreshHeadAndHair(ped)
    if not OPC.Util.IsFreemode(ped) then
        return
    end
    if type(Engine.headBlend) ~= "table" then
        return
    end
    applyHeadBlendData(ped, Engine.headBlend)
    applyHairColor(ped)
end

local function paletteFor(name)
    if name == "makeup" or name == "blush" or name == "lipstick" then
        if OPC.OVERLAY_PALETTE.makeup then
            return OPC.OVERLAY_PALETTE.makeup
        end
    end
    return OPC.OVERLAY_PALETTE.hair
end

---------------------------------------------------------------------------
-- Tattoos and hair fade
---------------------------------------------------------------------------

-- Picks the hash for one tattoo entry on this ped's gender.
local function pickTattooHash(ped, entry)
    local hash
    if "male" == OPC.Util.GetPedGender(ped) and entry.hashMale then
        hash = entry.hashMale
    else
        hash = entry.hashFemale
    end
    if "" == hash then
        hash = entry.hashMale or entry.hashFemale
    end
    if not hash or "" == hash then
        return nil
    end
    return hash
end

-- Maps an opacity (0..1) to a whole number of layers, at least 1.
local function opacityToLevel(opacity)
    return math.max(1, math.floor((opacity or 1.0) * 10))
end

-- Scales the weights down to fit the total, keeping every weight at least 1
-- where possible. Returns the weights unchanged when they already fit.
local function scaleWeights(weights, total)
    local count = #weights
    if count == 0 or total <= 0 then
        return {}
    end
    local sum = 0
    for i = 1, count do
        sum = sum + weights[i]
    end
    if total >= sum then
        return weights
    end

    local scaled = {}
    local scaledSum = 0
    for i = 1, count do
        scaled[i] = math.max(1, math.floor(weights[i] * total / sum))
        scaledSum = scaledSum + scaled[i]
    end

    local index = count
    while total < scaledSum and index >= 1 do
        if scaled[index] > 1 then
            scaled[index] = scaled[index] - 1
            scaledSum = scaledSum - 1
        else
            index = index - 1
        end
    end

    index = count
    while total < scaledSum and index >= 1 do
        if scaled[index] > 0 then
            scaled[index] = scaled[index] - 1
            scaledSum = scaledSum - 1
        end
        index = index - 1
    end

    return scaled
end

-- Builds the list of overlay layers from the tattoo zones.
local function buildTattooList(ped, zones, skipHairZone)
    local result = {}
    for zone, entries in pairs(zones or {}) do
        if not skipHairZone or "ZONE_HAIR" ~= zone then
            for _, entry in ipairs(entries) do
                local overlay = pickTattooHash(ped, entry)
                if overlay and entry.collection and "" ~= entry.collection then
                    result[#result + 1] = {
                        collection = entry.collection,
                        overlay = overlay,
                        opacity = entry.opacity or 1.0,
                    }
                end
            end
        end
    end
    return result
end

local function addDecorations(ped, collection, overlay, count)
    if count <= 0 then
        return
    end
    local collectionHash = joaat(collection)
    local overlayHash = joaat(overlay)
    for _ = 1, count do
        AddPedDecorationFromHashes(ped, collectionHash, overlayHash)
    end
end

local function applyTattoosOnPed(ped, tattoos, options)
    if not ped or not DoesEntityExist(ped) then
        return
    end
    if not OPC.IsTattooSystemEnabled() then
        return
    end
    tattoos = tattoos or Engine.tattoos
    options = options or {}

    local reserve = tonumber(options.reserve) or 0
    if reserve < 0 then
        reserve = 0
    end

    ClearPedDecorations(ped)

    local gender = OPC.Util.GetPedGender(ped)
    if gender ~= "female" then
        gender = "male"
    end

    local fadeIndex = Engine.hairFade or 0
    local fadeColor = Engine.hairFadeColor or 0
    local fadeOpacity = Engine.hairFadeOpacity or 1.0

    local fade = options.fade
    if type(fade) == "table" then
        if fade.index ~= nil then
            fadeIndex = fade.index
        end
        if fade.color ~= nil then
            fadeColor = fade.color
        end
        if fade.opacity ~= nil then
            fadeOpacity = fade.opacity
        end
    elseif fade ~= nil then
        fadeIndex = fade
    end

    local clamped = OPC.HairFades and OPC.HairFades.Clamp(gender, fadeIndex)
    if not clamped then
        fadeIndex = 0
    end

    fadeColor = math.max(0, math.min(63, math.floor(tonumber(fadeColor) or 0)))

    local opacityNumber = tonumber(fadeOpacity)
    fadeOpacity = opacityNumber or fadeOpacity
    if not opacityNumber then
        fadeOpacity = 0.0
    end
    if fadeOpacity < 0 then
        fadeOpacity = 0
    end
    if fadeOpacity > 1 then
        fadeOpacity = 1
    end

    local resolved = nil
    if fadeIndex > 0 and fadeOpacity > 0.001 then
        resolved = OPC.HairFades.Resolve(gender, fadeIndex, fadeColor)
    end

    local fadeLevel = 0
    if resolved then
        fadeLevel = math.max(1, math.floor(fadeOpacity * 10))
    end
    if fadeLevel > 0 then
        reserve = math.max(reserve, fadeLevel)
    end

    local layers = buildTattooList(ped, tattoos, resolved ~= nil)

    local preview = options.preview
    local previewLevel = 0
    if preview and preview.collection and preview.overlay and "" ~= preview.overlay then
        previewLevel = opacityToLevel(preview.opacity)
        if reserve < previewLevel + fadeLevel then
            reserve = previewLevel + fadeLevel
        end
    end

    local remaining = math.max(0, TATTOO_BUDGET - reserve)

    local opacities = {}
    for i = 1, #layers do
        opacities[i] = opacityToLevel(layers[i].opacity)
    end
    local levels = scaleWeights(opacities, remaining)

    local used = 0
    for i = 1, #layers do
        local level = levels[i] or 0
        addDecorations(ped, layers[i].collection, layers[i].overlay, level)
        used = used + level
    end

    if resolved and fadeLevel > 0 then
        local available = math.max(0, TATTOO_BUDGET - used)
        local level = math.min(fadeLevel, available)
        addDecorations(ped, resolved.collection, resolved.overlay, level)
        used = used + level
    end

    if previewLevel > 0 then
        local available = math.max(0, TATTOO_BUDGET - used)
        addDecorations(ped, preview.collection, preview.overlay, math.min(previewLevel, available))
    end
end
Engine.ApplyTattoosOnPed = applyTattoosOnPed

local function applyStoredTattoos()
    applyTattoosOnPed(localPed(), Engine.tattoos, {
        fade = {
            index = Engine.hairFade,
            color = Engine.hairFadeColor,
            opacity = Engine.hairFadeOpacity,
        },
    })
end
Engine.ApplyTattoos = applyStoredTattoos

---------------------------------------------------------------------------
-- Reading the current appearance
---------------------------------------------------------------------------

local function getModelName(ped)
    local target = ped or localPed()
    if not ped or ped == PlayerPedId() then
        if Engine.currentModel then
            return Engine.currentModel
        end
    end
    local hash = GetEntityModel(target)
    local customPeds = OPC.CustomPeds
    if customPeds and customPeds.ModelFromHash then
        local model = customPeds.ModelFromHash(hash)
        if model then
            return model
        end
    end
    if hash == joaat("mp_f_freemode_01") then
        return "mp_f_freemode_01"
    end
    return "mp_m_freemode_01"
end
Engine.GetModelName = getModelName

local function getCurrentAppearance(requested)
    local ped, isLocal = resolvePed(requested)
    if not ped then
        return nil
    end

    local modelName = Engine.GetModelName(ped)
    local defaults = OPC.Appearance.Default(modelName)
    local target = defaults.headBlend

    local intPtrs = {}
    for i = 1, 6 do
        intPtrs[i] = Citizen.PointerValueIntInitialized(0)
    end
    local floatPtrs = {}
    for i = 1, 3 do
        floatPtrs[i] = Citizen.PointerValueFloatInitialized(0.0)
    end

    local shapeFirst, shapeSecond, shapeThird, skinFirst, skinSecond, skinThird,
        shapeMix, skinMix, thirdMix = Citizen.InvokeNative(HEAD_BLEND_NATIVE, ped,
            intPtrs[1], intPtrs[2], intPtrs[3], intPtrs[4], intPtrs[5], intPtrs[6],
            floatPtrs[1], floatPtrs[2], floatPtrs[3])

    target.shapeFirst = shapeFirst or 0
    target.shapeSecond = shapeSecond or 0
    target.shapeThird = shapeThird or 0
    target.skinFirst = skinFirst or 0
    target.skinSecond = skinSecond or 0
    target.skinThird = skinThird or 0
    target.shapeMix = shapeMix or 0.0
    target.skinMix = skinMix or 0.0
    target.thirdMix = thirdMix or 0.0

    local before = { target.shapeFirst, target.shapeSecond, target.skinFirst, target.skinSecond }
    local normalized = OPC.NormalizeHeadBlendForModel(modelName, target)
    for key, value in pairs(normalized) do
        target[key] = value
    end

    if isLocal then
        local after = { normalized.shapeFirst, normalized.shapeSecond, normalized.skinFirst, normalized.skinSecond }
        for i = 1, 4 do
            if before[i] ~= after[i] then
                applyHeadBlendData(ped, defaults.headBlend)
                break
            end
        end
    end

    for index, featureName in ipairs(OPC.FACE_FEATURES) do
        local value = GetPedFaceFeature(ped, index - 1)
        defaults.faceFeatures[featureName] = value or 0.0
    end

    for overlayName, overlayId in pairs(OPC.HEAD_OVERLAYS) do
        local _, style, _, color, secondColor, opacity = GetPedHeadOverlayData(ped, overlayId)
        if style == 255 then
            style = 0
            opacity = 0.0
        end
        defaults.headOverlays[overlayName] = {
            style = style or 0,
            opacity = opacity or 0.0,
            color = color or 0,
            secondColor = secondColor or 0,
        }
    end

    for _, componentId in ipairs(OPC.COMPONENT_IDS) do
        local drawable = GetPedDrawableVariation(ped, componentId)
        local texture = GetPedTextureVariation(ped, componentId)
        local hash = GetHashNameForComponent(ped, componentId, drawable, texture)
        defaults.components[tostring(componentId)] = ClothingHash.SlotWithHash(drawable, texture, hash)
    end

    for _, propId in ipairs(OPC.PROP_IDS) do
        local propIndex = GetPedPropIndex(ped, propId)
        if propIndex == -1 then
            defaults.props[tostring(propId)] = { drawable = -1, texture = -1 }
        else
            local texture = GetPedPropTextureIndex(ped, propId)
            local hash = GetHashNameForProp(ped, propId, propIndex, texture)
            defaults.props[tostring(propId)] = ClothingHash.PropSlotWithHash(propIndex, texture, hash)
        end
    end

    local hairStyle = GetPedDrawableVariation(ped, 2)
    local hairTexture = GetPedTextureVariation(ped, 2)
    local hairHash = GetHashNameForComponent(ped, 2, hairStyle, hairTexture)
    local hair = { style = hairStyle, texture = hairTexture }
    hair.color = GetPedHairColor(ped)
    hair.highlight = GetPedHairHighlightColor(ped)

    local fade, fadeColor, fadeOpacity = 0, 0, 0.0
    if isLocal then
        fade = Engine.hairFade or 0
        fadeColor = Engine.hairFadeColor or 0
        fadeOpacity = Engine.hairFadeOpacity or 0.0
    end
    hair.fade = fade
    hair.fadeColor = fadeColor
    hair.fadeOpacity = fadeOpacity
    defaults.hair = hair

    local normalizedHash = ClothingHash.NormalizeHash(hairHash)
    if normalizedHash then
        defaults.hair.hash = normalizedHash
    end

    defaults.eyeColor = GetPedEyeColor(ped)
    defaults.version = ClothingHash.APPEARANCE_VERSION
    defaults.tattoos = {}

    if isLocal then
        for zone, zoneTattoos in pairs(Engine.tattoos) do
            local list = {}
            for _, entry in ipairs(zoneTattoos) do
                list[#list + 1] = entry
            end
            if #list > 0 then
                defaults.tattoos[zone] = list
            end
        end
    end

    return defaults
end
Engine.GetCurrent = getCurrentAppearance

---------------------------------------------------------------------------
-- Writing an appearance to a ped
---------------------------------------------------------------------------

local function bumpAndCall(ped)
    bumpClothingGen(ped)
end

local function applyAppearance(ped, appearance, cache, options)
    options = options or {}
    local clothingOnly = options.clothingOnly
    local hair = appearance.hair

    if OPC.Util.IsFreemode(ped) and not clothingOnly then
        local blend = appearance.headBlend
        SetPedHeadBlendData(ped,
            blend.shapeFirst, blend.shapeSecond, blend.shapeThird,
            blend.skinFirst, blend.skinSecond, blend.skinThird,
            blend.shapeMix + 0.0, blend.skinMix + 0.0, blend.thirdMix + 0.0,
            false)
        for index, featureName in ipairs(OPC.FACE_FEATURES) do
            SetPedFaceFeature(ped, index - 1, appearance.faceFeatures[featureName] + 0.0)
        end
    end

    if not clothingOnly then
        for overlayName, overlay in pairs(appearance.headOverlays) do
            local overlayId = OPC.HEAD_OVERLAYS[overlayName]
            if overlayId then
                SetPedHeadOverlay(ped, overlayId, overlay.style, overlay.opacity + 0.0)
                SetPedHeadOverlayColor(ped, overlayId, paletteFor(overlayName), overlay.color, overlay.secondColor)
                if cache then
                    Engine.overlayColors[overlayName] = {
                        color = overlay.color,
                        secondColor = overlay.secondColor,
                    }
                end
            end
        end
    end

    for _, componentId in ipairs(OPC.COMPONENT_IDS) do
        local component = appearance.components[tostring(componentId)]
        if component then
            SetPedComponentVariation(ped, componentId, component.drawable, component.texture or 0, 0)
        end
    end

    for _, propId in ipairs(OPC.PROP_IDS) do
        local prop = appearance.props[tostring(propId)]
        if prop then
            if prop.drawable == -1 then
                ClearPedProp(ped, propId)
            else
                SetPedPropIndex(ped, propId, prop.drawable, prop.texture or 0, true)
            end
        end
    end

    if not clothingOnly then
        SetPedComponentVariation(ped, 2, hair.style, hair.texture, 0)
        SetPedHairColor(ped, hair.color, hair.highlight)
        if cache then
            Engine.hairColor = {
                color = hair.color,
                highlight = hair.highlight or hair.color,
            }
        end
        SetPedEyeColor(ped, appearance.eyeColor)

        local fadeIndex = math.max(0, math.floor(tonumber(hair.fade) or 0))
        local fadeColor = math.max(0, math.min(63, math.floor(tonumber(hair.fadeColor) or 0)))
        local fadeOpacity = tonumber(hair.fadeOpacity)
        if fadeOpacity == nil and not (fadeIndex > 0) then
            fadeOpacity = 0.0
        end
        if fadeOpacity < 0 then
            fadeOpacity = 0
        end
        if fadeOpacity > 1 then
            fadeOpacity = 1
        end
        if cache then
            Engine.hairFade = fadeIndex
            Engine.hairFadeColor = fadeColor
            Engine.hairFadeOpacity = fadeOpacity
        end
    end

    if OPC.IsTattooSystemEnabled() then
        if not clothingOnly then
            if type(appearance.tattoos) == "table" then
                local fade = {}
                fade.index = math.max(0, math.floor(tonumber(hair and hair.fade) or 0))
                fade.color = math.max(0, math.min(63, math.floor(tonumber(hair and hair.fadeColor) or 0)))
                fade.opacity = tonumber(hair and hair.fadeOpacity)
                if fade.opacity == nil then
                    if fade.index > 0 then
                        fade.opacity = 1.0
                    else
                        fade.opacity = 0.0
                    end
                end

                if cache then
                    Engine.tattoos = {}
                    for zone, zoneTattoos in pairs(appearance.tattoos) do
                        if not (fade.index > 0) or "ZONE_HAIR" ~= zone then
                            Engine.tattoos[zone] = {}
                            for _, entry in ipairs(zoneTattoos) do
                                local list = Engine.tattoos[zone]
                                list[#list + 1] = entry
                            end
                        end
                    end
                    applyTattoosOnPed(ped, Engine.tattoos, { fade = fade })
                else
                    applyTattoosOnPed(ped, appearance.tattoos, { fade = fade })
                end
            end
        elseif cache then
            applyTattoosOnPed(ped, Engine.tattoos, {
                fade = {
                    index = Engine.hairFade,
                    color = Engine.hairFadeColor,
                    opacity = Engine.hairFadeOpacity,
                },
            })
        end
    end
end

---------------------------------------------------------------------------
-- Clothing generation guard
---------------------------------------------------------------------------

local function bumpClothingGeneration(ped)
    bumpClothingGen(ped)
end

local function cancelClothingGuard(ped)
    if not ped or ped == 0 then
        ped = localPed()
    end
    bumpClothingGeneration(ped)
end
Engine.CancelClothingGuard = cancelClothingGuard

local function hasOutOfRangeVariation(ped, data)
    if type(data) ~= "table" then
        return false
    end
    for _, componentId in ipairs(OPC.COMPONENT_IDS) do
        local component = data.components[tostring(componentId)]
        if component then
            local drawable = math.floor(tonumber(component.drawable) or 0)
            if drawable > GetNumberOfPedDrawableVariations(ped, componentId) - 1 then
                return true
            end
        end
    end
    for _, propId in ipairs(OPC.PROP_IDS) do
        local prop = data.props[tostring(propId)]
        if prop then
            local drawable = math.floor(tonumber(prop.drawable) or -1)
            if drawable >= 0 and drawable > GetNumberOfPedPropDrawableVariations(ped, propId) - 1 then
                return true
            end
        end
    end
    return false
end

local function preloadVariationData(ped, data)
    if type(data) ~= "table" then
        return
    end
    for _, componentId in ipairs(OPC.COMPONENT_IDS) do
        local component = data.components[tostring(componentId)]
        if component then
            SetPedPreloadVariationData(ped, componentId,
                math.floor(tonumber(component.drawable) or 0),
                math.floor(tonumber(component.texture) or 0))
        end
    end
    for _, propId in ipairs(OPC.PROP_IDS) do
        local prop = data.props[tostring(propId)]
        if prop then
            local drawable = math.floor(tonumber(prop.drawable) or -1)
            if drawable >= 0 then
                SetPedPreloadPropData(ped, propId, drawable, math.floor(tonumber(prop.texture) or 0))
            end
        end
    end
end

local function applyClothingGuarded(ped, data, force, options)
    if type(data) ~= "table" or not ped or not DoesEntityExist(ped) then
        return
    end
    options = options or {}

    local model = GetEntityModel(ped)
    local netId = 0
    if NetworkGetEntityIsNetworked(ped) then
        local id = NetworkGetNetworkIdFromEntity(ped)
        if id then
            netId = id
        end
    end

    local generation = (Engine._clothingGen[ped] or 0) + 1
    Engine._clothingGen[ped] = generation

    local function isStillValid()
        if Engine._clothingGen[ped] ~= generation or not DoesEntityExist(ped) then
            return false
        end
        if GetEntityModel(ped) ~= model then
            return false
        end
        if not force and ped == PlayerPedId() then
            return false
        end
        if netId ~= 0 then
            if not NetworkGetEntityIsNetworked(ped) then
                return false
            end
            if NetworkGetNetworkIdFromEntity(ped) ~= netId then
                return false
            end
        end
        return true
    end

    local function resolvedData()
        local resolved = data
        if ClothingHash and ClothingHash.Resolve then
            resolved = ClothingHash.Resolve(OPC.Appearance.Validate(data), ped)
        end
        return resolved
    end

    CreateThread(function()
        local attempts = 0
        while isStillValid() and attempts < 120 do
            preloadVariationData(ped, data)
            if not hasOutOfRangeVariation(ped, data) then
                applyAppearance(ped, resolvedData(), force, options)
                if HasPedPreloadVariationDataFinished(ped) and HasPedPreloadPropDataFinished(ped) then
                    break
                end
            end
            attempts = attempts + 1
            Wait(250)
        end

        if isStillValid() then
            applyAppearance(ped, resolvedData(), force, options)
            ReleasePedPreloadVariationData(ped)
            ReleasePedPreloadPropData(ped)
        end

        if Engine._clothingGen[ped] == generation then
            Engine._clothingGen[ped] = nil
        end
    end)
end

---------------------------------------------------------------------------
-- Asset warmup
---------------------------------------------------------------------------

local function warmupClothingAssets(immediate)
    local function run()
        local ped = PlayerPedId()
        local x, y, z = table.unpack(GetEntityCoords(ped))
        for _, model in ipairs(WARMUP_MODELS) do
            local hash = OPC.Util.LoadModel(model)
            if hash then
                local probe = CreatePed(4, hash, x, y, z - 50.0, 0.0, false, false)
                if probe and DoesEntityExist(probe) then
                    SetEntityVisible(probe, false, false)
                    SetEntityCollision(probe, false, false)
                    FreezeEntityPosition(probe, true)
                    for _, componentId in ipairs(OPC.COMPONENT_IDS) do
                        GetNumberOfPedDrawableVariations(probe, componentId)
                    end
                    for _, propId in ipairs(OPC.PROP_IDS) do
                        GetNumberOfPedPropDrawableVariations(probe, propId)
                    end
                    Wait(50)
                    DeleteEntity(probe)
                end
                SetModelAsNoLongerNeeded(hash)
            end
        end
    end

    if immediate then
        run()
    else
        CreateThread(run)
    end
end
Engine.WarmupClothingAssets = warmupClothingAssets

---------------------------------------------------------------------------
-- Applying payloads
---------------------------------------------------------------------------

local function applyPayload(data, target)
    data = prepareInput(data)
    local ped, isLocal = resolvePed(target)
    if not ped then
        return
    end

    if isLocal then
        if type(data.model) == "string" and data.model ~= "" then
            Engine.currentModel = data.model
            local modelHash = joaat(data.model)
            if GetEntityModel(ped) ~= modelHash then
                local loaded = OPC.Util.LoadModel(data.model)
                if loaded then
                    SetPlayerModel(PlayerId(), loaded)
                    SetModelAsNoLongerNeeded(loaded)
                    ped = localPed()
                    SetPedDefaultComponentVariation(ped)
                    Wait(100)
                end
            end
        end
    end

    local validated = OPC.Appearance.Validate(data)
    local resolved = validated
    if ClothingHash and ClothingHash.Resolve then
        resolved = ClothingHash.Resolve(OPC.Appearance.Validate(data), ped)
    end

    applyAppearance(ped, resolved, isLocal, {})
    if isLocal then
        Engine.currentModel = data.model
    end

    local guardOptions = {}
    if isLocal then
        guardOptions.clothingOnly = true
    end
    applyClothingGuarded(ped, validated, isLocal, guardOptions)
end
Engine.Apply = applyPayload

local function applyClothingOnly(data, target)
    if type(data) ~= "table" then
        return
    end
    local ped, isLocal = resolvePed(target)
    if not ped then
        return
    end

    data = prepareInput(data)
    local validated = OPC.Appearance.Validate(data)
    local resolved = validated
    if ClothingHash and ClothingHash.Resolve then
        resolved = ClothingHash.Resolve(OPC.Appearance.Validate(data), ped)
    end

    applyAppearance(ped, resolved, isLocal, { clothingOnly = true })
    applyClothingGuarded(ped, validated, isLocal, { clothingOnly = true })
end
Engine.ApplyClothing = applyClothingOnly

---------------------------------------------------------------------------
-- Head, hair and overlay setters
---------------------------------------------------------------------------

local function primeHead(source)
    local ped = localPed()
    if not OPC.Util.IsFreemode(ped) then
        Engine.headBlend = nil
        return
    end

    local blend = nil
    if source then
        blend = source.headBlend
    end
    if type(blend) ~= "table" then
        local current = Engine.GetCurrent(ped)
        if current then
            blend = current.headBlend
        end
    end
    if type(blend) ~= "table" then
        return
    end

    Engine.headBlend = {
        shapeFirst = blend.shapeFirst,
        shapeSecond = blend.shapeSecond,
        shapeThird = blend.shapeThird,
        skinFirst = blend.skinFirst,
        skinSecond = blend.skinSecond,
        skinThird = blend.skinThird,
        shapeMix = blend.shapeMix,
        skinMix = blend.skinMix,
        thirdMix = blend.thirdMix,
    }

    local hair = source and source.hair
    if type(hair) == "table" then
        if hair.color ~= nil then
            Engine.hairColor = {
                color = hair.color,
                highlight = hair.highlight or hair.color,
            }
        end
    else
        Engine.hairColor = {
            color = GetPedHairColor(ped) or 0,
            highlight = GetPedHairHighlightColor(ped) or 0,
        }
    end

    applyHeadBlendData(ped, Engine.headBlend)
    applyHairColor(ped)
end
Engine.PrimeHead = primeHead

local function setComponentVariation(componentId, drawable, texture)
    local ped = localPed()
    bumpClothingGen(ped)
    SetPedComponentVariation(ped, componentId, drawable, texture or 0, 0)
end
Engine.SetComponent = setComponentVariation

local function setPropVariation(propId, drawable, texture)
    local ped = localPed()
    bumpClothingGen(ped)
    if drawable == -1 then
        ClearPedProp(ped, propId)
    else
        SetPedPropIndex(ped, propId, drawable, texture or 0, true)
    end
end
Engine.SetProp = setPropVariation

local function setHair(style, texture)
    local ped = localPed()
    bumpClothingGen(ped)
    SetPedComponentVariation(ped, 2, style, texture or 0, 0)
    local color = GetPedHairColor(ped)
    local highlight = GetPedHairHighlightColor(ped)
    if color then
        SetPedHairColor(ped, color, highlight or color)
    end
    applyStoredTattoos()
end
Engine.SetHair = setHair

local function setHairColor(color, highlight)
    local ped = localPed()
    bumpClothingGen(ped)
    if not highlight then
        highlight = color
    end
    Engine.hairColor = { color = color, highlight = highlight }
    SetPedHairColor(ped, color, highlight)
    refreshHeadAndHair(ped)
end
Engine.SetHairColor = setHairColor

local function setHairFade(index, opacity, color)
    local ped = localPed()
    bumpClothingGen(ped)

    local gender = OPC.Util.GetPedGender(ped)
    if gender ~= "female" then
        gender = "male"
    end

    if index ~= nil then
        Engine.hairFade = OPC.HairFades.Clamp(gender, index)
    end

    if opacity ~= nil then
        local numeric = tonumber(opacity)
        opacity = numeric or opacity
        if not numeric then
            opacity = 0.0
        end
        if opacity < 0 then
            opacity = 0
        end
        if opacity > 1 then
            opacity = 1
        end
        Engine.hairFadeOpacity = opacity
    elseif Engine.hairFade > 0 then
        local current = Engine.hairFadeOpacity
        if not current or current <= 0 then
            Engine.hairFadeOpacity = 1.0
        end
    end

    if color ~= nil then
        Engine.hairFadeColor = math.max(0, math.min(63, math.floor(tonumber(color) or 0)))
    end

    if Engine.hairFade == 0 then
        Engine.hairFadeOpacity = 0.0
    end

    Engine.tattoos.ZONE_HAIR = nil
    applyStoredTattoos()
end
Engine.SetHairFade = setHairFade

local function getHairFade()
    return Engine.hairFade or 0, Engine.hairFadeColor or 0, Engine.hairFadeOpacity or 0.0
end
Engine.GetHairFade = getHairFade

local function syncOverlayColorCache(appearance)
    local cache = {}
    Engine.overlayColors = cache

    local overlays = cache
    if appearance then
        overlays = appearance.headOverlays
    end
    if type(overlays) ~= "table" then
        return
    end

    for name, overlay in pairs(overlays) do
        if type(overlay) == "table" and OPC.HEAD_OVERLAYS[name] then
            local color = math.floor(tonumber(overlay.color) or 0)
            local secondColor = math.floor(tonumber(overlay.secondColor) or color)
            cache[name] = { color = color, secondColor = secondColor }
        end
    end
end
Engine.SyncOverlayColorCache = syncOverlayColorCache

local function setOverlay(name, style, opacity)
    local overlayId = OPC.HEAD_OVERLAYS[name]
    if not overlayId then
        return
    end
    local ped = localPed()
    bumpClothingGen(ped)

    local color, secondColor
    local cached = Engine.overlayColors[name]
    if cached then
        color = cached.color
        secondColor = cached.secondColor
    else
        local ok, _, colourType, first, second = GetPedHeadOverlayData(ped, overlayId)
        if ok and colourType and colourType ~= 0 then
            color = first or 0
            secondColor = first or second
            if not first and not second then
                secondColor = 0
            end
        else
            color = 0
            secondColor = 0
        end
        Engine.overlayColors[name] = {
            color = color,
            secondColor = secondColor or color,
        }
    end

    local opacityValue = opacity
    if opacityValue == nil then
        opacityValue = 1.0
    end
    SetPedHeadOverlay(ped, overlayId, style, opacityValue + 0.0)
    SetPedHeadOverlayColor(ped, overlayId, paletteFor(name), color, secondColor or color)
    refreshHeadAndHair(ped)
end
Engine.SetOverlay = setOverlay

local function setOverlayColor(name, color, secondColor)
    local overlayId = OPC.HEAD_OVERLAYS[name]
    if not overlayId then
        return
    end
    local ped = localPed()
    bumpClothingGen(ped)

    if not secondColor then
        secondColor = color
    end
    Engine.overlayColors[name] = { color = color, secondColor = secondColor }
    SetPedHeadOverlayColor(ped, overlayId, paletteFor(name), color, secondColor)

    local ok, style, _, _, _, opacity = GetPedHeadOverlayData(ped, overlayId)
    if ok and style and style ~= 255 then
        SetPedHeadOverlay(ped, overlayId, style, (opacity or 1.0) + 0.0)
        SetPedHeadOverlayColor(ped, overlayId, paletteFor(name), color, secondColor)
    end

    refreshHeadAndHair(ped)
end
Engine.SetOverlayColor = setOverlayColor

local function setFaceFeature(name, value)
    local ped = localPed()
    bumpClothingGen(ped)
    for index, featureName in ipairs(OPC.FACE_FEATURES) do
        if featureName == name then
            SetPedFaceFeature(ped, index - 1, (tonumber(value) or 0.0) + 0.0)
            refreshHeadAndHair(ped)
            return
        end
    end
end
Engine.SetFaceFeature = setFaceFeature

local function setEyeColor(color)
    local ped = localPed()
    bumpClothingGen(ped)
    SetPedEyeColor(ped, color)
    refreshHeadAndHair(ped)
end
Engine.SetEyeColor = setEyeColor

local function setHeadBlend(blend)
    if type(blend) ~= "table" then
        return
    end
    local ped = localPed()
    local modelName = Engine.GetModelName(ped)
    blend = OPC.NormalizeHeadBlendForModel(modelName, blend)

    applyHeadBlendData(ped, blend)
    Engine.headBlend = {
        shapeFirst = blend.shapeFirst,
        shapeSecond = blend.shapeSecond,
        shapeThird = blend.shapeThird,
        skinFirst = blend.skinFirst,
        skinSecond = blend.skinSecond,
        skinThird = blend.skinThird,
        shapeMix = blend.shapeMix,
        skinMix = blend.skinMix,
        thirdMix = blend.thirdMix,
    }
    applyHairColor(ped)
end
Engine.SetHeadBlend = setHeadBlend

local function setModel(model)
    local hash = OPC.Util.LoadModel(model)
    if not hash then
        return false
    end
    bumpClothingGen(localPed())

    SetPlayerModel(PlayerId(), hash)
    SetModelAsNoLongerNeeded(hash)

    local ped = localPed()
    SetPedDefaultComponentVariation(ped)
    Engine.tattoos = {}
    Engine.overlayColors = {}

    if OPC.Util.IsFreemode(ped) then
        local defaults = OPC.GetFreemodeHeadBlendDefault(model)
        applyHeadBlendData(ped, defaults)
        Engine.headBlend = {
            shapeFirst = defaults.shapeFirst,
            shapeSecond = defaults.shapeSecond,
            shapeThird = defaults.shapeThird,
            skinFirst = defaults.skinFirst,
            skinSecond = defaults.skinSecond,
            skinThird = defaults.skinThird,
            shapeMix = defaults.shapeMix,
            skinMix = defaults.skinMix,
            thirdMix = defaults.thirdMix,
        }
    else
        Engine.headBlend = nil
    end

    Engine.currentModel = model
    return true
end
Engine.SetModel = setModel

local function applySkinOnPed(ped, skin, clearProps)
    if type(skin) ~= "table" or not ped or not DoesEntityExist(ped) then
        return
    end
    for componentKey, value in pairs(skin) do
        SetPedComponentVariation(ped, tonumber(componentKey), tonumber(value) or 0, 0, 0)
    end
    if clearProps then
        for _, propId in ipairs(OPC.PROP_IDS) do
            ClearPedProp(ped, propId)
        end
    end
    if ped == PlayerPedId() then
        applyStoredTattoos()
    end
end
Engine.ApplySkinOnPed = applySkinOnPed

Engine.ApplySkin = function(skin, clearProps)
    applySkinOnPed(localPed(), skin, clearProps)
end

---------------------------------------------------------------------------
-- Stripping and dressing
---------------------------------------------------------------------------

local function stripClothing(requested)
    local ped, isLocal = resolvePed(requested)
    if not ped or not isLocal then
        return false
    end

    local config = Config.SkinPreview
    if not config then
        return false
    end

    strippedOutfit = OPC.Appearance.OutfitPayload(Engine.GetCurrent(ped))

    local gender = OPC.Util.GetPedGender(ped)
    local profile = config[gender] or config.male
    applySkinOnPed(ped, profile, config.ClearProps ~= false)
    return true
end
Engine.StripClothing = stripClothing

local function dressClothing(requested, outfit)
    local ped, isLocal = resolvePed(requested)
    if not ped or not isLocal then
        return false
    end

    local source = outfit or strippedOutfit
    if type(source) ~= "table" then
        return false
    end

    local input = source
    if type(outfit) == "table" and OPC.Compat then
        local prepared = OPC.Compat.PrepareInput(outfit)
        if prepared then
            input = prepared
        end
    end

    local current = Engine.GetCurrent(ped)
    local extracted1, extracted2 = OPC.Appearance.ExtractClothing(input)
    local merged = OPC.Appearance.MergeClothing(current, extracted1, extracted2)
    Engine.ApplyClothing(merged, ped)

    if not outfit then
        strippedOutfit = nil
    end
    return true
end
Engine.DressClothing = dressClothing

local function isClothingStripped(requested)
    local ped, isLocal = resolvePed(requested)
    if not ped or not isLocal then
        return false
    end
    return strippedOutfit ~= nil
end
Engine.IsClothingStripped = isClothingStripped

---------------------------------------------------------------------------
-- Ranges and hashes
---------------------------------------------------------------------------

local function getComponentRange(componentId, drawable)
    local ped = localPed()
    if not drawable then
        drawable = GetPedDrawableVariation(ped, componentId)
    end
    local range = {}
    range.drawableMax = GetNumberOfPedDrawableVariations(ped, componentId) - 1
    range.textureMax = GetNumberOfPedTextureVariations(ped, componentId, drawable) - 1
    return range
end
Engine.GetComponentRange = getComponentRange

local function getPropRange(propId, drawable)
    local ped = localPed()
    if not drawable then
        drawable = GetPedPropIndex(ped, propId)
    end
    local range = {}
    range.drawableMax = GetNumberOfPedPropDrawableVariations(ped, propId) - 1
    if drawable == -1 then
        range.textureMax = -1
    else
        range.textureMax = GetNumberOfPedPropTextureVariations(ped, propId, drawable) - 1
    end
    return range
end
Engine.GetPropRange = getPropRange

local function getOverlayMax(name)
    local overlayId = OPC.HEAD_OVERLAYS[name]
    if not overlayId then
        return 0
    end
    return GetPedHeadOverlayNum(overlayId) - 1
end
Engine.GetOverlayMax = getOverlayMax

Engine.ComponentHash = function(componentId, drawable, texture)
    return GetHashNameForComponent(localPed(), componentId, drawable or 0, texture or 0)
end

Engine.PropHash = function(propId, drawable, texture)
    return GetHashNameForProp(localPed(), propId, drawable or 0, texture or 0)
end

local hasCollectionNames = type(GetPedCollectionNameFromDrawable) == "function"

local function collectionKey(ped, gender, kind, slot, drawable)
    if not hasCollectionNames then
        return nil
    end
    if not ped or ped == 0 then
        ped = localPed()
    end

    local collection, localIndex
    if kind == "prop" then
        if type(GetPedCollectionNameFromPropIndex) ~= "function" or type(GetPedCollectionLocalIndexFromPropIndex) ~= "function" then
            return nil
        end
        collection = GetPedCollectionNameFromPropIndex(ped, slot, drawable)
        localIndex = GetPedCollectionLocalIndexFromPropIndex(ped, slot, drawable)
    else
        if type(GetPedCollectionLocalIndexFromDrawable) ~= "function" then
            return nil
        end
        collection = GetPedCollectionNameFromDrawable(ped, slot, drawable)
        localIndex = GetPedCollectionLocalIndexFromDrawable(ped, slot, drawable)
    end

    if collection and "" ~= collection and type(localIndex) == "number" and localIndex >= 0 then
        return string.format("col_%s_%s_%d_%s_%d", gender or "male", kind, slot, collection, localIndex)
    end
    return nil
end
Engine.CollectionKey = collectionKey

local function stableKey(ped, gender, kind, slot, drawable)
    if drawable == nil or drawable < 0 then
        return nil
    end
    if not ped or ped == 0 then
        ped = localPed()
    end

    local hash
    if kind == "prop" then
        hash = GetHashNameForProp(ped, slot, drawable, 0)
    end
    if not hash then
        hash = GetHashNameForComponent(ped, slot, drawable, 0)
    end
    if hash and hash ~= 0 then
        return tostring(hash)
    end

    local key = collectionKey(ped, gender, kind, slot, drawable)
    if not key then
        key = string.format("idx_%s_%s_%d_%d", gender or "male", kind, slot, drawable)
    end
    return key
end
Engine.StableKey = stableKey

Engine.GetHairColorCount = function()
    return GetNumHairColors()
end

Engine.GetMakeupColorCount = function()
    return GetNumMakeupColors()
end

Engine.GetEyeColorCount = function()
    return 32
end

Engine.GetColorRGB = function(ped, kind)
    local r, g, b
    if kind == "makeup" then
        r, g, b = GetPedMakeupRgbColor(ped)
    else
        r, g, b = GetPedHairRgbColor(ped)
    end
    return { r = r or 0, g = g or 0, b = b or 0 }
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
