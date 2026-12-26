

local function getRgbColors()
    local colors = {
        hair = {},
        makeUp = {}
    }

    for i = 0, GetNumHairColors() - 1 do
        colors.hair[i+1] = {GetPedHairRgbColor(i)}
    end

    for i = 0, GetNumMakeupColors() - 1 do
        colors.makeUp[i+1] = {GetPedMakeupRgbColor(i)}
    end

    return colors
end

local playerAppearance

local function getAppearance()
    if not playerAppearance then
        playerAppearance = client.getPedAppearance(cache.ped)
    end

    return playerAppearance
end
client.getAppearance = getAppearance

local function addToBlacklist(item, drawable, drawableId, blacklistSettings)
    if drawable == nil then return end
    if drawable == drawableId and item.textures and #item.textures > 0 then
        for i = 1, #item.textures do
            blacklistSettings.textures[#blacklistSettings.textures + 1] = item.textures[i]
        end
    end
    if not item.textures or #item.textures == 0 then
        blacklistSettings.drawables[#blacklistSettings.drawables + 1] = drawable
    end
end

local function listContains(items, item)
    for i = 1, #items do
        if items[i] == item then
            return true
        end
    end
    return false
end

local function listContainsAny(items, containedItems)
    for i = 1, #items do
        if listContains(containedItems, items[i]) then
            return true
        end
    end
    return false
end

local function allowedForPlayer(item, allowedAces)
    return (item.jobs and listContains(item.jobs, client.job.name)) or (item.gangs and listContains(item.gangs, client.gang.name)) or (item.aces and listContainsAny(item.aces, allowedAces) or (item.citizenids and listContains(item.citizenids, client.citizenid)))
end

local function filterPedModelsForPlayer(pedConfigs)
    if Config.OnlyFreemodePeds then
        return { "mp_m_freemode_01", "mp_f_freemode_01" }
    end

    local playerPeds = {}
    local allowedAces = lib.callback.await("illenium-appearance:server:GetPlayerAces", false)

    for i = 1, #pedConfigs do
        local config = pedConfigs[i]
        if (not config.jobs and not config.gangs and not config.aces and not config.citizenids) or allowedForPlayer(config, allowedAces) then
            for j = 1, #config.peds do
                playerPeds[#playerPeds + 1] = config.peds[j]
            end
        end
    end
    return playerPeds
end

local function filterTattoosByGender(tattoos)
    local filtered = {}
    local gender = client.getPedDecorationType()
    for k, v in pairs(tattoos) do
        filtered[k] = {}
        for i = 1, #v do
            local tattoo = v[i]
            if tattoo["hash" .. gender:gsub("^%l", string.upper)] ~= "" then
                filtered[k][#filtered[k] + 1] = tattoo
            end
        end
    end
    return filtered
end

local function filterBlacklistSettings(items, drawableId)
    local blacklistSettings = {
        drawables = {},
        textures = {}
    }

    local allowedAces = lib.callback.await("illenium-appearance:server:GetPlayerAces", false)

    for i = 1, #items do
        local item = items[i]
        if not allowedForPlayer(item, allowedAces) and item.drawables and #item.drawables > 0 then
            for j = 1, #item.drawables do
                addToBlacklist(item, item.drawables[j], drawableId, blacklistSettings)
            end
        end
    end

    return blacklistSettings
end

local function componentBlacklistMap(gender, componentId)
    local genderSettings = Config.Blacklist[gender].components
    if componentId == 1 then
        return genderSettings.masks
    elseif componentId == 3 then
        return genderSettings.upperBody
    elseif componentId == 4 then
        return genderSettings.lowerBody
    elseif componentId == 5 then
        return genderSettings.bags
    elseif componentId == 6 then
        return genderSettings.shoes
    elseif componentId == 7 then
        return genderSettings.scarfAndChains
    elseif componentId == 8 then
        return genderSettings.shirts
    elseif componentId == 9 then
        return genderSettings.bodyArmor
    elseif componentId == 10 then
        return genderSettings.decals
    elseif componentId == 11 then
        return genderSettings.jackets
    end

    return {}
end

local function propBlacklistMap(gender, propId)
    local genderSettings = Config.Blacklist[gender].props

    if propId == 0 then
        return genderSettings.hats
    elseif propId == 1 then
        return genderSettings.glasses
    elseif propId == 2 then
        return genderSettings.ear
    elseif propId == 6 then
        return genderSettings.watches
    elseif propId == 7 then
        return genderSettings.bracelets
    end

    return {}
end

local function getComponentSettings(ped, componentId)
    local drawableId = GetPedDrawableVariation(ped, componentId)
    local gender = client.getPedDecorationType()

    local blacklistSettings = {
        drawables = {},
        textures = {}
    }

    if client.isPedFreemodeModel(ped) then
        blacklistSettings = filterBlacklistSettings(componentBlacklistMap(gender, componentId), drawableId)
    end

    return {
        component_id = componentId,
        drawable = {
            min = 0,
            max = GetNumberOfPedDrawableVariations(ped, componentId) - 1
        },
        texture = {
            min = 0,
            max = GetNumberOfPedTextureVariations(ped, componentId, drawableId) - 1
        },
        blacklist = blacklistSettings
    }
end
client.getComponentSettings = getComponentSettings

local function getPropSettings(ped, propId)
    local drawableId = GetPedPropIndex(ped, propId)
    local gender = client.getPedDecorationType()

    local blacklistSettings = {
        drawables = {},
        textures = {}
    }

    if client.isPedFreemodeModel(ped) then
        blacklistSettings = filterBlacklistSettings(propBlacklistMap(gender, propId), drawableId)
    end

    local settings = {
        prop_id = propId,
        drawable = {
            min = -1,
            max = GetNumberOfPedPropDrawableVariations(ped, propId) - 1
        },
        texture = {
            min = -1,
            max = GetNumberOfPedPropTextureVariations(ped, propId, drawableId) - 1
        },
        blacklist = blacklistSettings
    }
    return settings
end
client.getPropSettings = getPropSettings

local function getHairSettings(ped)
    local colors = getRgbColors()
    local gender = client.getPedDecorationType()
    local blacklistSettings = {
        drawables = {},
        textures = {}
    }

    if client.isPedFreemodeModel(ped) then
        blacklistSettings = filterBlacklistSettings(Config.Blacklist[gender].hair, GetPedDrawableVariation(ped, 2))
    end

    local settings = {
        style = {
            min = 0,
            max = GetNumberOfPedDrawableVariations(ped, 2) - 1
        },
        color = {
            items = colors.hair
        },
        highlight = {
            items = colors.hair
        },
        texture = {
            min = 0,
            max = GetNumberOfPedTextureVariations(ped, 2, GetPedDrawableVariation(ped, 2)) - 1
        },
        blacklist = blacklistSettings
    }

    return settings
end
client.getHairSettings = getHairSettings

local function getAppearanceSettings()
    local ped = {
        model = {
            items = filterPedModelsForPlayer(Config.Peds.pedConfig)
        }
    }

    local tattoos = {
        items = filterTattoosByGender(Config.Tattoos),
        opacity = {
            min = 0.1,
            max = 1,
            factor = 0.1,
        }
    }

    local components = {}
    for i = 1, #constants.PED_COMPONENTS_IDS do
        components[i] = getComponentSettings(cache.ped, constants.PED_COMPONENTS_IDS[i])
    end

    local props = {}
    for i = 1, #constants.PED_PROPS_IDS do
        props[i] = getPropSettings(cache.ped, constants.PED_PROPS_IDS[i])
    end

    local headBlend = {
        shapeFirst = {
            min = 0,
            max = 45
        },
        shapeSecond = {
            min = 0,
            max = 45
        },
        shapeThird = {
            min = 0,
            max = 45
        },
        skinFirst = {
            min = 0,
            max = 45
        },
        skinSecond = {
            min = 0,
            max = 45
        },
        skinThird = {
            min = 0,
            max = 45
        },
        shapeMix = {
            min = 0,
            max = 1,
            factor = 0.1,
        },
        skinMix = {
            min = 0,
            max = 1,
            factor = 0.1,
        },
        thirdMix = {
            min = 0,
            max = 1,
            factor = 0.1,
        }
    }

    local size = #constants.FACE_FEATURES
    local faceFeatures = table.create(0, size)
    for i = 1, size do
        local feature = constants.FACE_FEATURES[i]
        faceFeatures[feature] = { min = -1, max = 1, factor = 0.1}
    end

    local colors = getRgbColors()

    local colorMap = {
        beard = colors.hair,
        eyebrows = colors.hair,
        chestHair = colors.hair,
        makeUp = colors.makeUp,
        blush = colors.makeUp,
        lipstick = colors.makeUp,
    }

    size = #constants.HEAD_OVERLAYS
    local headOverlays = table.create(0, size)

    for i = 1, size do
        local overlay = constants.HEAD_OVERLAYS[i]
        local settings = {
            style = {
                min = 0,
                max = GetPedHeadOverlayNum(i - 1) - 1
            },
            opacity = {
                min = 0,
                max = 1,
                factor = 0.1,
            }
        }

        if colorMap[overlay] then
            settings.color = {
                items = colorMap[overlay]
            }
        end

        headOverlays[overlay] = settings
    end

    local eyeColor = {
        min = 0,
        max = 30
    }

    return {
        ped = ped,
        components = components,
        props = props,
        headBlend = headBlend,
        faceFeatures = faceFeatures,
        headOverlays = headOverlays,
        hair = getHairSettings(cache.ped),
        eyeColor = eyeColor,
        tattoos = tattoos
    }
end
client.getAppearanceSettings = getAppearanceSettings

local config
function client.getConfig() return config end

-- ============================================================================
-- REDLINE camera system v2
-- One persistent scripted camera, tweened per frame with cubic easing. Any new
-- request retargets the tween mid-flight (no dropped transitions, no
-- interpolation locks) and every view carries its own FOV.
-- ============================================================================

local sessionActive = false
function client.isCustomizing() return sessionActive end

local currentCamera
local cameraHandle
local camCur -- { pos = vec3, look = vec3, fov = number }
local camTween -- { fromPos, fromLook, fromFov, toPos, toLook, toFov, t0, dur }
local camThreadActive = false
local cameraSide = 0 -- 0 = front, 1 = left swing, -1 = right swing
local camZoom = 1.0 -- user scroll zoom: distance multiplier along the view axis
local camHeight = 0.0 -- user vertical-drag offset (meters)
local camOrbit = 0.0 -- user horizontal orbit around the ped (degrees)

local function easeInOut(t)
    if t < 0.5 then
        return 4 * t * t * t
    end
    local f = 2 * t - 2
    return 1 + f * f * f * 0.5
end

local function vLerp(a, b, t)
    return vec3(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t)
end

local function cameraTargetFor(key, side)
    local camData = constants.CAMERAS[key] or constants.CAMERAS.default
    local off = camData.camOffset
    if side and side ~= 0 then
        local swing = constants.OFFSETS[key] or vec2(1.0, -0.5)
        off = vec3((off.x + swing.x) * side, off.y + swing.y, off.z)
    end

    -- user modifiers: dolly along the look->camera axis (scroll) + height (drag)
    local look = camData.lookAt
    local ox = look.x + (off.x - look.x) * camZoom
    local oy = look.y + (off.y - look.y) * camZoom
    local oz = look.z + (off.z - look.z) * camZoom + camHeight

    -- orbit: rotate the camera position around the ped's vertical axis
    if camOrbit ~= 0.0 then
        local rad = math.rad(camOrbit)
        local cosA, sinA = math.cos(rad), math.sin(rad)
        local rx = ox * cosA - oy * sinA
        local ry = ox * sinA + oy * cosA
        ox, oy = rx, ry
    end

    local pos = GetOffsetFromEntityInWorldCoords(cache.ped, ox, oy, oz)
    local lookPos = GetOffsetFromEntityInWorldCoords(cache.ped, look.x, look.y, look.z)
    return pos, lookPos, camData.fov or 40.0
end

local function ensureCamThread()
    if camThreadActive then return end
    camThreadActive = true
    CreateThread(function()
        while camTween and cameraHandle do
            local t = (GetGameTimer() - camTween.t0) / camTween.dur
            if t > 1.0 then t = 1.0 end
            local e = easeInOut(t)
            local pos = vLerp(camTween.fromPos, camTween.toPos, e)
            local look = vLerp(camTween.fromLook, camTween.toLook, e)
            local fov = camTween.fromFov + (camTween.toFov - camTween.fromFov) * e
            SetCamCoord(cameraHandle, pos.x, pos.y, pos.z)
            PointCamAtCoord(cameraHandle, look.x, look.y, look.z)
            SetCamFov(cameraHandle, fov)
            camCur = { pos = pos, look = look, fov = fov }
            if t >= 1.0 then
                camTween = nil
                break
            end
            Wait(0)
        end
        camThreadActive = false
    end)
end

local function setCamera(payload)
    local key = payload
    if type(payload) == "table" then key = payload.key end
    if type(key) ~= "string" then key = "default" end

    if key == "current" then
        key = currentCamera or "default"
    end
    if not constants.CAMERAS[key] then key = "default" end

    if key ~= currentCamera then
        -- fresh view: clear the user's zoom/height/orbit modifiers
        camZoom = 1.0
        camHeight = 0.0
        camOrbit = 0.0
    end

    currentCamera = key
    cameraSide = 0

    local toPos, toLook, toFov = cameraTargetFor(key, 0)

    if not cameraHandle then
        cameraHandle = CreateCameraWithParams("DEFAULT_SCRIPTED_CAMERA", toPos.x, toPos.y, toPos.z, 0.0, 0.0, 0.0, toFov, false, 0)
        PointCamAtCoord(cameraHandle, toLook.x, toLook.y, toLook.z)
        SetCamActive(cameraHandle, true)
        camCur = { pos = toPos, look = toLook, fov = toFov }
        return
    end

    camTween = {
        fromPos = camCur.pos,
        fromLook = camCur.look,
        fromFov = camCur.fov,
        toPos = toPos,
        toLook = toLook,
        toFov = toFov,
        t0 = GetGameTimer(),
        dur = 750,
    }
    ensureCamThread()
end
client.setCamera = setCamera

-- Cinematic depth of field: the ped stays sharp, the world behind it gets a
-- soft blur. SetUseHiDof must be requested every frame, hence the thread.
local function ensureDofThread()
    CreateThread(function()
        while sessionActive do
            if cameraHandle and camCur and Config.CameraDof ~= false then
                local pedPos = GetEntityCoords(cache.ped)
                local dist = #(camCur.pos - pedPos)
                SetCamUseShallowDofMode(cameraHandle, true)
                SetCamNearDof(cameraHandle, 0.2)
                SetCamFarDof(cameraHandle, dist + 1.6)
                SetCamDofStrength(cameraHandle, Config.CameraDofStrength or 0.35)
                SetUseHiDof()
            end
            Wait(0)
        end
    end)
end

-- interactive camera: scroll zoom + vertical-drag height (+ reset)
function client.cameraAdjust(zoomDelta, heightDelta, reset)
    if not cameraHandle or not currentCamera then return end
    if reset then
        camZoom = 1.0
        camHeight = 0.0
        camOrbit = 0.0
    else
        camZoom = math.min(2.3, math.max(0.45, camZoom + (zoomDelta or 0)))
        camHeight = math.min(0.8, math.max(-0.7, camHeight + (heightDelta or 0)))
    end
    local toPos, toLook, toFov = cameraTargetFor(currentCamera, cameraSide)
    camTween = {
        fromPos = camCur.pos,
        fromLook = camCur.look,
        fromFov = camCur.fov,
        toPos = toPos,
        toLook = toLook,
        toFov = toFov,
        t0 = GetGameTimer(),
        dur = reset and 450 or 170,
    }
    ensureCamThread()
end

-- orbit the CAMERA around the ped (the ped itself never moves); 1:1 snap for
-- responsive dragging — any in-flight tween is cancelled
function client.cameraOrbit(delta)
    if not cameraHandle or not currentCamera then return end
    camOrbit = (camOrbit + delta) % 360.0
    local toPos, toLook, toFov = cameraTargetFor(currentCamera, cameraSide)
    camTween = nil
    SetCamCoord(cameraHandle, toPos.x, toPos.y, toPos.z)
    PointCamAtCoord(cameraHandle, toLook.x, toLook.y, toLook.z)
    SetCamFov(cameraHandle, toFov)
    camCur = { pos = toPos, look = toLook, fov = toFov }
end

function client.rotateCamera(direction)
    if not cameraHandle or not currentCamera then return end
    local side = direction == "left" and 1 or -1
    cameraSide = (cameraSide == side) and 0 or side

    local toPos, toLook, toFov = cameraTargetFor(currentCamera, cameraSide)
    camTween = {
        fromPos = camCur.pos,
        fromLook = camCur.look,
        fromFov = camCur.fov,
        toPos = toPos,
        toLook = toLook,
        toFov = toFov,
        t0 = GetGameTimer(),
        dur = 650,
    }
    ensureCamThread()
end

-- ============================================================================
-- ped rotation: direct heading control (decoupled from the camera)
-- ============================================================================

local playerCoords
local headingTweenToken = 0

local function setHeadingDelta(delta)
    headingTweenToken = headingTweenToken + 1
    local ped = cache.ped
    SetEntityHeading(ped, (GetEntityHeading(ped) + delta) % 360.0)
end
client.setHeadingDelta = setHeadingDelta

-- kept for legacy callers (turn_around / rotate_left / rotate_right):
-- smoothly turns the ped by `angle` degrees without ever moving the camera.
local function pedTurn(ped, angle)
    headingTweenToken = headingTweenToken + 1
    local token = headingTweenToken
    local from = GetEntityHeading(ped)
    local target = from - angle
    local dur = math.min(600, math.max(180, math.abs(angle) * 3))
    local t0 = GetGameTimer()
    CreateThread(function()
        while sessionActive and token == headingTweenToken do
            local t = (GetGameTimer() - t0) / dur
            if t > 1.0 then t = 1.0 end
            SetEntityHeading(ped, (from + (target - from) * easeInOut(t)) % 360.0)
            if t >= 1.0 then return end
            Wait(0)
        end
    end)
end
client.pedTurn = pedTurn

-- ============================================================================
-- turntable, lighting, poses, compare, full apply
-- ============================================================================

local turntableActive = false
function client.setTurntable(enabled)
    if enabled == turntableActive then return end
    turntableActive = enabled and true or false
    if turntableActive then
        CreateThread(function()
            while turntableActive and sessionActive do
                SetEntityHeading(cache.ped, (GetEntityHeading(cache.ped) + 0.35) % 360.0)
                Wait(0)
            end
            turntableActive = false
        end)
    end
end

local originalClock

local function restoreClock()
    -- NetworkClearClockTimeOverride only exists on newer builds
    if type(NetworkClearClockTimeOverride) == "function" then
        NetworkClearClockTimeOverride()
    elseif originalClock then
        NetworkOverrideClockTime(originalClock.h, originalClock.m, 0)
    end
end

function client.setLightPreset(preset)
    local light = constants.LIGHTS[preset or "default"]
    ClearTimecycleModifier()
    if not light then
        restoreClock()
        return
    end
    if light.timecycle then
        SetTimecycleModifier(light.timecycle)
        SetTimecycleModifierStrength(light.strength or 1.0)
    end
    if light.hour then
        NetworkOverrideClockTime(light.hour, 0, 0)
    end
end

local poseActive = false
function client.setPose(id)
    local pose = id and constants.POSES[id] or nil
    ClearPedTasks(cache.ped)
    poseActive = pose ~= nil
    if not pose then
        TaskStandStill(cache.ped, -1)
        return
    end
    RequestAnimDict(pose.dict)
    local timeout = GetGameTimer() + 3000
    while not HasAnimDictLoaded(pose.dict) and GetGameTimer() < timeout do Wait(10) end
    if HasAnimDictLoaded(pose.dict) then
        TaskPlayAnim(cache.ped, pose.dict, pose.anim, 3.0, 3.0, -1, 1, 0.0, false, false, false)
    else
        poseActive = false
        TaskStandStill(cache.ped, -1)
    end
end

-- Applies a full appearance (model included) to the live ped mid-session.
-- Used by undo/redo, randomizer, drafts, DNA import and compare mode.
local function applyAppearanceFull(appearance)
    if not appearance then return end
    if appearance.model and GetEntityModel(cache.ped) ~= joaat(appearance.model) then
        local newPed = client.setPlayerModel(appearance.model)
        SetEntityHeading(newPed, client.getHeading() or GetEntityHeading(newPed))
        SetEntityInvincible(newPed, Config.InvincibleDuringCustomization)
        TaskStandStill(newPed, -1)
    end
    client.setPedAppearance(cache.ped, appearance)
end
client.applyAppearanceFull = applyAppearanceFull

function client.previewOriginal(enabled, current)
    if enabled then
        local snapshot = getAppearance()
        if snapshot then applyAppearanceFull(snapshot) end
    elseif current then
        applyAppearanceFull(current)
    end
end

local function wearClothes(data, typeClothes)
    local dataClothes = constants.DATA_CLOTHES[typeClothes]
    local animationsOn = dataClothes.animations.on
    local components = dataClothes.components[client.getPedDecorationType()]
    local appliedComponents = data.components
    local props = dataClothes.props[client.getPedDecorationType()]
    local appliedProps = data.props

    RequestAnimDict(animationsOn.dict)
    while not HasAnimDictLoaded(animationsOn.dict) do
        Wait(0)
    end

    for i = 1, #components do
        local componentId = components[i][1]
        for j = 1, #appliedComponents do
            local applied = appliedComponents[j]
            if applied.component_id == componentId then
                SetPedComponentVariation(cache.ped, componentId, applied.drawable, applied.texture, 2)
            end
        end
    end

    for i = 1, #props do
        local propId = props[i][1]
        for j = 1, #appliedProps do
            local applied = appliedProps[j]
            if applied.prop_id == propId then
                SetPedPropIndex(cache.ped, propId, applied.drawable, applied.texture, true)
            end
        end
    end

    TaskPlayAnim(cache.ped, animationsOn.dict, animationsOn.anim, 3.0, 3.0, animationsOn.duration, animationsOn.move, 0, false, false, false)
end
client.wearClothes = wearClothes

local function removeClothes(typeClothes)
    local dataClothes = constants.DATA_CLOTHES[typeClothes]
    local animationsOff = dataClothes.animations.off
    local components = dataClothes.components[client.getPedDecorationType()]
    local props = dataClothes.props[client.getPedDecorationType()]

    RequestAnimDict(animationsOff.dict)
    while not HasAnimDictLoaded(animationsOff.dict) do
        Wait(0)
    end

    for i = 1, #components do
        local component = components[i]
        SetPedComponentVariation(cache.ped, component[1], component[2], 0, 2)
    end

    for i = 1, #props do
        ClearPedProp(cache.ped, props[i][1])
    end

    TaskPlayAnim(cache.ped, animationsOff.dict, animationsOff.anim, 3.0, 3.0, animationsOff.duration, animationsOff.move, 0, false, false, false)
end
client.removeClothes = removeClothes

local playerHeading
function client.getHeading() return playerHeading end

local callback
function client.startPlayerCustomization(cb, conf)
    repeat Wait(0) until IsScreenFadedIn() and not IsPlayerTeleportActive() and not IsPlayerSwitchInProgress()

    playerAppearance = client.getPedAppearance(cache.ped)
    playerCoords = GetEntityCoords(cache.ped, true)
    playerHeading = GetEntityHeading(cache.ped)

    BackupPlayerStats()

    callback = cb
    config = conf
    sessionActive = true
    cameraSide = 0
    camZoom = 1.0
    camHeight = 0.0
    camOrbit = 0.0
    originalClock = { h = GetClockHours(), m = GetClockMinutes() }
    ensureDofThread()

    setCamera("default")
    SetNuiFocus(true, true)
    SetNuiFocusKeepInput(false)
    RenderScriptCams(true, false, 0, true, true)
    SetEntityInvincible(cache.ped, Config.InvincibleDuringCustomization)
    TaskStandStill(cache.ped, -1)

    if Config.HideRadar then DisplayRadar(false) end

    SendNuiMessage(json.encode({
        type = "appearance_display",
        payload = {
            asynchronous = Config.AsynchronousLoading
        }
    }))
end

function client.exitPlayerCustomization(appearance)
    sessionActive = false
    turntableActive = false
    camTween = nil
    ClearTimecycleModifier()
    restoreClock()
    if poseActive then
        ClearPedTasks(cache.ped)
        poseActive = false
    end
    if playerHeading then
        SetEntityHeading(cache.ped, playerHeading)
    end

    RenderScriptCams(false, false, 0, true, true)
    DestroyCam(cameraHandle, false)
    SetNuiFocus(false, false)

    if Config.HideRadar then DisplayRadar(true) end

    ClearPedTasksImmediately(cache.ped)
    SetEntityInvincible(cache.ped, false)

    SendNuiMessage(json.encode({
        type = "appearance_hide",
        payload = {}
    }))

    if not appearance then
        client.setPlayerAppearance(getAppearance())
    else
        client.setPedTattoos(cache.ped, appearance.tattoos)
    end

    RestorePlayerStats()

    if callback then
        callback(appearance)
    end

    callback = nil
    config = nil
    playerAppearance = nil
    playerCoords = nil
    cameraHandle = nil
    currentCamera = nil
    camCur = nil
    originalClock = nil
end

AddEventHandler("onResourceStop", function(resource)
    if resource == GetCurrentResourceName() then
        SetNuiFocus(false, false)
        SetNuiFocusKeepInput(false)
    end
end)

exports("startPlayerCustomization", client.startPlayerCustomization)

