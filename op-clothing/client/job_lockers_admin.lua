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
OPC.JobLockersAdmin = OPC.JobLockersAdmin or {}
local Admin = OPC.JobLockersAdmin
Admin.open = false

-- Player position and heading, with a default interaction radius.
local function getPlayerLocation()
  local ped = PlayerPedId()
  local coords = GetEntityCoords(ped)
  return {
    x = coords.x,
    y = coords.y,
    z = coords.z,
    w = GetEntityHeading(ped),
    radius = 2.0,
  }
end

-- Shapes server data for the admin NUI.
local function buildNuiPayload(data)
  if not data then
    return {}
  end
  local lockers = (data.store and data.store.lockers) or {}
  return {
    lockers = lockers,
    resolved = data.lockers or {},
  }
end
Admin.BuildNuiPayload = buildNuiPayload

-- Wraps a framework callback so the NUI always receives a table.
local function nuiResultCallback(cb)
  return function(result)
    cb(result or { success = false })
  end
end

RegisterNUICallback("opc:lockers:getCoords", function(_, cb)
  cb({ ok = true, coords = getPlayerLocation() })
end)

RegisterNUICallback("opc:lockers:saveLocker", function(data, cb)
  if type(data) == "table" then
    TriggerServerEvent("opc:server:lockers:saveLocker", data)
  end
  cb({ ok = true })
end)

RegisterNUICallback("opc:lockers:deleteLocker", function(data, cb)
  if type(data) == "table" then
    TriggerServerEvent("opc:server:lockers:deleteLocker", data.id)
  end
  cb({ ok = true })
end)

RegisterNUICallback("opc:lockers:teleport", function(data, cb)
  if type(data) == "table" and type(data.coords) == "table" then
    local ped = PlayerPedId()
    SetEntityCoords(
      ped,
      data.coords.x + 0.0,
      data.coords.y + 0.0,
      data.coords.z + 0.0,
      false, false, false, true
    )
    SetEntityHeading(ped, data.coords.w or 0.0)
  end
  cb({ ok = true })
end)

RegisterNUICallback("opc:lockers:saveOutfit", function(data, cb)
  local payload = OPC.Appearance.OutfitPayload(OPC.Engine.GetCurrent())
  if OPC.ClothingHash and OPC.ClothingHash.Enrich then
    payload = OPC.Appearance.ExtractClothing(OPC.ClothingHash.Enrich(OPC.Engine.GetCurrent()))
  end

  OPC.Framework.TriggerCallback(OPC.CB.SaveJobOutfit, nuiResultCallback(cb), {
    lockerId = data.lockerId,
    name = data.name,
    minGrade = data.minGrade,
    manageMinGrade = data.manageMinGrade,
    appearance = payload,
  })
end)

RegisterNUICallback("opc:lockers:deleteOutfit", function(data, cb)
  OPC.Framework.TriggerCallback(OPC.CB.DeleteJobOutfit, nuiResultCallback(cb), data)
end)

RegisterNUICallback("opc:lockers:updateOutfit", function(data, cb)
  local payload = {
    lockerId = data.lockerId,
    outfitId = data.outfitId,
    name = data.name,
    minGrade = data.minGrade,
    manageMinGrade = data.manageMinGrade,
  }

  if data.recapture then
    payload.appearance = OPC.Appearance.OutfitPayload(OPC.Engine.GetCurrent())
    if OPC.ClothingHash and OPC.ClothingHash.Enrich then
      local current = OPC.Engine.GetCurrent()
      payload.appearance = OPC.Appearance.ExtractClothing(OPC.ClothingHash.Enrich(current))
    end
  end

  OPC.Framework.TriggerCallback(OPC.CB.UpdateJobOutfit, nuiResultCallback(cb), payload)
end)

RegisterNUICallback("opc:lockers:openClothing", function(_, cb)
  cb({ ok = true })

  if OPC.Admin and OPC.Admin.Close then
    OPC.Admin.Close()
  end

  SetTimeout(250, function()
    if OPC.Menu.open then
      return
    end
    OPC.Menu.OpenWardrobe({
      allowCancel = true,
      onClose = function()
        SetTimeout(350, function()
          if OPC.Admin and OPC.Admin.Open then
            OPC.Admin.Open(nil, "lockers")
          end
        end)
      end,
    })
  end)
end)

RegisterNUICallback("opc:lockers:refreshAdmin", function(_, cb)
  local data = {}
  if lib and lib.callback and lib.callback.await then
    local payload = lib.callback.await("opc:cb:lockerAdminPayload", false)
    data = payload or {}
  end
  cb({ ok = true, data = data })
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
