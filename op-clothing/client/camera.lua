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
OPC.Camera = OPC.Camera or {}
local Camera = OPC.Camera

local isActive = false
local camHandle = nil

local camState = {
    preset = "full",
    zoom = 1.0,
    previewCenterX = 0.65,
    camHeading = 0.0,
    height = 0.0,
    shopMode = nil,
    tattooPan = false,
    lastFocusCategory = nil,
    lastTattooZone = nil,
}

local PRESETS = {
    full = { dist = 2.8, aimZ = -0.1, fov = 45.0 },
    upper = { dist = 1.85, aimZ = 0.28, fov = 38.0 },
    lower = { dist = 1.85, aimZ = -0.45, fov = 38.0 },
    head = { dist = 1.4, aimZ = 0.62, fov = 32.0 },
    feet = { dist = 1.45, aimZ = -0.85, fov = 34.0 },
}

local CATEGORY_PRESET = {
    identity = "head",
    heritage = "head",
    facefeatures = "head",
    eyecolor = "head",
    hairfade = "head",
    mask = "head",
    hair = "head",
    beard = "head",
    eyebrows = "head",
    makeup = "head",
    blush = "head",
    lipstick = "head",
    blemishes = "head",
    ageing = "head",
    complexion = "head",
    sundamage = "head",
    moles = "head",
    glasses = "head",
    ears = "head",
    hat = "head",
    torso = "upper",
    undershirt = "upper",
    jacket = "upper",
    accessory = "upper",
    armor = "upper",
    decals = "upper",
    bag = "upper",
    chesthair = "upper",
    watch = "upper",
    bracelet = "upper",
    pants = "lower",
    shoes = "feet",
}

local TATTOO_ZONE_PRESET = {
    ZONE_HEAD = "head",
    ZONE_HAIR = "head",
    ZONE_TORSO = "upper",
    ZONE_LEFT_ARM = "upper",
    ZONE_RIGHT_ARM = "upper",
    ZONE_LEFT_LEG = "lower",
    ZONE_RIGHT_LEG = "lower",
}

-- Reads a value from Config.Preview, falling back to the default when the
-- preview table or the key is missing.
local function getPreviewSetting(key, default)
    local preview = nil
    if Config then
        preview = Config.Preview
    end
    if preview then
        local value = preview[key]
        if value ~= nil then
            return value
        end
    end
    return default
end

local function clamp(value, low, high)
    if value < low then
        return low
    end
    if high < value then
        return high
    end
    return value
end

local function getPreset()
    return PRESETS[camState.preset] or PRESETS.full
end

local function clampZoom()
    camState.zoom = clamp(camState.zoom,
        getPreviewSetting("ZoomMin", 0.35),
        getPreviewSetting("ZoomMax", 5.5))
end

local function resetZoomToDistance()
    local distance = getPreviewSetting("DefaultViewDistance", 2.4)
    if type(distance) ~= "number" or distance <= 0.0 then
        return
    end
    local baseDist = getPreset().dist
    if baseDist <= 0.0 then
        return
    end
    camState.zoom = distance / baseDist
    clampZoom()
end

local function headingToDirection(heading)
    local rad = math.rad(heading)
    return vec3(-math.sin(rad), math.cos(rad), 0.0)
end

local function horizontalFovFromVertical(fovDeg)
    local aspect = GetAspectRatio(false)
    if not aspect or aspect <= 0 then
        aspect = 1.7777777777777777
    end
    local halfTan = math.tan(math.rad(fovDeg) * 0.5)
    return 2.0 * math.atan(halfTan * aspect)
end

local function perpendicularXY(v)
    return vec3(v.y, -v.x, 0.0)
end

local function setShopMode(mode)
    if type(mode) == "string" then
        camState.shopMode = mode
    else
        camState.shopMode = nil
    end
end

local function setPreviewLayout(layout)
    if type(layout) ~= "table" then
        return
    end

    local centerX = tonumber(layout.previewCenterX)
    if centerX then
        camState.previewCenterX = clamp(centerX, 0.05, 0.95)
        return
    end

    local sidebar = tonumber(layout.sidebarWidth)
    local windowWidth = tonumber(layout.windowWidth)
    if sidebar and windowWidth and windowWidth > 0 then
        local sidebarRatio = sidebar / windowWidth
        local freeRatio = 1.0 - sidebarRatio
        camState.previewCenterX = sidebarRatio + freeRatio * 0.5
    end
end

local function addZoom(delta)
    if not delta or delta == 0 then
        return
    end
    local step = getPreviewSetting("ZoomStep", 0.1)
    camState.zoom = camState.zoom - delta * step
    clampZoom()
end

local function resetHeightAndZoom()
    camState.height = 0.0
    resetZoomToDistance()
end

-- Returns the (min, max) height limits for the current preset.
-- When tattoo panning is active and PanLimits has no usable tattoo table,
-- the fixed -1.5 / 0.35 fallback is returned, as in the original.
local function getHeightLimits()
    local preview = nil
    if Config then
        preview = Config.Preview
    end
    local limits = nil
    if preview then
        limits = preview.PanLimits
    end

    local selected = limits
    if camState.tattooPan and type(limits) == "table" and type(limits.tattoo) == "table" then
        selected = limits.tattoo
    end

    if selected then
        local entry = selected[camState.preset]
        if entry then
            return entry.min or -1.5, entry.max or 0.35
        end
    elseif camState.tattooPan then
        return -1.5, 0.35
    end

    return getPreviewSetting("TiltMin", -1.5), getPreviewSetting("TiltMax", 0.35)
end

local function addHeight(delta)
    if not delta or delta == 0 then
        return
    end
    local step = getPreviewSetting("PanStep", getPreviewSetting("TiltStep", 0.006))
    local minHeight, maxHeight = getHeightLimits()
    camState.height = clamp(camState.height - delta * step, minHeight, maxHeight)
end

local function applyFrame()
    if not isActive or not camHandle then
        return
    end

    local preset = getPreset()
    local ped = PlayerPedId()
    if ped == 0 or not DoesEntityExist(ped) then
        return
    end

    local coords = GetEntityCoords(ped)
    local distance = preset.dist * camState.zoom
    local fov = preset.fov + (1.0 - math.min(camState.zoom, 1.0)) * 8.0

    local forward = headingToDirection(camState.camHeading)
    local backward = vec3(-forward.x, -forward.y, 0.0)
    local side = perpendicularXY(backward)

    local camHeight = coords.z + preset.aimZ + camState.height
    local camPos = vec3(
        coords.x + forward.x * distance,
        coords.y + forward.y * distance,
        camHeight)

    local offset = (camState.previewCenterX - 0.5) * 2.0
    local hfov = horizontalFovFromVertical(fov)
    local screenFactor = getPreviewSetting("ScreenOffsetFactor", 1.0)
    local lateral = distance * offset * math.tan(hfov * 0.5) * screenFactor
    local lookAt = vec3(
        coords.x - side.x * lateral,
        coords.y - side.y * lateral,
        camHeight)

    SetCamCoord(camHandle, camPos.x, camPos.y, camPos.z)
    PointCamAtCoord(camHandle, lookAt.x, lookAt.y, lookAt.z)
    SetCamFov(camHandle, fov)
end

local function start()
    if isActive then
        return
    end

    local ped = PlayerPedId()
    local coords = GetEntityCoords(ped)
    camState.camHeading = GetEntityHeading(ped) % 360.0
    camState.previewCenterX = getPreviewSetting("DefaultCenterX", 0.65)
    camState.preset = "full"
    camState.height = 0.0
    camState.lastFocusCategory = nil
    camState.lastTattooZone = nil
    resetZoomToDistance()

    camHandle = CreateCameraWithParams("DEFAULT_SCRIPTED_CAMERA",
        coords.x, coords.y, coords.z + 0.5,
        0.0, 0.0, 0.0, 50.0, false, 0)
    SetCamActive(camHandle, true)
    RenderScriptCams(true, true, 500, true, true)
    isActive = true

    -- Dispatched through OPC.Camera, as in the original, so overrides still apply.
    Camera.ApplyFrame()
    CreateThread(function()
        while isActive do
            Camera.ApplyFrame()
            Wait(0)
        end
    end)
end

local function stop()
    isActive = false
    RenderScriptCams(false, false, 0, true, true)
    if camHandle then
        DestroyCam(camHandle, true)
        camHandle = nil
    end
    ClearFocus()

    camState.preset = "full"
    camState.zoom = 1.0
    camState.height = 0.0
    camState.camHeading = 0.0
    camState.shopMode = nil
    camState.tattooPan = false
    camState.lastFocusCategory = nil
    camState.lastTattooZone = nil
end

local function focus(presetName)
    if not presetName then
        presetName = "full"
    end
    if camState.preset == presetName then
        Camera.ApplyFrame()
        return
    end
    camState.preset = presetName
    camState.height = 0.0
    resetZoomToDistance()
    Camera.ApplyFrame()
end

local function focusCategory(category)
    camState.tattooPan = false
    if category == camState.lastFocusCategory then
        return
    end
    camState.lastFocusCategory = category
    camState.lastTattooZone = nil
    Camera.Focus(CATEGORY_PRESET[category] or "full")
end

local function focusTattooZone(zone)
    camState.tattooPan = true

    -- Kept exactly as the original behaves: the zone value itself is compared
    -- with "string", so every zone except the literal "string" becomes "all".
    -- This looks unintended; see the notes with this file.
    local zoneName = zone or type(zone)
    if "string" ~= zoneName or zone == "" or not zone then
        zoneName = "all"
    end

    if zoneName == camState.lastTattooZone then
        return
    end
    camState.lastTattooZone = zoneName
    camState.lastFocusCategory = nil

    local presetName = "full"
    if zoneName ~= "all" then
        presetName = TATTOO_ZONE_PRESET[zoneName] or "full"
    end
    Camera.Focus(presetName)
end

local function clearFocusMemory()
    camState.lastFocusCategory = nil
    camState.lastTattooZone = nil
end

Camera.IsActive = function()
    return isActive
end
Camera.SetShopMode = setShopMode
Camera.SetPreviewLayout = setPreviewLayout
Camera.AddZoom = addZoom
Camera.ResetZoom = resetHeightAndZoom
Camera.AddHeight = addHeight
Camera.ApplyFrame = applyFrame
Camera.Start = start
Camera.Stop = stop
Camera.Focus = focus
Camera.FocusCategory = focusCategory
Camera.FocusTattooZone = focusTattooZone
Camera.ClearFocusMemory = clearFocusMemory

--[[
    ╔══════════════════════════════════════════════╗
    ║                                              ║
    ║          Cleaned & Fixed by Foxy.al          ║
    ║                                              ║
    ║             Posted by Fivevault.net          ║
    ║                                              ║
    ╚══════════════════════════════════════════════╝
]]
