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

local resourceName = (GetCurrentResourceName and GetCurrentResourceName()) or EXPECTED_RESOURCE
if resourceName ~= EXPECTED_RESOURCE then
  return
end

OPC = OPC or {}
OPC.JobLockers = OPC.JobLockers or {}
local JobLockers = OPC.JobLockers

-- Shared state. Functions reference these by name, so replacing a table
-- (for example `lockers = {}` in buildLockers) is seen by every function.
local lockers = {}   -- id -> locker definition
local blips = {}     -- id -> blip handle
local targets = {}   -- "opc_locker_<id>" -> ox zone id (or name), or true for qb-target
local nearby = {}    -- id -> locker without a target zone (proximity prompt)
local proximityRunning = false
local menuOpen = false
local ICON = "fa-solid fa-user-lock"

local function getTargetConfig(key, default)
  local target = Config and Config.Target
  if target then
    local value = target[key]
    if value ~= nil then
      return value
    end
  end
  return default
end

local function isEnabled()
  local cfg = Config.JobLockers
  if cfg then
    return cfg.Enabled ~= false
  end
  return cfg
end

local function privateOutfitsDisabled()
  local cfg = Config.JobLockers
  return cfg and cfg.AllowPrivateOutfits == false
end

local function getRadius(locker)
  local radius = tonumber(locker.coords and locker.coords.radius)
  if not radius then
    radius = getTargetConfig("InteractionRadius", 2.0)
  end
  return radius
end

local function toVec3(locker)
  local coords = locker.coords
  return vec3(coords.x, coords.y, coords.z)
end

local function getHeading(locker)
  local coords = locker.coords
  if coords and coords.w then
    return coords.w
  end
  return 0.0
end

local function distance2D(a, b)
  local dx = a.x - b.x
  local dy = a.y - b.y
  return math.sqrt(dx * dx + dy * dy)
end

local function hasJobAccess(locker)
  if not locker or not locker.job then
    return false
  end
  local playerJob = OPC.Framework.GetJob()
  return playerJob == locker.job
end

local function sendNui(action, data)
  SendNUIMessage({ action = action, data = data })
end

local function notifyNoAccess()
  OPC.Framework.Notify(nil, TranslateIt("error.no_access"), "error")
end

local function lockerLabel(locker)
  return locker.label or locker.id or "Locker"
end

local function enrichAppearance(appearance)
  if OPC.ClothingHash and OPC.ClothingHash.Enrich then
    return OPC.ClothingHash.Enrich(appearance)
  end
  return appearance
end

local function summarisePrivateOutfits(outfits)
  local result = {}
  for _, outfit in ipairs(outfits or {}) do
    result[#result + 1] = { id = outfit.id, name = outfit.name }
  end
  return result
end

local function resolveTargetMethod()
  if OPC.ResolveTargetMethod then
    local method = OPC.ResolveTargetMethod()
    if method then
      return method
    end
  end
  return nil
end

local function shouldDrawTargetSprite()
  if OPC.ShouldDrawTargetSprite then
    local draw = OPC.ShouldDrawTargetSprite()
    if draw then
      return draw
    end
  end
  return false
end

-- Sends "op-clothing:client:menuClosed" for a locker save.
local function fireMenuClosed(appearance, options)
  if type(options) ~= "table" then
    options = {}
  end
  TriggerEvent("op-clothing:client:menuClosed", {
    mode = "locker",
    shopType = "locker",
    lockerId = JobLockers.currentId,
    outfitId = options.outfitId,
    private = options.private == true,
    reason = "saved",
    changed = { "clothing" },
    appearance = appearance,
  })
end

local function closeLocker()
  if not menuOpen then
    return
  end
  menuOpen = false
  SetNuiFocus(false, false)
  sendNui(OPC.NUI.SetLockerVisible, { visible = false })
end
JobLockers.Close = closeLocker

local function openLocker(lockerKey)
  if not isEnabled() or menuOpen or OPC.Menu.open then
    return
  end
  local locker = lockers[tostring(lockerKey)]
  if not locker then
    return
  end
  if not hasJobAccess(locker) then
    notifyNoAccess()
    return
  end
  OPC.Framework.TriggerCallback(OPC.CB.OpenJobLocker, function(payload)
    if not payload then
      notifyNoAccess()
      return
    end
    JobLockers.currentId = tostring(lockerKey)
    menuOpen = true
    SetNuiFocus(true, true)
    sendNui(OPC.NUI.OpenLocker, payload)
  end, lockerKey)
end
JobLockers.Open = openLocker

local function openByJob(job)
  if not isEnabled() or not job then
    return false
  end
  local ped = PlayerPedId()
  local coords = GetEntityCoords(ped)
  local bestKey, bestDist
  for key, locker in pairs(lockers) do
    if locker.job == job and hasJobAccess(locker) then
      local dist = distance2D(coords, toVec3(locker))
      if not bestDist or bestDist > dist then
        bestDist = dist
        bestKey = key
      end
    end
  end
  if bestKey then
    JobLockers.Open(bestKey)
    return true
  end
  notifyNoAccess()
  return false
end
JobLockers.OpenByJob = openByJob

local function buildLockers(data)
  lockers = {}
  local source = (data and data.lockers) or {}
  for key, value in pairs(source) do
    if type(value) == "table" and value.coords then
      lockers[key] = value
      lockers[key].id = key
    end
  end
  OPC._lockerResolver = function(key)
    return lockers[tostring(key)]
  end
  OPC._lockersListResolver = function()
    return lockers
  end
end

local function getJobLocker(key)
  if OPC._lockerResolver then
    return OPC._lockerResolver(key)
  end
  return lockers[tostring(key)]
end
OPC.GetJobLocker = getJobLocker

local function createBlip(lockerKey, locker)
  local blipCfg = locker.blip
  if not blipCfg or blipCfg.enabled == false then
    return
  end
  local coords = locker.coords
  local blip = AddBlipForCoord(coords.x, coords.y, coords.z)
  SetBlipSprite(blip, blipCfg.sprite or 60)
  SetBlipColour(blip, blipCfg.color or 0)
  SetBlipScale(blip, blipCfg.scale or 0.7)
  SetBlipAsShortRange(blip, blipCfg.shortRange ~= false)
  BeginTextCommandSetBlipName("STRING")
  AddTextComponentSubstringPlayerName(lockerLabel(locker))
  EndTextCommandSetBlipName(blip)
  blips[lockerKey] = blip
end

local function openFromTarget(lockerKey)
  OPC.Util.WithOpenDelay(function()
    JobLockers.Open(lockerKey)
  end, function()
    return menuOpen or OPC.Menu.open == true
  end)
end

local function oxTargetOptions(zoneName, lockerKey, label, distance)
  return {
    {
      name = zoneName,
      icon = ICON,
      label = label,
      distance = distance,
      onSelect = function()
        openFromTarget(lockerKey)
      end,
      -- The original evaluates `not hasJobAccess and hasJobAccess` on the
      -- function value itself, which is always false. Kept as-is; see notes.
      canInteract = function()
        return false
      end,
    },
  }
end

-- Registers a target zone for a locker. Returns true if one was created.
local function addTarget(lockerKey, locker)
  local method = resolveTargetMethod() or Config.Target.AccessMethod
  local center = toVec3(locker)
  local pointTarget = Config.Target and Config.Target.PointTarget == true
  local radius
  if pointTarget then
    radius = tonumber(Config.Target.PointRadius) or 0.55
  else
    radius = getRadius(locker)
  end
  local name = "opc_locker_" .. lockerKey
  local label = TranslateIt("locker.open", lockerLabel(locker))
  local distance = getTargetConfig("OptionDistance", 3.0)

  if method == "ox-target" then
    local ox = exports.ox_target
    local zoneId
    if pointTarget then
      zoneId = ox:addSphereZone({
        name = name,
        coords = center,
        radius = radius,
        debug = Config.Debug,
        drawSprite = shouldDrawTargetSprite(),
        options = oxTargetOptions(name, lockerKey, label, distance),
      })
    else
      zoneId = ox:addBoxZone({
        name = name,
        coords = center,
        size = vec3(radius * 2.0, radius * 2.0, getTargetConfig("ZoneHeight", 3.5)),
        rotation = getHeading(locker),
        debug = Config.Debug,
        drawSprite = shouldDrawTargetSprite(),
        options = oxTargetOptions(name, lockerKey, label, distance),
      })
    end
    targets[name] = zoneId or name
    return true
  elseif method == "qb-target" then
    local qb = exports["qb-target"]
    qb:AddCircleZone(name, center, radius, { name = name, useZ = false }, {
      options = {
        {
          icon = ICON,
          label = label,
          action = function()
            openFromTarget(lockerKey)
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
  for _, blip in pairs(blips) do
    if DoesBlipExist(blip) then
      RemoveBlip(blip)
    end
  end
  blips = {}

  local method = resolveTargetMethod() or Config.Target.AccessMethod
  for name, zone in pairs(targets) do
    if method == "ox-target" then
      pcall(function()
        exports.ox_target:removeZone(zone)
      end)
    elseif method == "qb-target" then
      pcall(function()
        exports["qb-target"]:RemoveZone(name)
      end)
    end
  end
  targets = {}
  nearby = {}
  lib.hideTextUI()
end

local function drawLockerMarker(coords, radius)
  local marker = Config.Target.Marker or {}
  local scale = marker.scale or vec3(1.4, 1.4, 0.5)
  local color = marker.color or { r = 120, g = 90, b = 255, a = 120 }
  DrawMarker(
    marker.type or 27,
    coords.x, coords.y, coords.z + (marker.z or -0.95),
    0.0, 0.0, 0.0,
    0.0, 0.0, 0.0,
    radius * 2.0, radius * 2.0, scale.z or 0.5,
    color.r or 120, color.g or 90, color.b or 255, color.a or 120,
    false, false, 2,
    marker.rotate or false,
    nil, nil, false
  )
end

local function startProximityThread()
  if proximityRunning then
    return
  end
  proximityRunning = true

  CreateThread(function()
    local textShown = false

    local function hideText()
      if textShown then
        lib.hideTextUI()
        textShown = false
      end
    end

    while true do
      local waitMs = 1000
      if not menuOpen then
        if not OPC.Menu.open then
          if next(nearby) then
            local playerCoords = GetEntityCoords(PlayerPedId())
            local bestLocker, bestKey, bestDist
            for key, locker in pairs(nearby) do
              local coords = locker.coords
              local radius = getRadius(locker)
              local dist = distance2D(playerCoords, vec3(coords.x, coords.y, coords.z))
              local threshold = 20.0 + radius
              if dist < threshold then
                waitMs = 0
                if OPC.ShouldDrawTargetMarker and OPC.ShouldDrawTargetMarker() then
                  drawLockerMarker(coords, radius)
                end
                if radius >= dist and (not bestDist or bestDist > dist) then
                  if hasJobAccess(locker) then
                    bestLocker = locker
                    bestKey = key
                    bestDist = dist
                  end
                end
              end
            end

            if bestLocker then
              lib.showTextUI(TranslateIt("locker.prompt", lockerLabel(bestLocker)), {
                position = "left-center",
                icon = "user-lock",
                style = {
                  borderRadius = 6,
                  backgroundColor = "#11121a",
                  color = "#ffffff",
                },
              })
              textShown = true
              if IsControlJustReleased(0, 38) then
                hideText()
                openFromTarget(bestKey)
              end
            else
              hideText()
            end
          end
        end
      else
        hideText()
      end
      Wait(waitMs)
    end
  end)
end

local function reloadLockers(data)
  if not isEnabled() then
    return
  end
  clearTargets()
  buildLockers(data)

  local method = resolveTargetMethod() or "none"
  local hasMethod = method ~= "none"
  for key, locker in pairs(lockers) do
    createBlip(key, locker)
    local added = false
    if hasMethod then
      added = addTarget(key, locker)
    end
    if not added then
      nearby[key] = locker
    end
  end

  if next(nearby) then
    startProximityThread()
  end
end
JobLockers.Reload = reloadLockers

JobLockers.Init = function()
  TriggerServerEvent("opc:server:lockers:requestSync")
end

-- Applies a saved outfit's clothing, saves it, and fires menuClosed.
local function applyOutfit(outfitAppearance, options)
  local current = OPC.Engine.GetCurrent()
  local merged = OPC.Appearance.MergeClothing(current, OPC.Appearance.ExtractClothing(outfitAppearance))
  OPC.Engine.ApplyClothing(merged)
  local appearance = enrichAppearance(OPC.Engine.GetCurrent())
  TriggerServerEvent(OPC.NET.SaveAppearance, appearance)
  fireMenuClosed(appearance, options)
  return appearance
end

RegisterNetEvent("opc:client:lockers:sync", function(data)
  JobLockers.Reload(data)
  if OPC.JobLockersAdmin and OPC.JobLockersAdmin.open then
    if lib and lib.callback and lib.callback.await then
      local payload = lib.callback.await("opc:cb:lockerAdminPayload", false)
      if payload then
        sendNui("opc:clothing:updateAdminLockers", payload)
      end
    end
  end
end)

RegisterNetEvent("opc:client:openJobLocker", function(lockerKey)
  JobLockers.Open(lockerKey)
end)

RegisterNUICallback("opc:locker:close", function(_, cb)
  JobLockers.Close()
  cb({ ok = true })
end)

RegisterNUICallback("opc:locker:wear", function(data, cb)
  OPC.Framework.TriggerCallback(OPC.CB.WearJobOutfit, function(result)
    if not (result and result.success and result.appearance) then
      local message = (result and result.message) or TranslateIt("error.generic")
      OPC.Framework.Notify(nil, message, "error")
      return cb({ ok = false })
    end
    local current = OPC.Engine.GetCurrent()
    local merged = OPC.Appearance.MergeClothing(current, OPC.Appearance.ExtractClothing(result.appearance))
    OPC.Engine.ApplyClothing(merged)
    local appearance = enrichAppearance(OPC.Engine.GetCurrent())
    TriggerServerEvent(OPC.NET.SaveAppearance, appearance)
    fireMenuClosed(appearance, { outfitId = data and data.outfitId })
    OPC.Framework.Notify(nil, TranslateIt("notify.outfit_worn"), "success")
    cb({ ok = true })
  end, data)
end)

RegisterNUICallback("opc:locker:saveOutfit", function(data, cb)
  local current = enrichAppearance(OPC.Engine.GetCurrent())
  local payload = OPC.Appearance.OutfitPayload(current)
  OPC.Framework.TriggerCallback(OPC.CB.SaveJobOutfit, function(result)
    if result then
      if result.success then
        OPC.Framework.Notify(nil, TranslateIt("notify.outfit_saved"), "success")
        if result.session then
          sendNui(OPC.NUI.SetLockerData, result.session)
        end
        cb({ ok = true, session = result.session })
      end
    else
      OPC.Framework.Notify(nil, TranslateIt("error.generic"), "error")
      cb({ ok = false })
    end
  end, {
    lockerId = data.lockerId,
    name = data.name,
    minGrade = data.minGrade,
    manageMinGrade = data.manageMinGrade,
    appearance = payload,
  })
end)

RegisterNUICallback("opc:locker:deleteOutfit", function(data, cb)
  OPC.Framework.TriggerCallback(OPC.CB.DeleteJobOutfit, function(result)
    if result then
      if result.success then
        OPC.Framework.Notify(nil, TranslateIt("notify.outfit_deleted"), "success")
        if result.session then
          sendNui(OPC.NUI.SetLockerData, result.session)
        end
        cb({ ok = true, session = result.session })
      end
    else
      cb({ ok = false })
    end
  end, data)
end)

RegisterNUICallback("opc:locker:wearPrivate", function(data, cb)
  if privateOutfitsDisabled() then
    return cb({ ok = false })
  end
  OPC.Framework.TriggerCallback(OPC.CB.GetOutfits, function(outfits)
    local found
    for _, entry in ipairs(outfits or {}) do
      if tonumber(entry.id) == tonumber(data and data.outfitId) and entry.appearance then
        found = entry.appearance
        break
      end
    end
    if not found then
      OPC.Framework.Notify(nil, TranslateIt("error.generic"), "error")
      return cb({ ok = false })
    end
    applyOutfit(found, { private = true, outfitId = data and data.outfitId })
    OPC.Framework.Notify(nil, TranslateIt("notify.outfit_worn"), "success")
    cb({ ok = true })
  end)
end)

RegisterNUICallback("opc:locker:savePrivateOutfit", function(data, cb)
  if privateOutfitsDisabled() then
    return cb({ ok = false })
  end
  local current = enrichAppearance(OPC.Engine.GetCurrent())
  OPC.Framework.TriggerCallback(OPC.CB.SaveOutfit, function(result)
    if result then
      if result.success then
        OPC.Framework.Notify(nil, TranslateIt("notify.outfit_saved"), "success")
        cb({ ok = true, privateOutfits = summarisePrivateOutfits(result.outfits) })
      end
    else
      OPC.Framework.Notify(nil, TranslateIt("error.generic"), "error")
      cb({ ok = false })
    end
  end, {
    name = (data and data.name) or "Outfit",
    appearance = OPC.Appearance.OutfitPayload(current),
  })
end)

RegisterNUICallback("opc:locker:deletePrivateOutfit", function(data, cb)
  if privateOutfitsDisabled() then
    return cb({ ok = false })
  end
  local outfitId = tonumber(data and data.outfitId)
  if not outfitId then
    return cb({ ok = false })
  end
  TriggerServerEvent(OPC.NET.DeleteOutfit, outfitId)
  OPC.Framework.TriggerCallback(OPC.CB.GetOutfits, function(outfits)
    OPC.Framework.Notify(nil, TranslateIt("notify.outfit_deleted"), "success")
    cb({ ok = true, privateOutfits = summarisePrivateOutfits(outfits) })
  end)
end)

RegisterNUICallback("opc:locker:openCreator", function(_, cb)
  local lockerId = JobLockers.currentId
  if not lockerId then
    return cb({ ok = false })
  end
  JobLockers.Close()
  cb({ ok = true })
  SetTimeout(250, function()
    if OPC.Menu.open then
      return
    end
    OPC.Menu.OpenWardrobe({
      allowCancel = true,
      onComplete = function()
        SetTimeout(350, function()
          JobLockers.Open(lockerId)
        end)
      end,
    })
  end)
end)

RegisterNUICallback("opc:locker:updateOutfit", function(data, cb)
  OPC.Framework.TriggerCallback(OPC.CB.UpdateJobOutfit, function(result)
    if result then
      if result.success then
        OPC.Framework.Notify(nil, TranslateIt("notify.outfit_updated"), "success")
        if result.session then
          sendNui(OPC.NUI.SetLockerData, result.session)
        end
        cb({ ok = true, session = result.session })
      end
    else
      cb({ ok = false })
    end
  end, data)
end)

exports("OpenJobLocker", function(lockerKey)
  JobLockers.Open(lockerKey)
end)

exports("OpenJobLockerByJob", function(job)
  return JobLockers.OpenByJob(job)
end)

CreateThread(function()
  while true do
    if OPC.Framework.IsLoaded() then
      break
    end
    Wait(250)
  end
  Wait(500)
  JobLockers.Init()
end)

AddEventHandler("onClientResourceStart", function(startedResource)
  if startedResource ~= OPC.RESOURCE_NAME then
    return
  end
  CreateThread(function()
    Wait(5000)
    JobLockers.Init()
  end)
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
