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
OPC.Thumbnails = OPC.Thumbnails or {}
local Thumbs = OPC.Thumbnails

-- Session state
local busy = false
local savedState = nil          -- ped snapshot taken before a capture session
local camHandle = nil
local camKey = nil              -- key of the slot the camera is currently framing
local baseHeading = nil
local headingOffset = 0.0
local loopActive = false
local pendingCaptures = {}      -- key -> { p = promise, token = number }
local adjust = nil              -- camera nudge offsets
local adjustSession = nil       -- { ped, kind, id }
local adjustWaiter = nil
local captureSeq = 0
local warnedHeadDrawable = false
local ADJUST_STEP = { dZ = 0.06, dYaw = 12.0, dDist = 0.12, dPitch = 4.0 }

local function cacheThumb(key, bust, dataUrl, colorBucket)
    OPC.ThumbCacheBust = OPC.ThumbCacheBust or {}
    OPC.ThumbCacheBust[key] = bust
    if dataUrl and dataUrl ~= "" then
        OPC.ThumbInline = OPC.ThumbInline or {}
        OPC.ThumbInline[key] = dataUrl
    end
    SendNUIMessage({
        action = OPC.NUI.UpdateGalleryThumb,
        data = {
            key = key,
            bust = bust,
            dataUrl = dataUrl,
            colorBucket = colorBucket,
        },
    })
end

local function thumbConfig()
    return (Config and Config.Thumbnails) or {}
end

local function screenshotBackend()
    local shot = thumbConfig().Screenshot or {}
    local backend = shot.Backend
    if backend == "screenshot-basic" or backend == "screenshot_basic" then
        return "screenshot-basic"
    end
    return "screencapture"
end

local function screenshotResource()
    local shot = thumbConfig().Screenshot or {}
    if type(shot.Resource) == "string" and shot.Resource ~= "" then
        return shot.Resource
    end
    return screenshotBackend()
end

local function screenshotReady()
    return GetResourceState(screenshotResource()) == "started"
end

local function isStarted(name)
    return GetResourceState(name) == "started"
end

local function setWeatherSync(enabled)
    if isStarted("qb-weathersync") or isStarted("qbx_weathersync") then
        TriggerEvent(enabled and "qb-weathersync:client:EnableSync" or "qb-weathersync:client:DisableSync")
    elseif isStarted("weathersync") then
        TriggerEvent("weathersync:toggleSync")
    elseif isStarted("cd_easytime") then
        TriggerEvent("cd_easytime:PauseSync", enabled)
    elseif isStarted("vSync") or isStarted("Renewed-Weathersync") then
        TriggerEvent("vSync:toggle", enabled)
    end
end

local function setClearWeather()
    SetRainLevel(0.0)
    ClearOverrideWeather()
    ClearWeatherTypePersist()
    SetWeatherTypePersist("EXTRASUNNY")
    SetWeatherTypeNow("EXTRASUNNY")
    SetWeatherTypeNowPersist("EXTRASUNNY")
    NetworkOverrideClockTime(12, 0, 0)
    NetworkOverrideClockMillisecondsPerGameMinute(1000000)
end

local function stageSpot()
    local stage = thumbConfig().Stage or {}
    return {
        coords = stage.coords or vec4(-1410.0, -3000.0, 13.94, 180.0),
        rotation = stage.rotation or vec3(0.0, 0.0, 180.0),
    }
end

local function forwardVector(heading)
    local rad = math.rad(heading)
    return vec3(-math.sin(rad), math.cos(rad), 0.0)
end

local function loadCollision(x, y, z)
    SetFocusPosAndVel(x, y, z, 0.0, 0.0, 0.0)
    local deadline = GetGameTimer() + 600
    while deadline > GetGameTimer() do
        RequestCollisionAtCoord(x, y, z)
        Wait(0)
    end
end

local function placeStage(ped)
    local spot = stageSpot()
    local c = spot.coords
    SetEntityCoords(ped, c.x, c.y, c.z, false, false, false, true)
    SetEntityCoordsNoOffset(ped, c.x, c.y, c.z, false, false, false)
    local heading = (c.w + headingOffset) % 360.0
    SetEntityHeading(ped, heading)
    local rot = spot.rotation
    SetEntityRotation(ped, rot.x, rot.y, (rot.z + headingOffset) % 360.0, 0, false)
    SetEntityHeading(ped, heading)
    FreezeEntityPosition(ped, true)
    SetFocusPosAndVel(c.x, c.y, c.z, 0.0, 0.0, 0.0)
end

local function cleanupCam()
    if camHandle then
        DestroyCam(camHandle, false)
        camHandle = nil
    end
    camKey = nil
end

local function drawBackdrop(ped, background)
    local bg = background or thumbConfig().Background or { r = 0, g = 255, b = 0 }
    local size = thumbConfig().BackdropSize or 32.0
    local pedPos = GetEntityCoords(ped)
    local fwd = forwardVector(baseHeading or GetEntityHeading(ped))
    local half = size * 0.5
    DrawMarker(1,
        pedPos.x - fwd.x * (half + 1.0), pedPos.y - fwd.y * (half + 1.0), pedPos.z - 4.0,
        0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
        size, size, size,
        bg.r, bg.g, bg.b, 255,
        false, false, 2, false, nil, nil, false)
    DrawMarker(1,
        pedPos.x, pedPos.y, pedPos.z - 1.0,
        0.0, 0.0, 0.0, 0.0, 0.0, 0.0,
        size, size, 0.4,
        bg.r, bg.g, bg.b, 255,
        false, false, 2, false, nil, nil, false)
end

local function cameraParams(kind, id)
    local key = string.format("%s:%s", kind, id)
    local cfg = thumbConfig()
    local slots = cfg.CameraSlots or {}
    local defaults = cfg.CameraDefault
    if not defaults then
        defaults = { fov = 42.0, distance = 1.4, zPos = 0.4 }
    end
    local slot = slots[key] or defaults
    local params = {
        fov = slot.fov or defaults.fov or 42.0,
        distance = slot.distance or defaults.distance or 1.4,
        zPos = slot.zPos or defaults.zPos or 0.4,
        pitch = slot.pitch or defaults.pitch or 0.0,
        headingOffset = slot.headingOffset or 0.0,
        bone = slot.bone,
        boneSide = slot.boneSide or 0.0,
    }
    if adjust then
        params.distance = math.max(0.25, params.distance + (adjust.dDist or 0.0))
        params.zPos = params.zPos + (adjust.dZ or 0.0)
        params.pitch = params.pitch + (adjust.dPitch or 0.0)
        -- PRESERVED: three nil arguments are passed to math.max. Lua 5.4 raises a
        -- comparison error on them, so the camera adjustment path errors here.
        params.fov = math.max(5.0, math.min(120.0, params.fov + (adjust.dFov or 0.0)), nil, nil, nil)
        params.headingOffset = params.headingOffset + (adjust.dYaw or 0.0)
    end
    return params
end

local function positionCamera(ped, kind, id)
    local key = string.format("%s:%s", kind, id)
    local params = cameraParams(kind, id)
    headingOffset = params.headingOffset
    placeStage(ped)
    SetEntityHeading(ped, (baseHeading + headingOffset) % 360.0)
    if camHandle and camKey == key then
        return
    end

    local pedPos = GetEntityCoords(ped)
    local fwd = forwardVector(baseHeading)
    local horizontal = params.distance * math.cos(math.rad(params.pitch))

    local boneBase
    if params.bone then
        local b = GetPedBoneCoords(ped, params.bone, 0.0, 0.0, 0.0)
        boneBase = vec3(b.x, b.y, b.z)
    else
        boneBase = vec3(pedPos.x, pedPos.y, pedPos.z + params.zPos)
    end

    local side = vec3(fwd.y, -fwd.x, 0.0)
    local camPos = vec3(
        boneBase.x + fwd.x * horizontal + side.x * params.boneSide,
        boneBase.y + fwd.y * horizontal + side.y * params.boneSide,
        boneBase.z + params.distance * math.sin(math.rad(params.pitch)))

    if not camHandle then
        camHandle = CreateCamWithParams("DEFAULT_SCRIPTED_CAMERA",
            camPos.x, camPos.y, camPos.z, 0.0, 0.0, 0.0, params.fov, true, 0)
        SetCamActive(camHandle, true)
        RenderScriptCams(true, false, 0, true, false)
    else
        SetCamCoord(camHandle, camPos.x, camPos.y, camPos.z)
        SetCamFov(camHandle, params.fov)
    end
    PointCamAtCoord(camHandle, boneBase.x, boneBase.y, boneBase.z)
    camKey = key
end

local function allowEmptyHeadDrawable()
    return GetConvar("allowEmptyHeadDrawable", "false") == "true"
end

local function setComponents(ped, list)
    for _, entry in ipairs(list) do
        SetPedComponentVariation(ped, entry[1], entry[2], 0, 0)
    end
end

local function clearFaceAndProps(ped)
    for overlay = 0, 12 do
        SetPedHeadOverlay(ped, overlay, 255, 0.0)
    end
    if ClearPedFacialDecorations then
        ClearPedFacialDecorations(ped)
    end
    for _, prop in ipairs(OPC.PROP_IDS or { 0, 1, 2, 6, 7 }) do
        ClearPedProp(ped, prop)
    end
end

local function dressBare(ped)
    SetPedDefaultComponentVariation(ped)
    Wait(100)
    if allowEmptyHeadDrawable() then
        SetPedComponentVariation(ped, 0, -1, 0, 0)
    else
        SetPedComponentVariation(ped, 0, 0, 0, 0)
        if not warnedHeadDrawable then
            warnedHeadDrawable = true
            print("^3 allowEmptyHeadDrawable is OFF on the client — head can't be hidden, " ..
                "faces will show. Add \"setr allowEmptyHeadDrawable true\" to server.cfg, " ..
                "restart the server AND reconnect your client.^0")
        end
    end
    setComponents(ped, {
        { 1, 0 }, { 2, -1 }, { 3, -1 }, { 4, -1 }, { 5, 0 }, { 6, -1 },
        { 7, 0 }, { 8, -1 }, { 9, 0 }, { 10, 0 }, { 11, -1 },
    })
    clearFaceAndProps(ped)
end

local function dressNoHair(ped)
    SetPedDefaultComponentVariation(ped)
    SetPedHeadBlendData(ped, 0, 0, 0, 0, 0, 0, 0.0, 0.0, 0.0, false)
    Wait(100)
    SetPedComponentVariation(ped, 0, 0, 0, 0)
    setComponents(ped, {
        { 1, 0 }, { 3, -1 }, { 4, -1 }, { 5, 0 }, { 6, -1 },
        { 7, 0 }, { 8, -1 }, { 9, 0 }, { 10, 0 }, { 11, -1 },
    })
    clearFaceAndProps(ped)
end

local function setHairColor(ped)
    local color = thumbConfig().HairColor or 0
    SetPedHairColor(ped, color, color)
end

local HUD_COMPONENTS = { 1, 2, 3, 4, 6, 7, 8, 9, 13, 14, 17, 19, 20, 21, 22 }

local function hideHudThisFrame()
    HideHudAndRadarThisFrame()
    for _, component in ipairs(HUD_COMPONENTS) do
        HideHudComponentThisFrame(component)
    end
end

local function loadTimeout()
    return tonumber(thumbConfig().LoadTimeout) or 12000
end

local function captureTimeout()
    return tonumber(thumbConfig().CaptureTimeout) or 20000
end

local function preloadComponent(ped, comp, drawable, texture)
    texture = texture or 0
    SetPedPreloadVariationData(ped, comp, drawable, texture)
    local deadline = GetGameTimer() + loadTimeout()
    while not HasPedPreloadVariationDataFinished(ped) and deadline > GetGameTimer() do
        Wait(0)
    end
    SetPedComponentVariation(ped, comp, drawable, texture, 0)
    local finished = false
    while deadline > GetGameTimer() do
        if GetPedDrawableVariation(ped, comp) == drawable
            and GetPedTextureVariation(ped, comp) == texture
            and HasPedPreloadVariationDataFinished(ped) then
            finished = true
            break
        end
        SetPedComponentVariation(ped, comp, drawable, texture, 0)
        Wait(0)
    end
    pcall(ReleasePedPreloadVariationData, ped)
    return finished
end

local function preloadProp(ped, prop, index, texture)
    texture = texture or 0
    SetPedPreloadPropData(ped, prop, index, texture)
    local deadline = GetGameTimer() + loadTimeout()
    while not HasPedPreloadPropDataFinished(ped) and deadline > GetGameTimer() do
        Wait(0)
    end
    ClearPedProp(ped, prop)
    SetPedPropIndex(ped, prop, index, texture, true)
    local finished = false
    while deadline > GetGameTimer() do
        if GetPedPropIndex(ped, prop) == index
            and GetPedPropTextureIndex(ped, prop) == texture
            and HasPedPreloadPropDataFinished(ped) then
            finished = true
            break
        end
        SetPedPropIndex(ped, prop, index, texture, true)
        Wait(0)
    end
    pcall(ReleasePedPreloadPropData, ped)
    return finished
end

local function captureScreenshot(key)
    placeStage(PlayerPedId())
    for _ = 1, 4 do
        Wait(0)
    end

    captureSeq = captureSeq + 1
    local token = captureSeq

    local existing = pendingCaptures[key]
    if type(existing) == "table" and existing.p then
        pendingCaptures[key] = nil
        pcall(function()
            existing.p:resolve(false)
        end)
    end

    local waiter = promise.new()
    pendingCaptures[key] = { p = waiter, token = token }

    local timedOut = false
    SetTimeout(captureTimeout(), function()
        local entry = pendingCaptures[key]
        if type(entry) == "table" and entry.token == token then
            timedOut = true
            pendingCaptures[key] = nil
            waiter:resolve(false)
        end
    end)

    TriggerServerEvent("opc:server:captureThumbnail", key, token)

    local ok, result = pcall(Citizen.Await, waiter)

    local entry = pendingCaptures[key]
    if type(entry) == "table" and entry.token == token then
        pendingCaptures[key] = nil
    end

    if timedOut then
        print(string.format("^3 capture timed out for '%s' — giving the screenshot backend a moment^0", key))
        Wait(1500)
        return false
    end
    return ok and result == true
end

local function ensureCdnMap()
    local waiter = promise.new()
    OPC.Framework.TriggerCallback(OPC.CB.GetThumbCdnMap, function(map)
        waiter:resolve(map)
    end)
    local ok, map = pcall(Citizen.Await, waiter)
    if not ok then
        print("^3 WARNING: failed to fetch CDN skip-map from server.^0")
        return
    end
    if type(map) ~= "table" then
        return
    end

    OPC.ThumbMap.SetRemoteCdnDefault(map)
    local count = 0
    for _, skips in pairs(map) do
        if type(skips) == "table" then
            for _ in pairs(skips) do
                count = count + 1
            end
        end
    end
    debugPrint(string.format("ensureCdnMap: installed %d skip entries", count))
    if count == 0 then
        print("^3 WARNING: CDN skip-map is empty — every item will be " ..
            "re-shot. Check that the server can reach the CDN hashmap URL.^0")
    end
end

local function getDoneKeys()
    local done = {}
    local waiter = promise.new()
    OPC.Framework.TriggerCallback(OPC.CB.GetThumbDoneKeys, function(keys)
        waiter:resolve(keys)
    end)
    local ok, keys = pcall(Citizen.Await, waiter)
    if ok and type(keys) == "table" then
        for _, key in ipairs(keys) do
            if type(key) == "string" then
                done[key] = true
            end
        end
    end
    return done
end

local function sendProgress(visible, progress)
    progress = progress or {}
    SendNUIMessage({
        action = OPC.NUI.ThumbProgress,
        data = {
            visible = visible and true or false,
            gender = progress.gender or "",
            done = progress.done or 0,
            total = progress.total or 0,
            saved = progress.saved or 0,
            skipped = progress.skipped or 0,
            label = progress.label or "",
        },
    })
end

local function snapshotPed()
    local ped = PlayerPedId()
    savedState = {
        coords = GetEntityCoords(ped),
        heading = GetEntityHeading(ped),
        appearance = OPC.Appearance.Validate(OPC.Engine.GetCurrent()),
    }
    setWeatherSync(false)
    setClearWeather()
    DisableIdleCamera(true)
    DisplayRadar(false)
    DisplayHud(false)
end

local function refreshAdjust()
    if not adjustSession then
        return
    end
    camKey = nil
    positionCamera(adjustSession.ped, adjustSession.kind, adjustSession.id)
    placeStage(adjustSession.ped)
end

local function adjustStep(dir)
    if not adjust then
        return
    end
    if dir == "up" then
        adjust.dZ = adjust.dZ + ADJUST_STEP.dZ
    elseif dir == "down" then
        adjust.dZ = adjust.dZ - ADJUST_STEP.dZ
    elseif dir == "left" then
        adjust.dYaw = adjust.dYaw - ADJUST_STEP.dYaw
    elseif dir == "right" then
        adjust.dYaw = adjust.dYaw + ADJUST_STEP.dYaw
    elseif dir == "zoomin" then
        adjust.dDist = adjust.dDist - ADJUST_STEP.dDist
    elseif dir == "zoomout" then
        adjust.dDist = adjust.dDist + ADJUST_STEP.dDist
    elseif dir == "tiltup" then
        adjust.dPitch = adjust.dPitch - ADJUST_STEP.dPitch
    elseif dir == "tiltdown" then
        adjust.dPitch = adjust.dPitch + ADJUST_STEP.dPitch
    elseif dir == "reset" then
        adjust = { dZ = 0.0, dYaw = 0.0, dDist = 0.0, dPitch = 0.0 }
    else
        return
    end
    refreshAdjust()
end

-- Blocks until the NUI confirms ("capture") or cancels. Returns true only on capture.
local function beginAdjust(ped, kind, id, label)
    adjust = { dZ = 0.0, dYaw = 0.0, dDist = 0.0, dPitch = 0.0 }
    adjustSession = { ped = ped, kind = kind, id = id }
    local waiter = promise.new()
    adjustWaiter = waiter

    SetNuiFocus(true, true)
    SendNUIMessage({
        action = OPC.NUI.ThumbAdjustOpen,
        data = { visible = true, label = label or "" },
    })

    local ok, result = pcall(Citizen.Await, waiter)

    adjustWaiter = nil
    adjustSession = nil
    SetNuiFocus(false, false)
    SendNUIMessage({
        action = OPC.NUI.ThumbAdjustOpen,
        data = { visible = false },
    })
    return ok and result == "capture"
end

local function cleanupSession()
    loopActive = false
    adjust = nil
    adjustSession = nil
    if adjustWaiter then
        local waiter = adjustWaiter
        adjustWaiter = nil
        pcall(function()
            waiter:resolve("cancel")
        end)
    end

    SetNuiFocus(false, false)
    SendNUIMessage({
        action = OPC.NUI.ThumbAdjustOpen,
        data = { visible = false },
    })
    RenderScriptCams(false, false, 0, true, true)
    cleanupCam()

    local playerId = PlayerId()
    local ped = PlayerPedId()
    FreezeEntityPosition(ped, false)
    SetEntityInvincible(ped, false)
    SetEntityVisible(ped, true, false)
    ResetEntityAlpha(ped)
    SetPlayerControl(playerId, true, 0)
    SetEveryoneIgnorePlayer(playerId, false)
    DisableIdleCamera(false)
    ClearFocus()
    DisplayRadar(true)
    DisplayHud(true)
end

local function endSession()
    cleanupSession()
    if savedState and savedState.appearance then
        OPC.Engine.Apply(savedState.appearance)
    end
    if savedState and savedState.coords then
        local c = savedState.coords
        SetEntityCoords(PlayerPedId(), c.x, c.y, c.z, false, false, false, true)
        SetEntityHeading(PlayerPedId(), savedState.heading or 0.0)
    end
    setWeatherSync(true)
    savedState = nil
    baseHeading = nil
end

local function spawnPed(gender, dress)
    dress = dress or dressBare
    local model = gender == "female" and "mp_f_freemode_01" or "mp_m_freemode_01"
    local hash = OPC.Util.LoadModel(model)
    if not hash then
        return nil
    end

    local coords = stageSpot().coords
    DoScreenFadeOut(400)
    while not IsScreenFadedOut() do
        Wait(0)
    end
    SetPlayerModel(PlayerId(), hash)
    SetModelAsNoLongerNeeded(hash)
    Wait(300)

    local ped = PlayerPedId()
    baseHeading = (coords.w + 180.0) % 360.0
    loadCollision(coords.x, coords.y, coords.z)
    placeStage(ped)
    SetEntityHeading(ped, baseHeading)
    SetEntityVisible(ped, true, false)
    ResetEntityAlpha(ped)
    SetEntityInvincible(ped, true)
    SetPlayerControl(PlayerId(), false, 0)
    SetEveryoneIgnorePlayer(PlayerId(), true)
    dress(ped, gender)
    positionCamera(ped, "component", 11)

    Wait(400)
    DoScreenFadeIn(400)
    while not IsScreenFadedIn() do
        Wait(0)
    end
    Wait(200)
    return ped
end

local function collectHashMap(ped, gender)
    local map = {}

    local function addEntry(hashKey, thumbKey, kind, index, texture)
        if not hashKey or hashKey == "" or not thumbKey then
            return
        end
        if OPC.ThumbMap.IsCdnHash(gender, hashKey) then
            return
        end
        local existing = map[hashKey]
        if existing then
            if existing == thumbKey then
                return
            end
            print(string.format("^3 hash collision (%s): %s vs %s (drawable %d) — keeping first^0",
                hashKey, existing, thumbKey, texture))
            return
        end
        map[hashKey] = thumbKey
    end

    local function addDrawable(kind, index, drawable)
        local thumbKey = OPC.Appearance.ThumbnailKey(gender, kind, index, drawable, 0)
        local hash
        if kind == "prop" then
            hash = GetHashNameForProp(ped, index, drawable, 0)
        end
        if not hash then
            hash = GetHashNameForComponent(ped, index, drawable, 0)
        end
        if hash and hash ~= 0 then
            addEntry(tostring(hash), thumbKey, kind, index, drawable)
            return
        end
        local cdnKey = OPC.Engine.CollectionKey(ped, gender, kind, index, drawable)
        if cdnKey then
            addEntry(cdnKey, thumbKey, kind, index, drawable)
        end
    end

    local function scanComponent(comp)
        local count = GetNumberOfPedDrawableVariations(ped, comp) - 1
        for drawable = 0, count do
            addDrawable("component", comp, drawable)
        end
    end

    for _, cat in ipairs(Config.Categories or {}) do
        -- PRESERVED: prop categories are never scanned. The original's prop branch sat
        -- under the non-clothing branch, so it could never run.
        if cat.module == "clothing" and cat.kind == "component" then
            scanComponent(cat.index)
        end
    end
    scanComponent(2)
    return map
end

local function storeHashMap(gender, map)
    TriggerServerEvent("opc:server:saveHashMap", gender, map, true)
    local count = 0
    for _ in pairs(map) do
        count = count + 1
    end
    OPC.ThumbMap.Invalidate()
    return count
end

local function buildHashMap(gender)
    if busy then
        return
    end
    busy = true
    gender = gender == "female" and "female" or "male"

    CreateThread(function()
        local ok, err = pcall(function()
            ensureCdnMap()
            local appearance = OPC.Appearance.Validate(OPC.Engine.GetCurrent())

            DoScreenFadeOut(300)
            while not IsScreenFadedOut() do
                Wait(0)
            end

            local model = gender == "female" and "mp_f_freemode_01" or "mp_m_freemode_01"
            local hash = OPC.Util.LoadModel(model)
            if hash then
                SetPlayerModel(PlayerId(), hash)
                SetModelAsNoLongerNeeded(hash)
                Wait(200)
            end

            local ped = PlayerPedId()
            SetPedDefaultComponentVariation(ped)
            local count = storeHashMap(gender, collectHashMap(ped, gender))
            OPC.Framework.Notify(nil, string.format("Hash map built (%s): %d items", gender, count), "success")
            OPC.Engine.Apply(appearance)
        end)

        DoScreenFadeIn(300)
        while not IsScreenFadedIn() do
            Wait(0)
        end
        busy = false

        if not ok then
            print("^1 hash map build error: " .. tostring(err) .. "^0")
            OPC.Framework.Notify(nil, "Hash map build crashed (see console)", "error")
        end
    end)
end

local function printRecapture(gender, kind, index, drawable, key, label)
    print(string.format("^3 re-capture (%s): %s %s [%d] drawable %d -> %s^0",
        label or "shot", gender, kind, tonumber(index) or 0, tonumber(drawable) or 0, key))
end

local function generateBatch(opts)
    if busy then
        return
    end
    local cfg = thumbConfig()
    if not cfg.Enabled then
        debugPrint("thumbnails disabled")
        return
    end
    if not screenshotReady() then
        OPC.Framework.Notify(nil, string.format("%s is not started", screenshotResource()), "error")
        return
    end
    busy = true

    opts = opts or {}
    local gender = opts.gender or "male"
    -- As in the original, opts.hair = true selects the no-hair dressing function.
    local hairOnly = opts.hair == true
    local dress = hairOnly and dressNoHair or dressBare
    local limit = tonumber(opts.limit)
    local captureDelay = cfg.CaptureDelay or 200
    local screenshotDelay = cfg.ScreenshotDelay or 600
    local uploadCooldown = cfg.UploadCooldown or 50
    local background = cfg.Background

    CreateThread(function()
        local ok, err = pcall(function()
            ensureCdnMap()
            local doneKeys = getDoneKeys()
            snapshotPed()

            local ped = spawnPed(gender, dress)
            if not ped then
                OPC.Framework.Notify(nil, "Failed to load freemode ped model", "error")
                return
            end

            loopActive = true
            CreateThread(function()
                while loopActive do
                    ClearPedTasksImmediately(ped)
                    hideHudThisFrame()
                    drawBackdrop(ped, background)
                    Wait(0)
                end
            end)

            local items = {}
            if hairOnly then
                items[1] = { id = "hair", kind = "component", index = 2 }
            else
                for _, cat in ipairs(Config.Categories or {}) do
                    if cat.module == "clothing"
                        and (cat.kind == "component" or cat.kind == "prop")
                        and (not opts.categories or tableContains(opts.categories, cat.id)) then
                        items[#items + 1] = cat
                    end
                end
            end

            local function maxIndex(item)
                local count
                if item.kind == "component" then
                    count = GetNumberOfPedDrawableVariations(ped, item.index) - 1
                else
                    count = GetNumberOfPedPropDrawableVariations(ped, item.index) - 1
                end
                if limit then
                    count = math.min(count, limit - 1)
                end
                return count
            end

            local retries = tonumber(cfg.CaptureRetries) or 2
            local total = 0
            for _, item in ipairs(items) do
                total = total + maxIndex(item) + 1
            end

            local done, saved, cdnSkipped, localSkipped, failed, notLoaded = 0, 0, 0, 0, 0, 0

            local function reportProgress(label)
                sendProgress(true, {
                    gender = gender,
                    done = done,
                    total = total,
                    saved = saved,
                    skipped = cdnSkipped + localSkipped,
                    label = label,
                })
            end
            reportProgress(nil)

            for _, item in ipairs(items) do
                dress(ped, gender)
                Wait(150)
                positionCamera(ped, item.kind, item.index)
                Wait(200)
                local label = item.label or item.id or tostring(item.index)
                local lastIndex = maxIndex(item)

                for drawable = 0, lastIndex do
                    local key = OPC.Appearance.ThumbnailKey(gender, item.kind, item.index, drawable, 0)

                    if doneKeys[key] then
                        done = done + 1
                        localSkipped = localSkipped + 1
                        reportProgress(label)
                    else
                        local hash
                        if item.kind == "prop" then
                            hash = GetHashNameForProp(ped, item.index, drawable, 0)
                        end
                        if not hash then
                            hash = GetHashNameForComponent(ped, item.index, drawable, 0)
                        end

                        local cdnKey
                        if not hash or hash == 0 then
                            local found = OPC.Engine and OPC.Engine.CollectionKey
                                and OPC.Engine.CollectionKey(ped, gender, item.kind, item.index, drawable)
                            if found then
                                cdnKey = found
                            end
                        end

                        if OPC.ThumbMap.ShouldSkipCdnCapture(gender, item.kind, item.index, drawable, hash, cdnKey) then
                            done = done + 1
                            cdnSkipped = cdnSkipped + 1
                            reportProgress(label)
                        else
                            placeStage(ped)
                            local preloaded
                            if item.kind == "component" then
                                preloaded = preloadComponent(ped, item.index, drawable, 0)
                            else
                                preloaded = preloadProp(ped, item.index, drawable, 0)
                            end
                            if hairOnly then
                                setHairColor(ped)
                            end
                            if not preloaded then
                                notLoaded = notLoaded + 1
                                debugPrint("drawable not loaded in time (shooting anyway)", key)
                            end

                            Wait(captureDelay)
                            Wait(screenshotDelay)

                            local captured = captureScreenshot(key)
                            local attempts = 0
                            while not captured and retries > attempts do
                                attempts = attempts + 1
                                Wait(400)
                                captured = captureScreenshot(key)
                            end

                            if captured then
                                saved = saved + 1
                                doneKeys[key] = true
                            else
                                failed = failed + 1
                                debugPrint("thumbnail capture failed (after retries)", key)
                            end

                            done = done + 1
                            reportProgress(label)

                            if done % 10 == 0 then
                                debugPrint(string.format(
                                    "thumbnails %s: %d / %d (%d saved, %d cdn, %d local, %d failed)",
                                    gender, done, total, saved, cdnSkipped, localSkipped, failed))
                            end

                            if saved > 0 then
                                if saved % 20 == 0 then
                                    pcall(collectgarbage, "step", 200)
                                    Wait(math.max(800, uploadCooldown))
                                end
                            elseif uploadCooldown > 0 then
                                Wait(uploadCooldown)
                            end
                        end
                    end
                end
            end

            sendProgress(false, {})
            if notLoaded > 0 then
                print(string.format(
                    "^3 %d drawable(s) did not finish streaming within %dms — " ..
                    "raise Config.Thumbnails.LoadTimeout if those shots look blank.^0",
                    notLoaded, loadTimeout()))
            end

            if cfg.AutoHashMapAfterBatch ~= false then
                local count = storeHashMap(gender, collectHashMap(ped, gender))
                debugPrint(string.format("hash map auto-built (%s): %d entries", gender, count))
            end

            DoScreenFadeOut(400)
            while not IsScreenFadedOut() do
                Wait(0)
            end

            print(string.format(
                "^2 thumbnail batch (%s): %d saved, %d on CDN, %d already local, %d failed (of %d total)^0",
                gender, saved, cdnSkipped, localSkipped, failed, total))
            OPC.Framework.Notify(nil,
                string.format("Thumbnails (%s): %d saved · %d CDN · %d local · %d failed",
                    gender, saved, cdnSkipped, localSkipped, failed),
                failed > 0 and "inform" or "success")

            if saved > 0 then
                TriggerServerEvent("opc:server:reloadThumbStore")
            end
        end)

        if not ok then
            print("^1 thumbnail batch error: " .. tostring(err) .. "^0")
            OPC.Framework.Notify(nil, "Thumbnail batch crashed (see console)", "error")
        end
        endSession()
        DoScreenFadeIn(400)
        busy = false
    end)
end

local function generateOne(opts)
    if busy then
        return
    end
    local cfg = thumbConfig()
    if not cfg.Enabled then
        debugPrint("thumbnails disabled")
        return
    end
    if not screenshotReady() then
        OPC.Framework.Notify(nil, string.format("%s is not started", screenshotResource()), "error")
        return
    end

    opts = opts or {}
    local gender = opts.gender == "female" and "female" or "male"
    local kind = opts.kind == "prop" and "prop" or "component"
    local index = tonumber(opts.index) or 0
    local drawable = tonumber(opts.drawable) or 0
    local interactive = opts.interactive ~= false
    local hairSlot = kind == "component" and index == 2
    local dress = hairSlot and dressNoHair or dressBare
    local captureDelay = cfg.CaptureDelay or 200
    local screenshotDelay = cfg.ScreenshotDelay or 600
    local background = cfg.Background
    local key = OPC.Appearance.ThumbnailKey(gender, kind, index, drawable, 0)

    printRecapture(gender, kind, index, drawable, key, "start")
    busy = true

    CreateThread(function()
        local captured = false
        local cancelled = false

        local ok, err = pcall(function()
            snapshotPed()
            local ped = spawnPed(gender, dress)
            if not ped then
                OPC.Framework.Notify(nil, "Failed to load freemode ped model", "error")
                return
            end

            loopActive = true
            CreateThread(function()
                while loopActive do
                    ClearPedTasksImmediately(ped)
                    HideHudAndRadarThisFrame()
                    drawBackdrop(ped, background)
                    Wait(0)
                end
            end)

            dress(ped, gender)
            Wait(150)
            positionCamera(ped, kind, index)
            Wait(200)
            placeStage(ped)
            if kind == "component" then
                preloadComponent(ped, index, drawable, 0)
            else
                preloadProp(ped, index, drawable, 0)
            end
            if hairSlot then
                setHairColor(ped)
            end
            Wait(captureDelay)
            Wait(screenshotDelay)

            local confirmed = true
            if interactive then
                confirmed = beginAdjust(ped, kind, index, key)
                cancelled = not confirmed
            end

            if confirmed then
                printRecapture(gender, kind, index, drawable, key, "capturing")
                captured = captureScreenshot(key)
                local retries = tonumber(cfg.CaptureRetries) or 2
                local attempts = 0
                while not captured and attempts < retries do
                    attempts = attempts + 1
                    Wait(150)
                    captured = captureScreenshot(key)
                end

                if captured then
                    local hash
                    if kind == "component" then
                        hash = GetHashNameForComponent(ped, index, drawable, 0)
                    end
                    if not hash then
                        -- PRESERVED: a component without a component hash falls back to the prop hash.
                        hash = GetHashNameForProp(ped, index, drawable, 0)
                    end
                    if hash and hash ~= 0 then
                        TriggerServerEvent("opc:server:saveHashMapLocal", gender, { [tostring(hash)] = key })
                    end
                    if OPC.ThumbMap and OPC.ThumbMap.RegisterLocalKey then
                        OPC.ThumbMap.RegisterLocalKey(key)
                    end
                end
            end

            DoScreenFadeOut(400)
            while not IsScreenFadedOut() do
                Wait(0)
            end
        end)

        if not ok then
            print("^1 reshoot error: " .. tostring(err) .. "^0")
        end
        endSession()
        DoScreenFadeIn(400)
        busy = false

        if cancelled then
            OPC.Framework.Notify(nil, "Re-capture cancelled", "inform")
        else
            OPC.Framework.Notify(nil,
                captured and "Thumbnail re-captured" or "Re-capture failed",
                captured and "success" or "error")
        end

        if OPC.Admin then
            if OPC.Admin.OnReshootComplete then
                OPC.Admin.OnReshootComplete(captured, key)
            end
        elseif captured then
            local bust = OPC.ThumbCacheBust and OPC.ThumbCacheBust[key]
            if bust then
                cacheThumb(key, bust, OPC.ThumbInline and OPC.ThumbInline[key])
            end
        end
    end)
end

Thumbs.GenerateHashMap = buildHashMap
Thumbs.Generate = generateBatch
Thumbs.GenerateOne = generateOne

RegisterNetEvent("opc:client:thumbReady", function(key, bust, dataUrl, colorBucket)
    if type(key) ~= "string" or key == "" then
        return
    end
    if OPC.ThumbMap then
        OPC.ThumbMap.RegisterLocalKey(key)
    end
    OPC.ThumbMap.Invalidate()
    cacheThumb(key, tonumber(bust) or GetGameTimer(), dataUrl, colorBucket)
end)

RegisterNetEvent("opc:client:localThumbKeys", function(list)
    if OPC.ThumbMap then
        OPC.ThumbMap.SetLocalKeyList(list)
    end
end)

RegisterNetEvent("opc:client:thumbStoreReloaded", function(list)
    if type(list) == "table" and OPC.ThumbMap then
        OPC.ThumbMap.SetLocalKeyList(list)
        OPC.ThumbMap.Invalidate()
    end

    local storeResource
    if OPC.ThumbnailStoreResource then
        storeResource = OPC.ThumbnailStoreResource()
    end
    if not storeResource then
        storeResource = OPC.RESOURCE_NAME
    end
    if storeResource ~= OPC.RESOURCE_NAME then
        OPC.ThumbInline = {}
        SendNUIMessage({ action = OPC.NUI.ClearThumbInline })
    end
end)

RegisterNetEvent("opc:client:thumbnailCaptureDone", function(key, ok, token)
    local entry = pendingCaptures[key]
    if type(entry) ~= "table" or not entry.p then
        return
    end
    if token ~= nil and entry.token ~= token then
        return
    end
    pendingCaptures[key] = nil
    entry.p:resolve(ok == true)
end)

RegisterNUICallback("opc:thumbs:adjustCam", function(data, cb)
    if adjustSession and type(data) == "table" and type(data.dir) == "string" then
        adjustStep(data.dir)
    end
    cb({ ok = true })
end)

RegisterNUICallback("opc:thumbs:captureNow", function(_, cb)
    local waiter = adjustWaiter
    if waiter then
        adjustWaiter = nil
        pcall(function()
            waiter:resolve("capture")
        end)
    end
    cb({ ok = true })
end)

RegisterNUICallback("opc:thumbs:cancelCapture", function(_, cb)
    local waiter = adjustWaiter
    if waiter then
        adjustWaiter = nil
        pcall(function()
            waiter:resolve("cancel")
        end)
    end
    cb({ ok = true })
end)

AddEventHandler("onResourceStop", function(resource)
    if resource ~= GetCurrentResourceName() then
        return
    end
    cleanupSession()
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
