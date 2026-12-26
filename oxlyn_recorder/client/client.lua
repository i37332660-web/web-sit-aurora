--[[
    oxlyn_recorder - client (cleaned from decompiled output)

    Relies on the global `Customize` config table and on the `screenshot-basic` resource.
    Behaviour is kept identical to the decompiled source except where noted with "NOTE".
]]

---------------------------------------------------------------------
-- State
---------------------------------------------------------------------
local isCapturing      = false   -- a capture run is in progress
local hideHead         = false   -- draw the green head mask for the current category
local isMenuMode       = false   -- /menu command (category browser) is open
local isPaused         = false
local isCancelled      = false
local pendingUploads   = 0
local isPreviewing     = false   -- preview / camera-adjust mode
local captureCam       = nil
local gender           = "male"
local headingOffset    = 0.0
local savedCameraAngles = {}     -- [presetName] = { angleH, dist, fov, zPos, camZ, roll }
local currentPreset    = nil
local captureMode      = "clothing"   -- "clothing" | "vehicle" | "object"
local studioEntity     = nil
local vehicleColors    = { primary = 0, secondary = 0 }
local vehiclePreviewToken = 0

local previewCam       = nil
local camAngleH        = 0.0
local camDist          = 1.2
local camTarget        = vector3(0.0, 0.0, 0.0)
local camFov           = 40.0
local camDefaultDist   = 1.2
local camRoll          = 0.0
local camZOffset       = 0.0

local captureCounter   = 0
local letterbox        = nil     -- nil = not computed, false = none

-- Snapshot of the player's appearance so it can be restored afterwards
local savedState = {
    model = nil, coords = nil, heading = nil,
    components = {}, props = {}, headBlend = nil,
    faceFeatures = {}, headOverlays = {},
}

local vehicleClassNames = {
    [0] = "Compacts", "Sedans", "SUVs", "Coupes", "Muscle", "Sports Classics",
    "Sports", "Super", "Motorcycles", "Off-Road", "Industrial", "Utility",
    "Vans", "Cycles", "Boats", "Helicopters", "Planes", "Service",
    "Emergency", "Military", "Commercial", "Trains", "Open Wheel",
}

local vehicleModelCache = nil

---------------------------------------------------------------------
-- Small helpers
---------------------------------------------------------------------
local function setHudHidden(hide)
    DisplayRadar(not hide)
    DisplayHud(not hide)
end

local function suppressWorld()
    SetVehicleDensityMultiplierThisFrame(0.0)
    SetPedDensityMultiplierThisFrame(0.0)
    SetRandomVehicleDensityMultiplierThisFrame(0.0)
    SetParkedVehicleDensityMultiplierThisFrame(0.0)
    SetScenarioPedDensityMultiplierThisFrame(0.0, 0.0)
    SetGarbageTrucks(false)
    SetRandomBoats(false)
    SetRandomTrains(false)
end

local function getPedGender(ped)
    return GetEntityModel(ped) == GetHashKey("mp_m_freemode_01") and "male" or "female"
end

local function notify(msg)
    BeginTextCommandThefeedPost("STRING")
    AddTextComponentSubstringPlayerName(msg)
    EndTextCommandThefeedPostTicker(false, false)
end

local function loadModel(model)
    RequestModel(model)
    local deadline = GetGameTimer() + 5000
    while not HasModelLoaded(model) and GetGameTimer() < deadline do
        Wait(10)
    end
    return HasModelLoaded(model)
end

local function loadAnimDict(dict)
    RequestAnimDict(dict)
    local deadline = GetGameTimer() + 5000
    while not HasAnimDictLoaded(dict) and GetGameTimer() < deadline do
        Wait(10)
    end
    return HasAnimDictLoaded(dict)
end

local function playAnim(ped, anim)
    if not anim then return end
    if loadAnimDict(anim.dict) then
        TaskPlayAnim(ped, anim.dict, anim.name, 8.0, -8.0, -1, anim.flag or 49, 0, false, false, false)
        Wait(500)
    end
end

local function stopAnim(ped)
    ClearPedTasks(ped)
    Wait(100)
end

-- Z of the entity currently being photographed (studio vehicle/object, else the ped)
local function getBaseZ()
    if captureMode ~= "clothing" and studioEntity and DoesEntityExist(studioEntity) then
        return GetEntityCoords(studioEntity).z
    end
    return GetEntityCoords(PlayerPedId()).z
end

local function ensureVisible(ped)
    if not IsEntityVisible(ped) then
        SetEntityVisible(ped, true, false)
    end
end

---------------------------------------------------------------------
-- Vehicle list
---------------------------------------------------------------------
local function getVehicleList()
    if vehicleModelCache then return vehicleModelCache end

    local configured = Customize.VehicleCategories
    if type(configured) == "table" then
        vehicleModelCache = configured
        return configured
    end

    local byClass = {}
    for _, name in ipairs(GetAllVehicleModels() or {}) do
        local class = GetVehicleClassFromName(GetHashKey(name))
        local entry = byClass[class]
        if not entry then
            entry = { id = class, name = vehicleClassNames[class] or ("Class " .. class), models = {} }
            byClass[class] = entry
        end
        entry.models[#entry.models + 1] = name
    end

    local classIds = {}
    for id in pairs(byClass) do classIds[#classIds + 1] = id end
    table.sort(classIds)

    local list = {}
    for _, id in ipairs(classIds) do
        local entry = byClass[id]
        table.sort(entry.models)
        for _, model in ipairs(entry.models) do
            list[#list + 1] = { model = model, label = model, category = entry.name }
        end
    end

    vehicleModelCache = list
    return list
end

---------------------------------------------------------------------
-- Capture camera (the one used while actually taking screenshots)
---------------------------------------------------------------------
local function createCaptureCam(entity, preset, presetName)
    local coords = GetEntityCoords(entity)
    local saved = presetName and savedCameraAngles[presetName] or nil

    local camX, camY, camZ, fov, lookZ, roll

    if saved then
        local zPos = saved.zPos or preset.zPos
        camX = coords.x + saved.dist * math.sin(saved.angleH)
        camY = coords.y - saved.dist * math.cos(saved.angleH)
        camZ = coords.z + zPos + (saved.camZ or 0.0)
        fov  = saved.fov or preset.fov
        lookZ = coords.z + zPos
        roll = saved.roll or 0.0
    elseif preset.defaultAngleH then
        local dist = (camDist > 0 and camDist) or preset.dist or 1.2
        camX = coords.x + dist * math.sin(camAngleH)
        camY = coords.y - dist * math.cos(camAngleH)
        camZ = coords.z + preset.zPos + (camZOffset or preset.defaultCamZ or 0.0)
        fov  = (camFov and camFov > 0) and camFov or preset.fov
        lookZ = coords.z + preset.zPos
        roll = camRoll or preset.defaultRoll or 0.0
    else
        -- Fixed-rotation preset: rotate the entity and place the camera behind it.
        -- NOTE: the decompiled code referenced an undefined global `ped` here; `entity` is used instead.
        local rotZ = preset.rotation.z + headingOffset
        SetEntityRotation(entity, preset.rotation.x, preset.rotation.y, rotZ, 2, false)
        Wait(50)
        local fwd = GetEntityForwardVector(entity)
        local dist = preset.dist or 1.2
        camX = coords.x - fwd.x * dist
        camY = coords.y - fwd.y * dist
        camZ = coords.z - fwd.z + preset.zPos
        fov  = preset.fov
        lookZ = coords.z + preset.zPos
        roll = 0.0
    end

    local cam = CreateCamWithParams("DEFAULT_SCRIPTED_CAMERA", camX, camY, camZ, 0.0, 0.0, 0.0, fov, false, 0)

    local dx = coords.x - camX
    local dy = coords.y - camY
    local dz = lookZ - camZ
    local pitch = math.deg(math.atan(dz, math.sqrt(dx * dx + dy * dy)))
    local yaw   = -math.deg(math.atan(dx, dy))

    SetCamRot(cam, pitch, roll, yaw, 2)
    SetCamActive(cam, true)
    RenderScriptCams(true, false, 0, true, true)
    return cam
end

local function destroyCaptureCam()
    if captureCam then
        RenderScriptCams(false, false, 0, true, true)
        DestroyCam(captureCam, false)
        captureCam = nil
    end
end

---------------------------------------------------------------------
-- Green screen / studio drawing
---------------------------------------------------------------------
-- Draws a quad as 4 triangles so it is visible from both sides.
local function drawQuad(x1, y1, z1, x2, y2, z2, x3, y3, z3, x4, y4, z4, r, g, b, a)
    DrawPoly(x1, y1, z1, x2, y2, z2, x3, y3, z3, r, g, b, a)
    DrawPoly(x3, y3, z3, x4, y4, z4, x1, y1, z1, r, g, b, a)
    DrawPoly(x3, y3, z3, x2, y2, z2, x1, y1, z1, r, g, b, a)
    DrawPoly(x1, y1, z1, x4, y4, z4, x3, y3, z3, r, g, b, a)
end

local function drawGreenScreen(entity)
    local coords = GetEntityCoords(entity)
    local screen, lights

    if captureMode == "vehicle" then
        screen = Customize.VehicleGreenScreen or Customize.GreenScreen
        lights = Customize.VehicleStudioLights or Customize.StudioLights
    elseif captureMode == "object" then
        screen = Customize.ObjectGreenScreen or Customize.GreenScreen
        lights = Customize.StudioLights
    else
        screen = Customize.GreenScreen
        lights = Customize.StudioLights
    end

    local color = Customize.GreenScreen.color
    local r, g, b = color.r, color.g, color.b

    local halfW, halfD = screen.width * 0.5, screen.depth * 0.5
    local floorZ = coords.z + (screen.floorOffset or -3.0)
    local topZ = floorZ + screen.height

    local xl, xr = coords.x - halfW, coords.x + halfW
    local yb, yf = coords.y - halfD, coords.y + halfD

    -- four walls
    drawQuad(xl, yb, floorZ, xr, yb, floorZ, xr, yb, topZ, xl, yb, topZ, r, g, b, 255)
    drawQuad(xr, yf, floorZ, xl, yf, floorZ, xl, yf, topZ, xr, yf, topZ, r, g, b, 255)
    drawQuad(xl, yf, floorZ, xl, yb, floorZ, xl, yb, topZ, xl, yf, topZ, r, g, b, 255)
    drawQuad(xr, yb, floorZ, xr, yf, floorZ, xr, yf, topZ, xr, yb, topZ, r, g, b, 255)
    -- floor and ceiling
    drawQuad(xl, yb, floorZ, xr, yb, floorZ, xr, yf, floorZ, xl, yf, floorZ, r, g, b, 255)
    drawQuad(xl, yf, topZ, xr, yf, topZ, xr, yb, topZ, xl, yb, topZ, r, g, b, 255)

    for _, light in ipairs(lights) do
        DrawLightWithRange(
            coords.x + light.offset.x,
            coords.y + light.offset.y,
            coords.z + light.offset.z,
            255, 255, 255, light.range, light.intensity
        )
    end
end

-- Green box drawn over the head (for categories that hide it, e.g. masks/hats)
local function drawHeadMask(ped)
    if not hideHead then return end

    local color = Customize.GreenScreen.color
    local masks = Customize.HeadMask or {}
    local head = GetPedBoneCoords(ped, 31086, 0.0, 0.0, 0.0)

    local function drawMask(m)
        DrawMarker(28,
            head.x + (m.offsetX or 0.0),
            head.y + (m.offsetY or 0.0),
            head.z + (m.offsetZ or 0.138),
            0.0, 0.0, 0.0,
            m.rotX or 0.0, m.rotY or 0.0, m.rotZ or 0.0,
            m.sizeX or 0.12, m.sizeY or 0.15, m.sizeZ or 0.31,
            color.r, color.g, color.b, 255,
            false, false, 2, false, nil, nil, false)
    end

    if masks[1] then
        for _, m in ipairs(masks) do drawMask(m) end
    else
        drawMask(masks)
    end
end

---------------------------------------------------------------------
-- Letterbox / HUD overlay for preview mode
---------------------------------------------------------------------
local function computeLetterbox()
    local w = Customize.ScreenshotWidth or 0
    local h = Customize.ScreenshotHeight or 0
    if w <= 0 or h <= 0 then
        letterbox = false
        return
    end

    local sw, sh = GetActiveScreenResolution()
    local screenRatio = sw / sh
    local targetRatio = w / h

    if screenRatio > targetRatio then
        local size = (1.0 - targetRatio / screenRatio) / 2.0
        letterbox = { mode = "v", x1 = size / 2.0, x2 = 1.0 - size / 2.0, size = size }
    elseif screenRatio < targetRatio then
        local size = (1.0 - screenRatio / targetRatio) / 2.0
        letterbox = { mode = "h", y1 = size / 2.0, y2 = 1.0 - size / 2.0, size = size }
    else
        letterbox = false
    end
end

local function drawLetterbox()
    if letterbox == nil then computeLetterbox() end
    if not letterbox then return end

    if letterbox.mode == "v" then
        DrawRect(letterbox.x1, 0.5, letterbox.size, 1.0, 0, 0, 0, 150)
        DrawRect(letterbox.x2, 0.5, letterbox.size, 1.0, 0, 0, 0, 150)
    else
        DrawRect(0.5, letterbox.y1, 1.0, letterbox.size, 0, 0, 0, 150)
        DrawRect(0.5, letterbox.y2, 1.0, letterbox.size, 0, 0, 0, 150)
    end
end

local function drawCrosshair()
    local cx, cy, arm, thick, alpha = 0.5, 0.5, 0.012, 0.001, 120
    DrawRect(cx, cy, arm * 2, thick, 255, 255, 255, alpha)
    DrawRect(cx, cy, thick, arm * 2 * (16 / 9), 255, 255, 255, alpha)
    DrawRect(cx, cy, 0.003, 0.005333333333333333, 255, 80, 80, 200)
end

local function drawText(x, y, text)
    SetTextFont(0)
    SetTextScale(0.3, 0.3)
    SetTextColour(255, 255, 255, 230)
    SetTextDropshadow(1, 0, 0, 0, 255)
    SetTextOutline()
    SetTextEntry("STRING")
    AddTextComponentString(text)
    DrawText(x, y)
end

local function drawCameraDebug()
    if not previewCam then return end

    local x, lineH, lines = 0.01, 0.018, 7
    local y = 0.98 - lines * lineH
    local zPos = camTarget.z - getBaseZ()

    drawText(x, y,               ("Preset: %s"):format(currentPreset or "?"))
    drawText(x, y + lineH,       ("FOV: %.1f"):format(camFov))
    drawText(x, y + lineH * 2,   ("Dist: %.2f"):format(camDist))
    drawText(x, y + lineH * 3,   ("AngleH: %.1f"):format(math.deg(camAngleH)))
    drawText(x, y + lineH * 4,   ("CamZ: %.2f"):format(camZOffset))
    drawText(x, y + lineH * 5,   ("zPos: %.2f"):format(zPos))
    drawText(x, y + lineH * 6,   ("Roll: %.1f"):format(camRoll))
end

---------------------------------------------------------------------
-- Preview camera (interactive, driven by NUI)
---------------------------------------------------------------------
local function updatePreviewCam()
    if not previewCam then return end

    local camX = camTarget.x + camDist * math.sin(camAngleH)
    local camY = camTarget.y - camDist * math.cos(camAngleH)
    local camZ = camTarget.z + camZOffset
    SetCamCoord(previewCam, camX, camY, camZ)

    local dx = camTarget.x - camX
    local dy = camTarget.y - camY
    local dz = camTarget.z - camZ
    local pitch = math.deg(math.atan(dz, math.sqrt(dx * dx + dy * dy)))
    local yaw   = -math.deg(math.atan(dx, dy))
    SetCamRot(previewCam, pitch, camRoll, yaw, 2)
end

local function applyCameraPreset(name)
    if not previewCam then return end
    local preset = Customize.CameraPresets[name]
    if not preset then return end

    local p = GetEntityCoords(PlayerPedId())
    camTarget = vector3(p.x, p.y, p.z + preset.zPos)
    camDefaultDist = preset.dist or 1.2
    camDist = camDefaultDist
    camFov = preset.fov
    camZOffset = preset.defaultCamZ or 0.0
    camRoll = preset.defaultRoll or 0.0
    if preset.defaultAngleH then
        camAngleH = math.rad(preset.defaultAngleH)
    end
    SetCamFov(previewCam, camFov)
    updatePreviewCam()
end

local function createPreviewCam(ped, presetName)
    presetName = presetName
        or (Customize.Categories[1] and Customize.Categories[1].camera)
        or "torso"
    local preset = Customize.CameraPresets[presetName]
    local p = GetEntityCoords(ped)

    camTarget = vector3(p.x, p.y, p.z + preset.zPos)
    camDefaultDist = preset.dist or 1.2
    camDist = camDefaultDist
    camFov = preset.fov

    if preset.defaultAngleH then
        camAngleH = math.rad(preset.defaultAngleH)
    else
        camAngleH = math.rad((GetEntityHeading(ped) + 180.0) % 360.0)
    end
    camZOffset = preset.defaultCamZ or 0.0
    camRoll = preset.defaultRoll or 0.0

    local camX = camTarget.x + camDist * math.sin(camAngleH)
    local camY = camTarget.y - camDist * math.cos(camAngleH)
    previewCam = CreateCamWithParams("DEFAULT_SCRIPTED_CAMERA", camX, camY, camTarget.z, 0.0, 0.0, 0.0, camFov, false, 0)
    SetCamActive(previewCam, true)
    RenderScriptCams(true, false, 0, true, true)
    updatePreviewCam()
end

local function destroyPreviewCam()
    if previewCam then
        RenderScriptCams(false, false, 0, true, true)
        DestroyCam(previewCam, false)
        previewCam = nil
    end
end

---------------------------------------------------------------------
-- Streaming helpers + applying clothing
---------------------------------------------------------------------
local function forceStreaming()
    OverrideLodscaleThisFrame(1.0)
    SetHdArea(0.0, 0.0, -150.0, 50.0)
    SetFocusPosAndVel(0.0, 0.0, -150.0, 0.0, 0.0, 0.0)
end

local function applyComponent(ped, componentId, drawable, texture)
    SetPedPreloadVariationData(ped, componentId, drawable, texture)
    local deadline = GetGameTimer() + 800
    while not HasPedPreloadVariationDataFinished(ped) and GetGameTimer() < deadline do
        Wait(0)
    end
    SetPedComponentVariation(ped, componentId, drawable, texture, 0)
    ReleasePedPreloadVariationData(ped)

    forceStreaming()
    SetEntityLodDist(ped, 10000)
    Wait(0)
    forceStreaming()
    Wait(0)
end

local function applyProp(ped, propId, drawable, texture)
    SetPedPropIndex(ped, propId, drawable, texture, true)
    Wait(0)

    local deadline = GetGameTimer() + 2000
    while GetPedPropIndex(ped, propId) ~= drawable and GetGameTimer() < deadline do
        Wait(10)
    end

    local c = GetEntityCoords(ped)
    RequestCollisionAtCoord(c.x, c.y, c.z)
    deadline = GetGameTimer() + 1500
    while not HasCollisionLoadedAroundEntity(ped) and GetGameTimer() < deadline do
        Wait(10)
    end

    Wait(Customize.TextureLoadWait)
end

local function applyOverlay(ped, overlayIndex, value)
    SetPedHeadOverlay(ped, overlayIndex, value, 1.0)
    for _, cat in ipairs(Customize.OverlayCategories or {}) do
        if cat.overlayIndex == overlayIndex and cat.colorType then
            SetPedHeadOverlayColor(ped, overlayIndex, cat.colorType, cat.colorId or 1, cat.colorId or 1)
            break
        end
    end
end

local function clearAllOverlays(ped)
    for i = 0, 12 do
        SetPedHeadOverlay(ped, i, 255, 1.0)
    end
end

---------------------------------------------------------------------
-- Pause / upload throttling / screenshots
---------------------------------------------------------------------
local function waitWhilePaused()
    if not isPaused then return end

    SendNUIMessage({ type = "setCapturePaused", paused = true })
    SetNuiFocus(true, true)

    while isPaused and not isCancelled do
        Wait(200)
    end

    if not isCancelled then
        SendNUIMessage({ type = "setCapturePaused", paused = false })
        SetNuiFocus(false, false)
        Wait(50)
    end
end

RegisterNetEvent("oxlyn_recorder:client:captureDone", function(filename, success)
    if pendingUploads > 0 then
        pendingUploads = pendingUploads - 1
    end
    if success == false then
        print(("^3[oxlyn_recorder]^0 Server did not save %s — check the server console"):format(tostring(filename)))
    end
end)

local function waitForUploadSlot()
    local maxPending = math.max(1, math.floor(tonumber(Customize.MaxPendingUploads) or 1))
    if maxPending > pendingUploads then return end

    local deadline = GetGameTimer() + (tonumber(Customize.UploadAckTimeout) or 20000)
    while pendingUploads >= maxPending and not isCancelled and GetGameTimer() < deadline do
        Wait(50)
    end

    if pendingUploads >= maxPending and not isCancelled then
        print("^3[oxlyn_recorder]^0 No ack from the server in time — is it overloaded? Continuing anyway.")
        pendingUploads = 0
    end
end

local function takeScreenshot(filename)
    waitForUploadSlot()
    if isCancelled then return end

    forceStreaming()

    local encoding = Customize.ScreenshotFormat or "png"
    if Customize.TransparentBg then encoding = "png" end

    local options = { encoding = encoding }
    if encoding ~= "png" then
        options.quality = Customize.ScreenshotQuality
    end

    local done, imageData = false, nil
    exports["screenshot-basic"]:requestScreenshot(options, function(data)
        imageData = data
        done = true
    end)

    local deadline = GetGameTimer() + 10000
    while not done and GetGameTimer() < deadline do
        Wait(50)
    end

    if not imageData or imageData == "" then
        print("^3[oxlyn_recorder]^0 Capture skipped (" .. filename .. "): empty screenshot")
        return
    end

    TriggerLatentServerEvent("oxlyn_recorder:server:processCapture", Customize.LatentRate or 8000000, {
        filename    = filename,
        format      = Customize.ScreenshotFormat or "png",
        transparent = Customize.TransparentBg and true or false,
        chromaKey   = Customize.ChromaKeyColor or "green",
        width       = Customize.ScreenshotWidth or 0,
        height      = Customize.ScreenshotHeight or 0,
        imageData   = imageData,
    })

    pendingUploads = pendingUploads + 1
    imageData = nil
end

local function sendProgress(current, total, category)
    SendNUIMessage({ type = "captureProgress", current = current, total = total, category = category })
end

-- Periodic GC + short pause every BatchSize captures
local function batchTick()
    captureCounter = captureCounter + 1
    if captureCounter % Customize.GCInterval == 0 then
        collectgarbage("collect")
    end
    if captureCounter % Customize.BatchSize == 0 then
        Wait(Customize.BatchPauseWait)
    end
end

---------------------------------------------------------------------
-- Save / restore player appearance
---------------------------------------------------------------------
local function saveAppearance(ped)
    savedState.model   = GetEntityModel(ped)
    savedState.coords  = GetEntityCoords(ped)
    savedState.heading = GetEntityHeading(ped)

    savedState.components = {}
    for i = 0, 11 do
        savedState.components[i] = {
            drawable = GetPedDrawableVariation(ped, i),
            texture  = GetPedTextureVariation(ped, i),
            palette  = GetPedPaletteVariation(ped, i),
        }
    end

    savedState.props = {}
    for i = 0, 7 do
        savedState.props[i] = {
            drawable = GetPedPropIndex(ped, i),
            texture  = GetPedPropTextureIndex(ped, i),
        }
    end

    local ok, blend = pcall(GetPedHeadBlendData, ped)
    if ok and blend and type(blend) == "table" then
        savedState.headBlend = {
            shapeFirst  = blend.shapeFirst  or blend[1] or 0,
            shapeSecond = blend.shapeSecond or blend[2] or 0,
            shapeThird  = blend.shapeThird  or blend[3] or 0,
            skinFirst   = blend.skinFirst   or blend[4] or 0,
            skinSecond  = blend.skinSecond  or blend[5] or 0,
            skinThird   = blend.skinThird   or blend[6] or 0,
            shapeMix    = (blend.shapeMix   or blend[7] or 0.0) + 0.0,
            skinMix     = (blend.skinMix    or blend[8] or 0.0) + 0.0,
            thirdMix    = (blend.thirdMix   or blend[9] or 0.0) + 0.0,
        }
    else
        savedState.headBlend = nil
    end

    savedState.faceFeatures = {}
    for i = 0, 19 do
        savedState.faceFeatures[i] = GetPedFaceFeature(ped, i)
    end

    savedState.headOverlays = {}
    for i = 0, 12 do
        savedState.headOverlays[i] = GetPedHeadOverlayValue(ped, i)
    end
end

local function restoreAppearance()
    local model = savedState.model
    if not model then return end

    if loadModel(model) then
        SetPlayerModel(PlayerId(), model)
        Wait(150)
        SetModelAsNoLongerNeeded(model)
        Wait(150)
    end

    local ped = PlayerPedId()

    if savedState.coords then
        local c = savedState.coords
        FreezeEntityPosition(ped, true)
        SetEntityCollision(ped, false, false)
        SetEntityCoordsNoOffset(ped, c.x, c.y, c.z, false, false, false)
        if savedState.heading then
            SetEntityHeading(ped, savedState.heading)
        end

        SetFocusPosAndVel(c.x, c.y, c.z, 0.0, 0.0, 0.0)
        RequestCollisionAtCoord(c.x, c.y, c.z)
        NewLoadSceneStart(c.x, c.y, c.z, 100.0, 0)

        local deadline = GetGameTimer() + 5000
        while not HasCollisionLoadedAroundEntity(ped) and GetGameTimer() < deadline do
            RequestCollisionAtCoord(c.x, c.y, c.z)
            Wait(0)
        end
        if IsNewLoadSceneActive() then
            NewLoadSceneStop()
        end
        ClearFocus()
    end

    local hb = savedState.headBlend
    if hb then
        SetPedHeadBlendData(ped, hb.shapeFirst, hb.shapeSecond, hb.shapeThird,
            hb.skinFirst, hb.skinSecond, hb.skinThird,
            hb.shapeMix, hb.skinMix, hb.thirdMix, false)
    end

    for i = 0, 19 do
        if savedState.faceFeatures[i] then
            SetPedFaceFeature(ped, i, savedState.faceFeatures[i])
        end
    end

    for i = 0, 12 do
        local v = savedState.headOverlays[i]
        if v and v >= 0 then
            SetPedHeadOverlay(ped, i, v, 1.0)
        end
    end

    for i = 0, 11 do
        local c = savedState.components[i]
        if c then
            SetPedComponentVariation(ped, i, c.drawable, c.texture, c.palette)
        end
    end

    for i = 0, 7 do
        local p = savedState.props[i]
        if p then
            if p.drawable == -1 then
                ClearPedProp(ped, i)
            else
                SetPedPropIndex(ped, i, p.drawable, p.texture, true)
            end
        end
    end

    SetEntityCollision(ped, true, true)
    FreezeEntityPosition(ped, false)
    ClearPedTasksImmediately(ped)
    Wait(100)
    ClearPedTasks(ped)
    SetPlayerControl(PlayerId(), true, 0)
end

---------------------------------------------------------------------
-- Studio ped / entities
---------------------------------------------------------------------
local function setupStudioPed(model)
    if not loadModel(model) then
        return PlayerPedId()
    end

    SetPlayerModel(PlayerId(), model)
    Wait(150)
    SetModelAsNoLongerNeeded(model)
    Wait(150)

    local ped = PlayerPedId()
    SetPedHeadBlendData(ped, 0, 0, 0, 0, 0, 0, 0.0, 0.0, 0.0, false)

    local studio = Customize.StudioCoords
    SetEntityCoordsNoOffset(ped, studio.x, studio.y, studio.z, false, false, false)
    SetEntityHeading(ped, Customize.StudioHeading)
    FreezeEntityPosition(ped, true)
    Wait(50)
    SetPlayerControl(PlayerId(), false, 0)
    return ped
end

-- Strip the ped down to only the components/overrides that should be visible.
--   visibleList: array of component ids that stay at drawable 0
--   overrides:   [componentId] = drawable
local function prepareComponents(ped, visibleList, overrides)
    SetPedDefaultComponentVariation(ped)
    Wait(150)

    for _, propId in ipairs({ 0, 1, 2, 6, 7 }) do
        ClearPedProp(ped, propId)
    end

    SetPlayerControl(PlayerId(), false, 0)
    FreezeEntityPosition(ped, true)

    local visible = {}
    for _, id in ipairs(visibleList or {}) do visible[id] = true end
    overrides = overrides or {}

    for i = 0, 11 do
        if overrides[i] then
            SetPedComponentVariation(ped, i, overrides[i], 0, 0)
        elseif visible[i] then
            SetPedComponentVariation(ped, i, 0, 0, 0)
        else
            SetPedComponentVariation(ped, i, -1, 0, 0)
        end
    end
end

local function spawnStudioVehicle(modelName)
    local hash = GetHashKey(modelName)
    if not loadModel(hash) then return nil end

    local studio = Customize.StudioCoords
    local p = GetEntityCoords(PlayerPedId())
    local veh = CreateVehicle(hash, p.x, p.y, p.z, Customize.StudioHeading, false, false)
    if not DoesEntityExist(veh) then return nil end

    SetEntityAsMissionEntity(veh, true, true)
    SetModelAsNoLongerNeeded(hash)
    SetEntityCollision(veh, false, false)
    FreezeEntityPosition(veh, true)
    SetEntityCoordsNoOffset(veh, studio.x, studio.y, studio.z + 1.0, false, false, false)
    SetEntityHeading(veh, Customize.StudioHeading)
    FreezeEntityPosition(veh, true)
    SetVehicleEngineOn(veh, false, true, true)
    SetVehicleHandbrake(veh, true)
    SetVehicleDoorsLocked(veh, 2)
    SetVehicleDirtLevel(veh, 0.0)
    SetVehicleColours(veh, vehicleColors.primary, vehicleColors.secondary)
    SetVehicleExtraColours(veh, 0, 0)

    studioEntity = veh
    return veh
end

local function spawnStudioObject(modelName)
    local hash = GetHashKey(modelName)
    if not loadModel(hash) then return nil end

    local studio = Customize.StudioCoords
    local p = GetEntityCoords(PlayerPedId())
    local obj = CreateObject(hash, p.x, p.y, p.z, false, false, false)
    if not DoesEntityExist(obj) then return nil end

    SetEntityAsMissionEntity(obj, true, true)
    SetModelAsNoLongerNeeded(hash)
    SetEntityCollision(obj, false, false)
    FreezeEntityPosition(obj, true)
    SetEntityCoordsNoOffset(obj, studio.x, studio.y, studio.z, false, false, false)
    PlaceObjectOnGroundProperly(obj)
    FreezeEntityPosition(obj, true)
    SetEntityHeading(obj, Customize.StudioHeading)

    studioEntity = obj
    return obj
end

local function deleteStudioEntity()
    if not studioEntity then return end

    local entity = studioEntity
    studioEntity = nil

    if DoesEntityExist(entity) then
        SetEntityAsMissionEntity(entity, true, true)
        DeleteEntity(entity)
        if DoesEntityExist(entity) then
            SetEntityAsNoLongerNeeded(entity)
            DeleteEntity(entity)
        end
    end
end

---------------------------------------------------------------------
-- Per-category camera setup
---------------------------------------------------------------------
-- Returns preset, hasSavedAngle
local function setupCategoryCamera(entity, cameraName)
    local preset = Customize.CameraPresets[cameraName]
    local hasSaved = savedCameraAngles[cameraName] ~= nil
    destroyCaptureCam()
    captureCam = createCaptureCam(entity, preset, cameraName)
    return preset, hasSaved
end

local function applyPedRotation(ped, preset, hasSaved)
    if hasSaved or preset.defaultAngleH then return end
    SetEntityRotation(ped, preset.rotation.x, preset.rotation.y, preset.rotation.z + headingOffset, 2, false)
end

---------------------------------------------------------------------
-- Capture routines
---------------------------------------------------------------------
-- selected: nil = everything, otherwise a set keyed by id
local function isSelected(selected, id)
    return not selected or selected[id]
end

local function captureComponents(ped, genderName, selected)
    local total, done = 0, 0

    for _, cat in ipairs(Customize.Categories) do
        if isSelected(selected, cat.componentId) then
            local drawables = GetNumberOfPedDrawableVariations(ped, cat.componentId)
            if Customize.CaptureAllTextures then
                for d = 0, drawables - 1 do
                    total = total + GetNumberOfPedTextureVariations(ped, cat.componentId, d)
                end
            else
                total = total + drawables
            end
        end
    end

    for _, cat in ipairs(Customize.Categories) do
        if isCancelled then return end

        if isSelected(selected, cat.componentId) then
            prepareComponents(ped, cat.visibleComponents, cat.componentOverrides)
            hideHead = cat.hideHead or false

            local preset, hasSaved = setupCategoryCamera(ped, cat.camera)

            for drawable = 0, GetNumberOfPedDrawableVariations(ped, cat.componentId) - 1 do
                if isCancelled then return end

                local maxTexture = Customize.CaptureAllTextures
                    and (GetNumberOfPedTextureVariations(ped, cat.componentId, drawable) - 1) or 0

                for texture = 0, maxTexture do
                    if isCancelled then return end
                    waitWhilePaused()
                    if isCancelled then return end

                    applyComponent(ped, cat.componentId, drawable, texture)
                    applyPedRotation(ped, preset, hasSaved)
                    Wait(Customize.WaitAfterApply)

                    local filename = texture > 0
                        and ("%s/%d/%d_%d"):format(genderName, cat.componentId, drawable, texture)
                        or  ("%s/%d/%d"):format(genderName, cat.componentId, drawable)

                    takeScreenshot(filename)
                    done = done + 1
                    sendProgress(done, total, cat.label)
                    Wait(Customize.WaitAfterCapture)
                    batchTick()
                end
            end
        end
    end
end

local function captureProps(ped, genderName, selected)
    local total, done = 0, 0

    for _, cat in ipairs(Customize.PropCategories) do
        if isSelected(selected, cat.propId) then
            local drawables = GetNumberOfPedPropDrawableVariations(ped, cat.propId)
            if Customize.CaptureAllTextures then
                for d = 0, drawables - 1 do
                    total = total + GetNumberOfPedPropTextureVariations(ped, cat.propId, d)
                end
            else
                total = total + drawables
            end
        end
    end

    for _, cat in ipairs(Customize.PropCategories) do
        if isCancelled then return end

        if isSelected(selected, cat.propId) then
            prepareComponents(ped, cat.visibleComponents, cat.componentOverrides)
            hideHead = cat.hideHead or false

            local preset, hasSaved = setupCategoryCamera(ped, cat.camera)
            playAnim(ped, cat.anim)

            for drawable = 0, GetNumberOfPedPropDrawableVariations(ped, cat.propId) - 1 do
                if isCancelled then return end

                local maxTexture = Customize.CaptureAllTextures
                    and (GetNumberOfPedPropTextureVariations(ped, cat.propId, drawable) - 1) or 0

                for texture = 0, maxTexture do
                    if isCancelled then return end
                    waitWhilePaused()
                    if isCancelled then return end

                    applyProp(ped, cat.propId, drawable, texture)
                    applyPedRotation(ped, preset, hasSaved)
                    Wait(Customize.WaitAfterApply)

                    local filename = texture > 0
                        and ("%s/prop_%d/%d_%d"):format(genderName, cat.propId, drawable, texture)
                        or  ("%s/prop_%d/%d"):format(genderName, cat.propId, drawable)

                    takeScreenshot(filename)
                    done = done + 1
                    sendProgress(done, total, cat.label)
                    Wait(Customize.WaitAfterCapture)
                    batchTick()
                end
            end

            stopAnim(ped)
            ClearPedProp(ped, cat.propId)
        end
    end
end

local function captureOverlays(ped, genderName, selected)
    local categories = Customize.OverlayCategories or {}
    local total, done = 0, 0

    for _, cat in ipairs(categories) do
        if isSelected(selected, cat.overlayIndex) then
            total = total + GetPedHeadOverlayNum(cat.overlayIndex)
        end
    end

    for _, cat in ipairs(categories) do
        if isCancelled then return end

        if isSelected(selected, cat.overlayIndex) then
            prepareComponents(ped, cat.visibleComponents, cat.componentOverrides)
            hideHead = false
            clearAllOverlays(ped)

            local preset, hasSaved = setupCategoryCamera(ped, cat.camera)

            for value = 0, GetPedHeadOverlayNum(cat.overlayIndex) - 1 do
                if isCancelled then return end
                waitWhilePaused()
                if isCancelled then return end

                applyOverlay(ped, cat.overlayIndex, value)
                applyPedRotation(ped, preset, hasSaved)
                Wait(Customize.WaitAfterApply)

                takeScreenshot(("%s/overlay_%d/%d"):format(genderName, cat.overlayIndex, value))
                done = done + 1
                sendProgress(done, total, cat.label)
                Wait(Customize.WaitAfterCapture)
                batchTick()
            end
        end
    end
end

-- selectedModels: set keyed by model name
local function captureVehicles(selectedModels)
    local models, total, done = {}, 0, 0
    for model in pairs(selectedModels) do
        models[#models + 1] = model
        total = total + 1
    end
    table.sort(models)

    for _, model in ipairs(models) do
        if isCancelled then return end
        waitWhilePaused()
        if isCancelled then return end

        deleteStudioEntity()
        local veh = spawnStudioVehicle(model)
        if veh then
            Wait(500)
            local preset = Customize.CameraPresets.vehicle
            destroyCaptureCam()
            captureCam = createCaptureCam(veh, preset, "vehicle")
            Wait(Customize.WaitAfterApply)

            takeScreenshot("vehicles/" .. model)
            done = done + 1
            sendProgress(done, total, model)

            deleteStudioEntity()
            Wait(Customize.WaitAfterCapture)
            batchTick()
        end
    end
end

-- selectedModels: set keyed by model name
local function captureObjects(selectedModels)
    local categories = Customize.ObjectCategories or {}
    local total, done = 0, 0

    for _, cat in ipairs(categories) do
        if not selectedModels or selectedModels[cat.model] then
            total = total + 1
        end
    end

    for _, cat in ipairs(categories) do
        if isCancelled then return end

        if not selectedModels or selectedModels[cat.model] then
            waitWhilePaused()
            if isCancelled then return end

            deleteStudioEntity()
            local obj = spawnStudioObject(cat.model)
            if obj then
                Wait(500)
                local preset = Customize.CameraPresets.object
                destroyCaptureCam()
                captureCam = createCaptureCam(obj, preset, "object")
                Wait(Customize.WaitAfterApply)

                takeScreenshot("objects/" .. cat.model)
                done = done + 1
                sendProgress(done, total, cat.label)

                deleteStudioEntity()
                Wait(Customize.WaitAfterCapture)
                batchTick()
            end
        end
    end
end

---------------------------------------------------------------------
-- Session lifecycle
---------------------------------------------------------------------
local function finishCapture()
    destroyCaptureCam()
    deleteStudioEntity()
    setHudHidden(false)

    hideHead = false
    isCapturing = false
    isPreviewing = false
    isPaused = false
    isCancelled = false
    captureMode = "clothing"

    ensureVisible(PlayerPedId())
    restoreAppearance()
    TriggerServerEvent("oxlyn_recorder:server:resetBucket")
    SetNuiFocus(false, false)
end

local function resetPreviewState()
    destroyCaptureCam()
    deleteStudioEntity()
    hideHead = false
    headingOffset = 0.0
    ensureVisible(PlayerPedId())
    Wait(200)
end

-- Move the (hidden) player into the studio so a vehicle/object can be shot
local function enterEntityMode(mode)
    resetPreviewState()
    captureMode = mode

    local ped = PlayerPedId()
    local studio = Customize.StudioCoords
    SetEntityCoordsNoOffset(ped, studio.x, studio.y, studio.z, false, false, false)
    FreezeEntityPosition(ped, true)
    SetEntityVisible(ped, false, false)
    Wait(200)
end

local function cancelPreview()
    if not isPreviewing then return end
    isPreviewing = false

    destroyPreviewCam()
    deleteStudioEntity()
    captureMode = "clothing"

    ensureVisible(PlayerPedId())
    setHudHidden(false)
    restoreAppearance()
    TriggerServerEvent("oxlyn_recorder:server:resetBucket")
    SetNuiFocus(false, false)
end

local function closeMenu()
    isMenuMode = false

    destroyPreviewCam()
    deleteStudioEntity()
    setHudHidden(false)
    captureMode = "clothing"

    ensureVisible(PlayerPedId())
    restoreAppearance()
    TriggerServerEvent("oxlyn_recorder:server:resetBucket")
    SetNuiFocus(false, false)
end

-- Main capture entry point. Arguments are arrays of selected ids/models from the NUI.
local function runCapture(components, props, vehicles, objects, overlays)
    headingOffset = math.deg(camAngleH) - Customize.StudioHeading
    destroyPreviewCam()
    deleteStudioEntity()

    isPreviewing = false
    isCapturing = true
    isPaused = false
    isCancelled = false
    captureCounter = 0

    local function toSet(list)
        local set = {}
        for _, v in ipairs(list or {}) do set[v] = true end
        return set
    end

    local componentSet = toSet(components)
    local propSet      = toSet(props)
    local overlaySet   = toSet(overlays)
    local vehicleSet   = toSet(vehicles)
    local objectSet    = toSet(objects)

    local doClothing = next(componentSet) or next(propSet) or next(overlaySet)
    local doVehicles = next(vehicleSet)
    local doObjects  = next(objectSet)

    SendNUIMessage({ type = "captureStart" })
    SetNuiFocus(false, false)
    Wait(300)

    if doClothing and not isCancelled then
        captureMode = "clothing"
        local ped = PlayerPedId()
        captureComponents(ped, gender, componentSet)
        if not isCancelled then captureProps(ped, gender, propSet) end
        if not isCancelled then captureOverlays(ped, gender, overlaySet) end
    end

    if doVehicles and not isCancelled then
        enterEntityMode("vehicle")
        captureVehicles(vehicleSet)
    end

    if doObjects and not isCancelled then
        enterEntityMode("object")
        captureObjects(objectSet)
    end

    local wasCancelled = isCancelled
    finishCapture()
    SendNUIMessage({ type = wasCancelled and "captureCancelled" or "captureComplete" })
end

-- Re-capture a specific list of { type, id, drawable, texture } items
local function recaptureItems(items)
    -- Lookup tables keyed by "<type>_<id>"
    local cameraByKey, visibleByKey, overridesByKey, hideHeadByKey, animByKey = {}, {}, {}, {}, {}

    for _, cat in ipairs(Customize.Categories) do
        local key = "component_" .. cat.componentId
        cameraByKey[key]    = cat.camera
        visibleByKey[key]   = cat.visibleComponents
        overridesByKey[key] = cat.componentOverrides
        hideHeadByKey[key]  = cat.hideHead or false
    end
    for _, cat in ipairs(Customize.PropCategories) do
        local key = "prop_" .. cat.propId
        cameraByKey[key]    = cat.camera
        visibleByKey[key]   = cat.visibleComponents
        overridesByKey[key] = cat.componentOverrides
        hideHeadByKey[key]  = cat.hideHead or false
        animByKey[key]      = cat.anim
    end
    for _, cat in ipairs(Customize.OverlayCategories or {}) do
        local key = "overlay_" .. cat.overlayIndex
        cameraByKey[key]   = cat.camera
        visibleByKey[key]  = cat.visibleComponents
        hideHeadByKey[key] = false
    end

    local total = #items
    local model = savedState.model or GetEntityModel(PlayerPedId())

    setHudHidden(true)
    TriggerServerEvent("oxlyn_recorder:server:setBucket", Customize.RoutingBucket)
    Wait(500)

    local ped = setupStudioPed(model)
    isCapturing = true
    isPaused = false
    isCancelled = false
    captureCounter = 0

    SendNUIMessage({ type = "captureStart" })
    SetNuiFocus(false, false)
    Wait(300)

    local lastCamera, lastAnim, done = nil, nil, 0

    for _, item in ipairs(items) do
        if isCancelled then break end
        waitWhilePaused()
        if isCancelled then break end

        local key = item.type .. "_" .. item.id
        local anim = animByKey[key]

        prepareComponents(ped, visibleByKey[key], overridesByKey[key])
        hideHead = hideHeadByKey[key] or false

        local cameraName = cameraByKey[key] or "torso"
        local preset = Customize.CameraPresets[cameraName]
        local hasSaved = savedCameraAngles[cameraName] ~= nil

        if cameraName ~= lastCamera then
            if lastAnim then stopAnim(ped) end
            destroyCaptureCam()
            captureCam = createCaptureCam(ped, preset, cameraName)
            lastCamera = cameraName
            lastAnim = nil
        end

        if anim and anim ~= lastAnim then
            playAnim(ped, anim)
            lastAnim = anim
        elseif not anim and lastAnim then
            stopAnim(ped)
            lastAnim = nil
        end

        if item.type == "overlay" then
            clearAllOverlays(ped)
            applyOverlay(ped, item.id, item.drawable)
        elseif item.type == "component" then
            applyComponent(ped, item.id, item.drawable, item.texture)
        else
            applyProp(ped, item.id, item.drawable, item.texture)
        end

        applyPedRotation(ped, preset, hasSaved)
        Wait(Customize.WaitAfterApply)

        local filename
        if item.type == "overlay" then
            filename = ("%s/overlay_%d/%d"):format(gender, item.id, item.drawable)
        elseif item.type == "component" then
            filename = item.texture > 0
                and ("%s/%d/%d_%d"):format(gender, item.id, item.drawable, item.texture)
                or  ("%s/%d/%d"):format(gender, item.id, item.drawable)
        else
            filename = item.texture > 0
                and ("%s/prop_%d/%d_%d"):format(gender, item.id, item.drawable, item.texture)
                or  ("%s/prop_%d/%d"):format(gender, item.id, item.drawable)
        end

        takeScreenshot(filename)
        done = done + 1
        sendProgress(done, total, item.type == "component" and tostring(item.id) or ("prop_" .. item.id))
        Wait(Customize.WaitAfterCapture)
        batchTick()
    end

    local wasCancelled = isCancelled
    finishCapture()
    SendNUIMessage({ type = "forceClose" })
    SendNUIMessage({ type = wasCancelled and "captureCancelled" or "captureComplete" })
end

---------------------------------------------------------------------
-- Category list sent to the UI
---------------------------------------------------------------------
local function buildCategoryList(includeCounts)
    local list = {}

    for _, cat in ipairs(Customize.Categories) do
        local entry = { type = "component", id = cat.componentId, label = cat.label, camera = cat.camera }
        if includeCounts then
            entry.drawables = GetNumberOfPedDrawableVariations(PlayerPedId(), cat.componentId)
        end
        list[#list + 1] = entry
    end

    for _, cat in ipairs(Customize.PropCategories) do
        local entry = { type = "prop", id = cat.propId, label = cat.label, camera = cat.camera }
        if includeCounts then
            entry.drawables = GetNumberOfPedPropDrawableVariations(PlayerPedId(), cat.propId)
        end
        list[#list + 1] = entry
    end

    for _, cat in ipairs(Customize.OverlayCategories or {}) do
        local entry = { type = "overlay", id = cat.overlayIndex, label = cat.label, camera = cat.camera }
        if includeCounts then
            entry.drawables = GetPedHeadOverlayNum(cat.overlayIndex)
        end
        list[#list + 1] = entry
    end

    -- vehicles grouped by category
    local byCategory, order = {}, {}
    for _, v in ipairs(getVehicleList()) do
        local cat = v.category or "Other"
        if not byCategory[cat] then
            byCategory[cat] = {}
            order[#order + 1] = cat
        end
        table.insert(byCategory[cat], v.model)
    end
    for _, cat in ipairs(order) do
        list[#list + 1] = {
            type = "vehicle", id = cat, label = cat, camera = "vehicle",
            drawables = #byCategory[cat], models = byCategory[cat],
        }
    end

    for _, obj in ipairs(Customize.ObjectCategories or {}) do
        list[#list + 1] = {
            type = "object", id = obj.model, label = obj.label,
            camera = "object", drawables = 1,
        }
    end

    return list
end

---------------------------------------------------------------------
-- Entry points (commands)
---------------------------------------------------------------------
local function openCapturePreview()
    if isCapturing or isPreviewing then
        notify("Capture already in progress!")
        return
    end

    savedCameraAngles = {}
    currentPreset = nil
    isPreviewing = true

    local ped = PlayerPedId()
    gender = getPedGender(ped)
    saveAppearance(ped)

    TriggerServerEvent("oxlyn_recorder:server:setBucket", Customize.RoutingBucket)
    Wait(500)
    setHudHidden(true)

    ped = setupStudioPed(savedState.model)

    local categories = buildCategoryList(false)
    createPreviewCam(ped, categories[1] and categories[1].camera or "torso")

    SendNUIMessage({ type = "capturePreview", categories = categories })
    SetNuiFocus(true, true)
end

local function openMenu()
    if isCapturing or isPreviewing then return end
    isMenuMode = true

    local ped = PlayerPedId()
    gender = getPedGender(ped)
    saveAppearance(ped)

    TriggerServerEvent("oxlyn_recorder:server:setBucket", Customize.RoutingBucket)
    Wait(500)
    setHudHidden(true)

    ped = setupStudioPed(savedState.model)

    local categories = buildCategoryList(true)
    createPreviewCam(ped, categories[1] and categories[1].camera or "torso")

    SetNuiFocus(true, true)
    SendNUIMessage({
        type = "openMenu",
        gender = gender,
        categories = categories,
        imgExt = Customize.TransparentBg and "png" or (Customize.ScreenshotFormat or "png"),
    })
end

-- Shared by /shotcar and /shotprop
local function startSingleEntityPreview(entityType, modelName)
    isPreviewing = true
    captureMode = entityType
    saveAppearance(PlayerPedId())

    TriggerServerEvent("oxlyn_recorder:server:setBucket", Customize.RoutingBucket)
    Wait(500)
    setHudHidden(true)

    local ped = PlayerPedId()
    local studio = Customize.StudioCoords
    SetEntityCoordsNoOffset(ped, studio.x, studio.y, studio.z, false, false, false)
    FreezeEntityPosition(ped, true)
    SetEntityVisible(ped, false, false)

    if entityType == "vehicle" then
        spawnStudioVehicle(modelName)
    else
        spawnStudioObject(modelName)
    end
    Wait(300)

    if studioEntity and DoesEntityExist(studioEntity) then
        local c = GetEntityCoords(studioEntity)
        local preset = Customize.CameraPresets[entityType]
        local defaultDist = entityType == "vehicle" and 8.0 or 3.0
        local defaultCamZ = entityType == "vehicle" and 1.5 or 0.5

        camTarget = vector3(c.x, c.y, c.z + preset.zPos)
        camDefaultDist = preset.dist or defaultDist
        camDist = camDefaultDist
        camFov = preset.fov
        camAngleH = math.rad(preset.defaultAngleH or 225.0)
        camZOffset = preset.defaultCamZ or defaultCamZ
        camRoll = preset.defaultRoll or 0.0

        local camX = camTarget.x + camDist * math.sin(camAngleH)
        local camY = camTarget.y - camDist * math.cos(camAngleH)
        previewCam = CreateCamWithParams("DEFAULT_SCRIPTED_CAMERA", camX, camY, camTarget.z, 0.0, 0.0, 0.0, camFov, false, 0)
        SetCamActive(previewCam, true)
        RenderScriptCams(true, false, 0, true, true)
        updatePreviewCam()

        SendNUIMessage({ type = "singleEntityPreview", model = modelName, entityType = entityType })
        SetNuiFocus(true, true)
    end
end

RegisterCommand(Customize.Command, function()
    openCapturePreview()
end, Customize.AceRestricted)

RegisterCommand(Customize.MenuCommand, function()
    openMenu()
end, Customize.AceRestricted)

RegisterCommand("shotcar", function(_, args)
    if isCapturing or isPreviewing then return end
    if #args == 0 then
        notify("Usage: /shotcar <modelname>")
        return
    end

    local modelName = args[1]
    if not IsModelAVehicle(GetHashKey(modelName)) then
        notify("Invalid vehicle model: " .. modelName)
        return
    end

    startSingleEntityPreview("vehicle", modelName)
end, Customize.AceRestricted)

RegisterCommand("shotprop", function(_, args)
    if isCapturing or isPreviewing then return end
    if #args == 0 then
        notify("Usage: /shotprop <modelname>")
        return
    end

    local modelName = args[1]
    if not IsModelValid(GetHashKey(modelName)) then
        notify("Invalid object model: " .. modelName)
        return
    end

    startSingleEntityPreview("object", modelName)
end, Customize.AceRestricted)

---------------------------------------------------------------------
-- Render loop
---------------------------------------------------------------------
CreateThread(function()
    while true do
        local active = isCapturing or isPreviewing or isMenuMode

        if active then
            local ped = PlayerPedId()
            suppressWorld()
            ClearPedTasksImmediately(ped)

            local subject = ped
            if captureMode ~= "clothing" and studioEntity and DoesEntityExist(studioEntity) then
                subject = studioEntity
            end

            if Customize.TransparentBg then
                drawGreenScreen(subject)
            end

            if captureMode == "clothing" then
                drawHeadMask(ped)
            end

            if (isPreviewing or isMenuMode) and not isCapturing then
                drawLetterbox()
                drawCrosshair()
                drawCameraDebug()
            end
        end

        Wait(active and 0 or 1000)
    end
end)

---------------------------------------------------------------------
-- Input thread (ESC / pause key handling)
---------------------------------------------------------------------
CreateThread(function()
    while true do
        local active = isMenuMode or isPreviewing or (isCapturing and not isPaused)
        Wait(active and 0 or 500)

        if isMenuMode then
            for _, control in ipairs({ 1, 2, 142, 18, 322, 200 }) do
                DisableControlAction(0, control, true)
            end
            if IsDisabledControlJustReleased(0, 322) or IsDisabledControlJustReleased(0, 200) then
                SendNUIMessage({ type = "forceClose" })
                closeMenu()
            end

        elseif isPreviewing then
            DisableControlAction(0, 322, true)
            DisableControlAction(0, 200, true)
            if IsDisabledControlJustReleased(0, 322) or IsDisabledControlJustReleased(0, 200) then
                SendNUIMessage({ type = "forceClose" })
                cancelPreview()
            end

        elseif isCapturing and not isPaused then
            DisableControlAction(0, 22, true)    -- SPACE: pause
            DisableControlAction(0, 322, true)   -- ESC: cancel
            DisableControlAction(0, 200, true)

            if IsDisabledControlJustReleased(0, 22) then
                isPaused = true
            end
            if IsDisabledControlJustReleased(0, 322) or IsDisabledControlJustReleased(0, 200) then
                isCancelled = true
                isPaused = false
            end
        end
    end
end)

---------------------------------------------------------------------
-- NUI callbacks
---------------------------------------------------------------------
RegisterNUICallback("startCapture", function(data, cb)
    cb("ok")
    if not isPreviewing then return end

    pendingUploads = 0
    CreateThread(function()
        runCapture(
            data.selectedComponents or {},
            data.selectedProps or {},
            data.selectedVehicles or {},
            data.selectedObjects or {},
            data.selectedOverlays or {}
        )
    end)
end)

RegisterNUICallback("cancelPreview", function(_, cb)
    cancelPreview()
    cb("ok")
end)

RegisterNUICallback("pauseCapture", function(_, cb)
    isPaused = true
    cb("ok")
end)

RegisterNUICallback("resumeCapture", function(_, cb)
    isPaused = false
    cb("ok")
end)

RegisterNUICallback("cancelCapture", function(_, cb)
    isCancelled = true
    isPaused = false
    cb("ok")
end)

RegisterNUICallback("closeMenu", function(_, cb)
    closeMenu()
    cb("ok")
end)

RegisterNUICallback("applyClothing", function(data, cb)
    cb("ok")
    local ped = PlayerPedId()

    if data.itemType == "component" then
        SetPedComponentVariation(ped, data.id, data.drawable, data.texture, 0)

    elseif data.itemType == "prop" then
        if data.drawable == -1 then
            ClearPedProp(ped, data.id)
        else
            SetPedPropIndex(ped, data.id, data.drawable, data.texture, true)
        end

    elseif data.itemType == "overlay" then
        clearAllOverlays(ped)
        applyOverlay(ped, data.id, data.drawable)

    elseif data.itemType == "vehicle" and data.model then
        CreateThread(function()
            deleteStudioEntity()
            Wait(0)
            SetEntityVisible(ped, false, false)
            captureMode = "vehicle"
            spawnStudioVehicle(data.model)
            Wait(300)

            if studioEntity and DoesEntityExist(studioEntity) then
                local c = GetEntityCoords(studioEntity)
                local preset = Customize.CameraPresets.vehicle
                if preset then
                    camTarget = vector3(c.x, c.y, c.z + preset.zPos)
                    updatePreviewCam()
                end
            end
        end)
    end
end)

-- Finds the category definition matching a setCameraPreset request
local function findCategoryForPreview(data)
    if data.categoryType == "component" then
        for _, cat in ipairs(Customize.Categories) do
            if cat.componentId == data.categoryId then return cat end
        end
    elseif data.categoryType == "overlay" then
        for _, cat in ipairs(Customize.OverlayCategories or {}) do
            if cat.overlayIndex == data.categoryId then return cat end
        end
    else
        for _, cat in ipairs(Customize.PropCategories) do
            if cat.propId == data.categoryId then return cat end
        end
    end
    return nil
end

RegisterNUICallback("setCameraPreset", function(data, cb)
    local cameraName = data.camera or "torso"
    currentPreset = cameraName

    local isVehicle = data.categoryType == "vehicle"
    if not isVehicle then
        applyCameraPreset(cameraName)
    end

    if (isPreviewing or isMenuMode) and data.categoryType and data.categoryId ~= nil then
        if isVehicle then
            vehiclePreviewToken = vehiclePreviewToken + 1
            local token = vehiclePreviewToken

            CreateThread(function()
                local ped = PlayerPedId()
                deleteStudioEntity()
                Wait(0)
                if vehiclePreviewToken ~= token then return end

                SetEntityVisible(ped, false, false)
                hideHead = false
                captureMode = data.categoryType

                local model = data.firstModel
                if not model then
                    for _, v in ipairs(getVehicleList()) do
                        if v.category == data.categoryId then
                            model = v.model
                            break
                        end
                    end
                end
                if model then spawnStudioVehicle(model) end

                Wait(300)
                if vehiclePreviewToken ~= token then
                    deleteStudioEntity()
                    return
                end

                if studioEntity and DoesEntityExist(studioEntity) then
                    local c = GetEntityCoords(studioEntity)
                    local preset = Customize.CameraPresets[cameraName]
                    if preset then
                        camTarget = vector3(c.x, c.y, c.z + preset.zPos)
                        camDefaultDist = preset.dist or 8.0
                        camDist = camDefaultDist
                        camFov = preset.fov
                        camAngleH = math.rad(preset.defaultAngleH or 225.0)
                        camZOffset = preset.defaultCamZ or 0.0
                        camRoll = preset.defaultRoll or 0.0
                        if previewCam then SetCamFov(previewCam, camFov) end
                        updatePreviewCam()
                    end
                end
            end)
        else
            local ped = PlayerPedId()
            if captureMode ~= "clothing" then
                deleteStudioEntity()
                SetEntityVisible(ped, true, false)
                captureMode = "clothing"
            end

            local visible, previewDrawable, overrides, hide = {}, 0, nil, false
            local cat = findCategoryForPreview(data)
            if cat then
                visible = cat.visibleComponents or {}
                overrides = cat.componentOverrides
                if data.categoryType ~= "overlay" then
                    previewDrawable = cat.previewDrawable or 0
                    hide = cat.hideHead or false
                end
            end

            hideHead = hide
            prepareComponents(ped, visible, overrides)
            clearAllOverlays(ped)

            if data.categoryType == "overlay" then
                applyOverlay(ped, data.categoryId, 0)
            elseif data.categoryType == "component" then
                SetPedComponentVariation(ped, data.categoryId, previewDrawable, 0, 0)
            else
                SetPedPropIndex(ped, data.categoryId, previewDrawable, 0, true)
            end
        end
    end

    -- Re-apply a camera angle the user saved earlier for this preset
    local saved = savedCameraAngles[cameraName]
    if saved then
        camAngleH = saved.angleH
        camDist = saved.dist
        camFov = saved.fov
        camZOffset = saved.camZ or 0.0
        camRoll = saved.roll or 0.0
        if saved.zPos then
            camTarget = vector3(camTarget.x, camTarget.y, getBaseZ() + saved.zPos)
        end
        if previewCam then SetCamFov(previewCam, camFov) end
        updatePreviewCam()
    end

    cb("ok")
end)

RegisterNUICallback("saveCameraAngle", function(data, cb)
    local cameraName = data.camera or currentPreset
    if cameraName and previewCam then
        savedCameraAngles[cameraName] = {
            angleH = camAngleH,
            dist   = camDist,
            fov    = camFov,
            zPos   = camTarget.z - getBaseZ(),
            camZ   = camZOffset,
            roll   = camRoll,
        }
        cb({ saved = true, camera = cameraName })
    else
        cb({ saved = false })
    end
end)

RegisterNUICallback("getCameraValues", function(_, cb)
    if not previewCam then
        cb({})
        return
    end

    local values = {
        preset = currentPreset or "?",
        fov    = tonumber(("%.1f"):format(camFov)),
        dist   = tonumber(("%.2f"):format(camDist)),
        angleH = tonumber(("%.1f"):format(math.deg(camAngleH))),
        camZ   = tonumber(("%.2f"):format(camZOffset)),
        zPos   = tonumber(("%.2f"):format(camTarget.z - getBaseZ())),
        roll   = tonumber(("%.1f"):format(camRoll)),
    }

    local luaFormat = ("{ fov = %s, zPos = %s, rotation = vector3(0.0, 0.0, 0.0), dist = %s, defaultAngleH = %s, defaultCamZ = %s, defaultRoll = %s }")
        :format(values.fov, values.zPos, values.dist, values.angleH, values.camZ, values.roll)

    print(("[oxlyn_recorder] %s = %s"):format(values.preset, luaFormat))
    values.luaFormat = luaFormat
    cb(values)
end)

RegisterNUICallback("rotateCamera", function(data, cb)
    if previewCam then
        camAngleH = camAngleH - (data.deltaX or 0) * 0.005
        camZOffset = camZOffset - (data.deltaY or 0) * 0.003
        updatePreviewCam()
    end
    cb("ok")
end)

RegisterNUICallback("zoomCamera", function(data, cb)
    if previewCam then
        local maxDist = (captureMode == "vehicle" and 20.0) or (captureMode == "object" and 10.0) or 5.0
        camDist = math.max(0.1, math.min(maxDist, camDist + (data.delta or 0) * 0.1))
        updatePreviewCam()
    end
    cb("ok")
end)

RegisterNUICallback("rollCamera", function(data, cb)
    if previewCam then
        camRoll = camRoll + (data.deltaX or 0) * 0.3
        updatePreviewCam()
    end
    cb("ok")
end)

RegisterNUICallback("adjustZPos", function(data, cb)
    if previewCam then
        camTarget = vector3(camTarget.x, camTarget.y, camTarget.z + (data.delta or 0))
        updatePreviewCam()
    end
    cb("ok")
end)

RegisterNUICallback("adjustFov", function(data, cb)
    if previewCam then
        camFov = math.max(5.0, math.min(120.0, camFov + (data.delta or 0)))
        SetCamFov(previewCam, camFov)
    end
    cb("ok")
end)

RegisterNUICallback("resetCameraPreset", function(_, cb)
    if previewCam and currentPreset then
        applyCameraPreset(currentPreset)
    end
    cb("ok")
end)

RegisterNUICallback("setVehicleColor", function(data, cb)
    vehicleColors.primary   = data.primary   or vehicleColors.primary
    vehicleColors.secondary = data.secondary or vehicleColors.secondary

    if studioEntity and DoesEntityExist(studioEntity) and captureMode == "vehicle" then
        SetVehicleColours(studioEntity, vehicleColors.primary, vehicleColors.secondary)
    end
    cb("ok")
end)

RegisterNUICallback("getTextures", function(data, cb)
    local ped = PlayerPedId()
    local count
    if data.itemType == "overlay" then
        count = 0
    elseif data.itemType == "component" then
        count = GetNumberOfPedTextureVariations(ped, data.id, data.drawable)
    else
        count = GetNumberOfPedPropTextureVariations(ped, data.id, data.drawable)
    end
    cb({ count = count })
end)

RegisterNUICallback("enterRecapturePreview", function(_, cb)
    isPreviewing = true
    setHudHidden(true)
    TriggerServerEvent("oxlyn_recorder:server:setBucket", Customize.RoutingBucket)
    Wait(500)

    local ped = setupStudioPed(savedState.model or GetEntityModel(PlayerPedId()))
    destroyPreviewCam()
    createPreviewCam(ped)
    cb("ok")
end)

RegisterNUICallback("cancelRecapturePreview", function(_, cb)
    isPreviewing = false
    isMenuMode = false
    destroyPreviewCam()
    setHudHidden(false)
    restoreAppearance()
    TriggerServerEvent("oxlyn_recorder:server:resetBucket")
    SetNuiFocus(false, false)
    cb("ok")
end)

RegisterNUICallback("recaptureItems", function(data, cb)
    cb("ok")

    local items = data.items or {}
    if #items == 0 then return end

    gender = getPedGender(PlayerPedId())
    headingOffset = 0.0
    isPreviewing = false
    isMenuMode = false

    -- camera name for each "<type>_<id>" key
    local cameraByKey = {}
    for _, cat in ipairs(Customize.Categories) do
        cameraByKey["component_" .. cat.componentId] = cat.camera
    end
    for _, cat in ipairs(Customize.PropCategories) do
        cameraByKey["prop_" .. cat.propId] = cat.camera
    end
    for _, cat in ipairs(Customize.OverlayCategories or {}) do
        cameraByKey["overlay_" .. cat.overlayIndex] = cat.camera
    end

    -- Carry the current preview camera over as the saved angle for every camera used by the items
    savedCameraAngles = {}
    if previewCam then
        local current = {
            angleH = camAngleH, dist = camDist, fov = camFov,
            camZ = camZOffset, roll = camRoll,
        }
        local seen = {}
        for _, item in ipairs(items) do
            local cameraName = cameraByKey[item.type .. "_" .. item.id]
            if cameraName and not seen[cameraName] then
                savedCameraAngles[cameraName] = current
                seen[cameraName] = true
            end
        end
    end

    destroyPreviewCam()
    CreateThread(function()
        recaptureItems(items)
    end)
end)

RegisterNUICallback("confirmSingleCapture", function(data, cb)
    cb("ok")
    if not (isPreviewing and studioEntity) then return end

    local model = data.model or ""
    local entityType = data.entityType or "object"

    CreateThread(function()
        headingOffset = math.deg(camAngleH) - Customize.StudioHeading
        destroyPreviewCam()
        isPreviewing = false
        isCapturing = true
        captureCounter = 0

        SendNUIMessage({ type = "captureStart" })
        SetNuiFocus(false, false)
        Wait(300)

        local preset = Customize.CameraPresets[entityType == "vehicle" and "vehicle" or "object"]
        destroyCaptureCam()
        captureCam = createCaptureCam(studioEntity, preset, entityType)
        Wait(Customize.WaitAfterApply)

        local folder = entityType == "vehicle" and "vehicles" or "objects"
        takeScreenshot(folder .. "/" .. model)
        sendProgress(1, 1, model)

        finishCapture()
        SendNUIMessage({ type = "captureComplete" })
    end)
end)

RegisterNUICallback("cancelSingleCapture", function(_, cb)
    cancelPreview()
    cb("ok")
end)

---------------------------------------------------------------------
-- Exports
---------------------------------------------------------------------
exports("getPhotoURL", function(genderName, itemType, id, drawable, texture)
    local prefix = (itemType == "overlay" and "overlay_") or (itemType == "prop" and "prop_") or ""

    if itemType == "overlay" then
        return ("https://cfx-nui-oxlyn_recorder/shots/%s/%s%d/%d.%s")
            :format(genderName, prefix, id, drawable, Customize.ScreenshotFormat)
    end

    return ("https://cfx-nui-oxlyn_recorder/shots/%s/%s%d/%d_%d.%s")
        :format(genderName, prefix, id, drawable, texture, Customize.ScreenshotFormat)
end)

exports("getShotsBaseURL", function()
    return "https://cfx-nui-oxlyn_recorder/shots"
end)

exports("getPhotoFormat", function()
    return Customize.ScreenshotFormat
end)

exports("getVehiclePhotoURL", function(model)
    return ("https://cfx-nui-oxlyn_recorder/shots/vehicles/%s.%s"):format(model, Customize.ScreenshotFormat)
end)

exports("getObjectPhotoURL", function(model)
    return ("https://cfx-nui-oxlyn_recorder/shots/objects/%s.%s"):format(model, Customize.ScreenshotFormat)
end)