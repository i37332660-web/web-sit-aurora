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
OPC.Shops = OPC.Shops or {}
local Shops = OPC.Shops

local registry = {}
local blips = {}
local targets = {}
local nearby = {}
local proximityRunning = false
local syncRequested = false
local initScheduled = false

local SHOP_ICONS = {
    clothing = "fa-solid fa-shirt",
    barber = "fa-solid fa-scissors",
    tattoo = "fa-solid fa-pen",
    surgeon = "fa-solid fa-user-doctor",
}

local function configValue(key, default)
    local target = Config and Config.Target
    if target and target[key] ~= nil then
        return target[key]
    end
    return default
end

local function interactionRadius(shop)
    local radius = tonumber(shop.fittingRoomRadius)
    if radius and radius > 0 then
        return radius
    end
    return configValue("InteractionRadius", 2.0)
end

local function optionDistance(base)
    local distance = tonumber(configValue("OptionDistance", 3.0))
    if distance and distance > 0 then
        return distance
    end
    return base + 1.0
end

local function zoneHeight()
    return tonumber(configValue("ZoneHeight", 3.5)) or 3.5
end

local function zoneCenter(shop)
    local point = shop.fittingRoom or shop.coords
    return vec3(point.x, point.y, point.z)
end

local function zoneHeading(shop)
    local point = shop.fittingRoom or shop.coords
    return point.w or 0.0
end

local function distance2D(a, b)
    local dx = a.x - b.x
    local dy = a.y - b.y
    return math.sqrt(dx * dx + dy * dy)
end

local function shopLabel(shop)
    return shop.label or "Shop"
end

local function normalizeShop(raw)
    if type(raw) ~= "table" then
        return nil
    end
    local coords = OPC.ShopsRegistry.TableToVec4(raw.coords)
    if not coords then
        return nil
    end
    local metaPoint, metaRadius = OPC.ShopsRegistry.FittingRoomMeta(raw.fittingRoom)
    local coordsRadius
    if type(raw.coords) == "table" then
        coordsRadius = tonumber(raw.coords.radius)
    end

    local fittingRoom = metaPoint
    local radius = metaRadius
    if not metaPoint then
        fittingRoom = coords
        radius = coordsRadius or configValue("InteractionRadius", 2.0)
    elseif coordsRadius then
        if type(raw.fittingRoom) == "table" and not tonumber(raw.fittingRoom.radius) then
            radius = coordsRadius
        end
    end

    return {
        id = raw.id,
        template = raw.template,
        builtin = raw.builtin,
        type = raw.type or "clothing",
        label = raw.label or raw.id,
        logo = raw.logo,
        coords = coords,
        fittingRoom = fittingRoom,
        fittingRoomRadius = radius or 3.0,
        blip = raw.blip,
        allowedCategories = raw.allowedCategories,
        allowedComponents = raw.allowedComponents,
        allowedTattoos = raw.allowedTattoos,
        pricing = raw.pricing,
        restrictions = raw.restrictions,
    }
end

local function useConfigFallback()
    local shopAdmin = Config.ShopAdmin or {}
    return shopAdmin.UseConfigFallback == true
end

local function rebuildRegistry(data)
    local shops = {}
    registry = shops
    for key, raw in pairs((data and data.shops) or {}) do
        local shop = normalizeShop(raw)
        if shop then
            shops[key] = shop
        end
    end

    OPC.PersistedShopIds = {}
    if data and data.store and type(data.store.shops) == "table" then
        for key in pairs(data.store.shops) do
            OPC.PersistedShopIds[key] = true
        end
    end

    OPC._shopResolver = function(id)
        -- PRESERVED: registry is keyed by the raw key but looked up by tostring(id);
        -- numeric ids never match. The config fallback uses the raw id instead.
        local shop = registry[tostring(id)]
        if shop then
            return shop
        end
        if useConfigFallback() then
            return (Config.Shops or {})[id]
        end
        return nil
    end

    OPC._shopsListResolver = function()
        return registry
    end

    OPC.ShopTemplateLabels = {}
    for key, template in pairs((data and data.templates) or {}) do
        if type(template) == "table" and template.label then
            OPC.ShopTemplateLabels[key] = template.label
        end
    end
end

local function canAccess(shop)
    if not (Config.RestrictionsEnabled and shop.restrictions) then
        return true
    end

    local restrictions = shop.restrictions
    if restrictions.jobs then
        local job, grade = OPC.Framework.GetJob()
        local required = restrictions.jobs[job]
        -- PRESERVED: no nil guard on grade; a nil grade raises a compare error.
        if required ~= nil and not (grade < (tonumber(required) or 0)) then
            -- ORIGINAL: this return is reached through goto lbl_36, which sits in a
            -- sibling block and is rejected by Lua 5.4 at compile time. Written as the
            -- evident intent: a matching job grants access.
            return true
        end
        if not restrictions.gangs then
            return false
        end
    end

    if restrictions.gangs then
        local gang = OPC.Framework.GetGang()
        if gang and restrictions.gangs[gang] then
            return true
        end
        return false
    end

    return true
end

local function openShop(id)
    local shop = OPC.GetShop(id)
    if not shop then
        return
    end
    if not canAccess(shop) then
        OPC.Framework.Notify(nil, TranslateIt("error.no_access"), "error")
        return
    end
    OPC.Menu.Open(id)
end

local function openWithDelay(id)
    OPC.Util.WithOpenDelay(function()
        openShop(id)
    end, function()
        return OPC.Menu.open == true
    end)
end

local function addBlip(id, shop)
    local blip = shop.blip
    if not blip or blip.enabled == false then
        return
    end

    local coords = shop.coords
    local handle = AddBlipForCoord(coords.x, coords.y, coords.z)
    SetBlipSprite(handle, blip.sprite or 73)
    SetBlipColour(handle, blip.color or 0)
    SetBlipScale(handle, blip.scale or 0.8)
    SetBlipAsShortRange(handle, blip.shortRange ~= false)
    BeginTextCommandSetBlipName("STRING")
    AddTextComponentSubstringPlayerName(shopLabel(shop))
    EndTextCommandSetBlipName(handle)
    blips[id] = handle
end

local function resolveTargetMethod()
    if OPC.ResolveTargetMethod then
        local method = OPC.ResolveTargetMethod()
        if method then
            return method
        end
    end
    return Config.Target.AccessMethod
end

local function drawSpriteFlag()
    return (OPC.ShouldDrawTargetSprite and OPC.ShouldDrawTargetSprite()) or false
end

local function addTarget(id, shop)
    local method = resolveTargetMethod()
    local center = zoneCenter(shop)
    local pointTarget = Config.Target and Config.Target.PointTarget == true

    local radius
    if pointTarget then
        radius = tonumber(Config.Target.PointRadius) or 0.55
    else
        radius = interactionRadius(shop)
    end

    local name = "opc_shop_" .. id
    -- PRESERVED: TranslateIt also receives ten trailing nil arguments in the original.
    local label = TranslateIt("target.open", shopLabel(shop))
    local distance = optionDistance(pointTarget and interactionRadius(shop) or radius)
    local icon = SHOP_ICONS[shop.type] or "fa-solid fa-shirt"

    if method == "ox-target" then
        local oxOption = {
            name = name,
            icon = icon,
            label = label,
            distance = distance,
            onSelect = function()
                openWithDelay(id)
            end,
            canInteract = function()
                return not OPC.Menu.open
            end,
        }

        local zoneId
        if pointTarget then
            zoneId = exports.ox_target:addSphereZone({
                name = name,
                coords = center,
                radius = radius,
                -- PRESERVED: reads OPC.Config.Debug, not the global Config.Debug.
                debug = OPC.Config.Debug,
                drawSprite = drawSpriteFlag(),
                options = { oxOption },
            })
        else
            zoneId = exports.ox_target:addBoxZone({
                name = name,
                coords = center,
                size = vec3(radius * 2.0, radius * 2.0, zoneHeight()),
                rotation = zoneHeading(shop),
                debug = OPC.Config.Debug,
                drawSprite = drawSpriteFlag(),
                options = { oxOption },
            })
        end
        targets[name] = zoneId or name
        return true
    elseif method == "qb-target" then
        exports["qb-target"]:AddCircleZone(name, center, radius, {
            name = name,
            useZ = false,
        }, {
            options = {
                {
                    icon = icon,
                    label = label,
                    action = function()
                        openWithDelay(id)
                    end,
                },
            },
            distance = distance,
        })
        targets[name] = true
        return true
    end

    return false
end

local function clearTargets()
    for _, handle in pairs(blips) do
        if DoesBlipExist(handle) then
            RemoveBlip(handle)
        end
    end
    blips = {}

    -- PRESERVED: zones are removed using the method currently configured, not the
    -- method that created them, so zones leak if the method changes at runtime.
    local method = resolveTargetMethod()
    for key, value in pairs(targets) do
        if method == "ox-target" then
            pcall(function()
                exports.ox_target:removeZone(value)
            end)
        elseif method == "qb-target" then
            pcall(function()
                exports["qb-target"]:RemoveZone(key)
            end)
        end
    end
    targets = {}
    nearby = {}
    lib.hideTextUI()
end

local function drawShopMarker(point, radius)
    local marker = Config.Target.Marker or {}
    local scaleZ = (marker.scale and marker.scale.z) or 0.5
    local color = marker.color or {}
    DrawMarker(
        marker.type or 27,
        point.x, point.y, point.z + (marker.z or -0.95),
        0.0, 0.0, 0.0,
        0.0, 0.0, 0.0,
        radius * 2.0, radius * 2.0, scaleZ,
        color.r or 120, color.g or 90, color.b or 255, color.a or 120,
        false, false, 2,
        marker.rotate or false,
        nil, nil, false
    )
end

local function startProximityLoop()
    if proximityRunning then
        return
    end
    proximityRunning = true

    CreateThread(function()
        local textShown = false

        local function hideHint()
            if textShown then
                lib.hideTextUI()
                textShown = false
            end
        end

        while true do
            local waitMs = 1000
            if not OPC.Menu.open then
                if next(nearby) then
                    local playerPos = GetEntityCoords(PlayerPedId())
                    local bestShop, bestId, bestDist
                    for id, shop in pairs(nearby) do
                        local point = shop.fittingRoom or shop.coords
                        local radius = interactionRadius(shop)
                        local dist = distance2D(playerPos, vec3(point.x, point.y, point.z))
                        if dist < 20.0 + radius then
                            waitMs = 0
                            if OPC.ShouldDrawTargetMarker and OPC.ShouldDrawTargetMarker() then
                                drawShopMarker(point, radius)
                            end
                            if radius > dist and (not bestDist or bestDist > dist) then
                                bestShop, bestId, bestDist = shop, id, dist
                            end
                        end
                    end

                    if bestShop then
                        lib.showTextUI("[E] " .. TranslateIt("target.open", shopLabel(bestShop)), {
                            position = "left-center",
                            icon = "shirt",
                            style = {
                                borderRadius = 6,
                                backgroundColor = "#11121a",
                                color = "#ffffff",
                            },
                        })
                        textShown = true
                        if IsControlJustReleased(0, 38) then
                            hideHint()
                            openWithDelay(bestId)
                        end
                    else
                        hideHint()
                    end
                end
                -- PRESERVED: when nearby is empty and the menu is closed, a hint that is
                -- still showing is not hidden here.
            else
                hideHint()
            end
            Wait(waitMs)
        end
    end)
end

local function init()
    clearTargets()

    local method = "none"
    if OPC.ResolveTargetMethod then
        local resolved = OPC.ResolveTargetMethod()
        if resolved then
            method = resolved
        end
    end
    local hasMethod = method ~= "none"

    -- rebuildRegistry already normalized every entry. Normalizing again would drop them,
    -- because normalized coords are vector4 values and TableToVec4 only accepts tables.
    local shops = registry
    if not next(registry) and useConfigFallback() then
        shops = {}
        for id, raw in pairs(Config.Shops or {}) do
            shops[id] = normalizeShop(raw)
        end
    end

    for id, shop in pairs(shops) do
        if shop and (shop.type ~= "tattoo" or OPC.IsTattooSystemEnabled()) then
            addBlip(id, shop)
            local targeted = hasMethod and addTarget(id, shop)
            if not targeted then
                nearby[id] = shop
            end
        end
    end

    if next(nearby) then
        startProximityLoop()
    end
end

local function scheduleInit()
    if initScheduled then
        return
    end
    initScheduled = true
    SetTimeout(50, function()
        initScheduled = false
        Shops.Init()
    end)
end

local function requestSync()
    -- PRESERVED: syncRequested stays true until a sync arrives, so a lost reply
    -- blocks every later request.
    if syncRequested then
        return
    end
    syncRequested = true
    TriggerServerEvent("opc:server:shops:requestSync")
end

local function onSync(data)
    rebuildRegistry(data)
    if data and data.logoBust then
        OPC.ShopLogoBust = data.logoBust
    end
    syncRequested = false
    scheduleInit()

    if OPC.Admin and OPC.Admin.open and data and data.store then
        local resolved = {}
        for id in pairs(data.store.shops or {}) do
            if data.shops and data.shops[id] then
                resolved[id] = data.shops[id]
            end
        end
        SendNUIMessage({
            action = OPC.NUI.UpdateAdmin,
            data = {
                shops = data.store.shops,
                templates = data.templates,
                customTemplates = data.store.templates,
                resolved = resolved,
                logoBust = data.logoBust,
            },
        })
    end
end

Shops.Open = openShop
Shops.Init = init
Shops.Reload = function()
    Shops.Init()
end
Shops.RequestSync = requestSync

RegisterNetEvent("opc:client:shops:sync", onSync)

exports("ReloadShops", function()
    Shops.Reload()
end)

AddEventHandler("onClientResourceStart", function(resource)
    if resource ~= OPC.RESOURCE_NAME then
        return
    end
    CreateThread(function()
        Wait(3500)
        Shops.RequestSync()
    end)
end)

AddEventHandler("onResourceStop", function(resource)
    if resource ~= OPC.RESOURCE_NAME then
        return
    end
    clearTargets()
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
