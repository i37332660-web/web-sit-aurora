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

-- op-clothing: legacy export surface for other clothing resources (skin, qbclothing and rcore providers).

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
local appearance = OPC.Appearance

-- Normalized skin, or the appearance default when the skin cannot be normalized.
local function normalizeOrDefault(skin)
  local normalized = compat.Normalize(skin)
  if not normalized then
    normalized = appearance.Default()
  end
  return normalized
end

local function exporter(providerName)
  return function(name, fn)
    OPC.Compat.RegisterExport(name, fn, OPC.Compat.Providers[providerName])
  end
end

local registerSkin = exporter("skin")
local registerQbClothing = exporter("qbclothing")
local registerRcore = exporter("rcore")

-- Current skin of a ped. Uses the enriched hash-aware read for the local player when available.
local function getCurrentSkin(ped)
  local hash = OPC.ClothingHash
  if hash and hash.EnrichCurrent then
    if not ped or ped == PlayerPedId() then
      return OPC.ClothingHash.EnrichCurrent()
    end
  end
  return engine.GetCurrent(ped)
end

registerSkin("convertToSkinchangerSkin", function(skin)
  return compat.ToSkinchanger(normalizeOrDefault(skin))
end)

registerSkin("GetSkin", function(ped)
  local a, b = engine.GetCurrent(ped)
  return compat.ToSkinchanger(a, b)
end)

registerSkin("LoadSkin", function(skin, ped)
  if type(skin) ~= "table" then
    return
  end
  engine.Apply(skin, ped)
end)

registerQbClothing("OpenClothingMenu", function(shop)
  OPC.Shops.Open(shop)
end)

registerQbClothing("OpenMenu", function(shop)
  OPC.Shops.Open(shop)
end)

registerQbClothing("SaveOutfit", function(name)
  TriggerServerEvent(OPC.NET.SaveOutfit, {
    name = name or "Outfit",
    appearance = appearance.OutfitPayload(engine.GetCurrent()),
  })
end)

registerQbClothing("convertToQbClothingSkin", function(skin)
  return compat.ToQbClothingSkin(normalizeOrDefault(skin))
end)

registerQbClothing("GetOutfitData", function(ped)
  local a, b = engine.GetCurrent(ped)
  return compat.ToQbOutfitData(a, b)
end)

registerQbClothing("LoadOutfit", function(data, ped)
  if type(data) ~= "table" then
    return
  end
  local outfit = data.outfitData or data
  local skin = compat.FromQbOutfit(outfit)
  local current = engine.GetCurrent(ped)
  local extracted, extractedExtra = appearance.ExtractClothing(skin)
  engine.ApplyClothing(appearance.MergeClothing(current, extracted, extractedExtra), ped)
end)

registerRcore("getPlayerSkin", function(rawOnly)
  local skin = getCurrentSkin()
  if rawOnly then
    return skin
  end
  return appearance.OutfitPayload(skin)
end)

registerRcore("getPlayerClothing", function()
  return appearance.OutfitPayload(getCurrentSkin())
end)

registerRcore("setPlayerSkin", function(skin)
  if type(skin) ~= "table" then
    return
  end
  engine.Apply(normalizeOrDefault(skin), PlayerPedId())
end)

registerRcore("setPedSkin", function(ped, skin)
  if type(skin) ~= "table" then
    return
  end
  local target = ped or PlayerPedId()
  local normalized = compat.Normalize(skin)
  if normalized then
    engine.Apply(normalized, target)
  else
    local current = engine.GetCurrent(target)
    local inputA, inputB = compat.PrepareInput(skin)
    local extractedA, extractedB, extractedC = appearance.ExtractClothing(inputA, inputB)
    engine.ApplyClothing(appearance.MergeClothing(current, extractedA, extractedB, extractedC), target)
  end
end)

registerRcore("getSkinByIdentifier", function()
  return getCurrentSkin()
end)

registerRcore("fixArms", function()
  local ped = PlayerPedId()
  engine.ApplyClothing(getCurrentSkin(ped), ped)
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
