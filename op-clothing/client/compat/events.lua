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

-- op-clothing: client-side event bridges for other clothing and skinchanger resources.

local RESOURCE_NAME = "op-clothing"
local resourceName = (GetCurrentResourceName and GetCurrentResourceName()) or RESOURCE_NAME
if resourceName ~= RESOURCE_NAME then
  return
end

if not (Config.Compat and Config.Compat.Enabled) then
  return
end

local engine = OPC.Engine
local compat = OPC.Compat

local function isCompatEnabled(name)
  return Config.Compat[name] ~= false
end

-- Picks the freemode model for a skin: a hash lookup first, then a model name, then sex.
local function resolveModel(skin)
  if type(skin.model) == "number" then
    if OPC.CustomPeds and OPC.CustomPeds.ModelFromHash then
      local model = OPC.CustomPeds.ModelFromHash(skin.model)
      if model then
        return model
      end
    end
    if skin.model == joaat("mp_f_freemode_01") then
      return "mp_f_freemode_01"
    end
    return "mp_m_freemode_01"
  end

  if type(skin.model) == "string" and skin.model ~= "" then
    return skin.model
  end

  if skin.sex == 1 or skin.sex == "f" then
    return "mp_f_freemode_01"
  end
  return "mp_m_freemode_01"
end

local function applySkin(ped, skin)
  if not skin then
    skin = {}
  end
  skin.model = resolveModel(skin)
  local normalized = compat.Normalize(skin)
  if normalized then
    engine.Apply(normalized, ped)
  end
end

if isCompatEnabled("SkinchangerEvents") then
  AddEventHandler("skinchanger:getSkin", function(cb)
    if type(cb) ~= "function" then
      return
    end
    local a, b = compat.ToSkinchanger(engine.GetCurrent())
    cb(a, b)
  end)

  AddEventHandler("skinchanger:change", function(key, value)
    local a, b, c = engine.GetCurrent()
    local skin = compat.ToSkinchanger(a, b, c)
    skin[key] = value
    applySkin(PlayerPedId(), skin)
  end)

  RegisterNetEvent("skinchanger:loadSkin", function(skin, cb)
    if type(skin) == "table" then
      applySkin(PlayerPedId(), skin)
    end
    if type(cb) == "function" then
      cb()
    end
  end)

  RegisterNetEvent("skinchanger:loadSkin2", function(ped, skin)
    if type(skin) == "table" then
      applySkin(ped, skin)
    end
  end)

  RegisterNetEvent("skinchanger:loadClothes", function(target, clothes)
    if type(target) ~= "table" or type(clothes) ~= "table" then
      return
    end
    for key, value in pairs(clothes) do
      target[key] = value
    end
    applySkin(PlayerPedId(), target)
  end)

  AddEventHandler("skinchanger:loadDefaultModel", function(isMale, cb)
    local model = isMale and "mp_m_freemode_01" or "mp_f_freemode_01"
    local hash = OPC.Util.LoadModel(model)
    if hash then
      SetPlayerModel(PlayerId(), hash)
      SetModelAsNoLongerNeeded(hash)
      SetPedDefaultComponentVariation(PlayerPedId())
      engine.currentModel = model
    end
    if type(cb) == "function" then
      cb()
    end
    TriggerEvent("skinchanger:modelLoaded")
  end)

  RegisterNetEvent("esx_skin:openSaveableMenu", function(onComplete, allowCancel)
    OPC.CharCreator.Open({
      onComplete = function()
        if type(onComplete) == "function" then
          onComplete()
        end
      end,
      allowCancel = type(allowCancel) == "function",
    })
  end)

  RegisterNetEvent("esx_skin:openMenu", function(a, b)
    TriggerEvent("esx_skin:openSaveableMenu", a, b)
  end)
end

if isCompatEnabled("QbClothingEvents") then
  local function openShop()
    OPC.Shops.Open(nil)
  end

  RegisterNetEvent("qb-clothing:client:openMenu", openShop)
  RegisterNetEvent("qb-clothing:client:openOutfitMenu", openShop)

  RegisterNetEvent("qb-clothing:client:loadOutfit", function(data)
    if type(data) ~= "table" then
      return
    end
    local outfit = data.outfitData or data
    local skin = compat.FromQbOutfit(outfit)
    local current = engine.GetCurrent()
    local extracted, extractedExtra = OPC.Appearance.ExtractClothing(skin)
    local merged = OPC.Appearance.MergeClothing(current, extracted, extractedExtra)
    engine.ApplyClothing(merged)
  end)

  RegisterNetEvent("qb-clothing:client:loadPlayerClothing", function(data, ped)
    if type(data) ~= "table" then
      return
    end
    local skin = compat.Normalize(data)
    if skin then
      engine.Apply(skin, ped)
    end
  end)
end

if isCompatEnabled("RcoreEvents") then
  local function openWardrobe()
    OPC.Menu.OpenWardrobe({})
  end

  AddEventHandler("rcore_clothing:openShop", function(shop)
    OPC.Shops.Open(shop)
  end)
  AddEventHandler("rcore_clothing:openChangingRoom", openWardrobe)
  AddEventHandler("rcore_clothing:openClothingShopWithEverythingAndFree", openWardrobe)

  AddEventHandler("rcore_clothing:openJobChangingRoom", function(job)
    if OPC.JobLockers and OPC.JobLockers.OpenByJob then
      OPC.JobLockers.OpenByJob(job)
    end
  end)

  AddEventHandler("rcore_clothing:saveCurrentSkin", function()
    TriggerServerEvent(OPC.NET.SaveAppearance, engine.GetCurrent())
  end)

  AddEventHandler("rcore_clothing:reapplyDecorations", function()
    local ped = PlayerPedId()
    engine.ApplyClothing(engine.GetCurrent(ped), ped)
  end)

  RegisterNetEvent("rcore_clothing:reloadSkin", function()
    OPC.LoadAppearance()
  end)

  AddEventHandler("op-clothing:client:menuOpened", function()
    TriggerEvent("rcore_clothing:onClothingShopOpened")
  end)

  AddEventHandler("op-clothing:client:menuClosed", function()
    TriggerEvent("rcore_clothing:onClothingShopClosed")
  end)

  AddEventHandler("op-clothing:client:appearanceLoaded", function()
    TriggerEvent("rcore_clothing:afterSkinLoaded")
  end)

  AddEventHandler("op-clothing:client:characterCreated", function()
    TriggerEvent("rcore_clothing:charcreator:done")
  end)
end

RegisterNetEvent("illenium-appearance:client:reloadSkin", function()
  OPC.LoadAppearance()
end)

RegisterNetEvent("illenium-appearance:client:loadJobOutfit", function(outfit)
  if type(outfit) ~= "table" then
    return
  end
  local skin = compat.Normalize(outfit)
  if skin then
    engine.ApplyClothing(skin)
  end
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
