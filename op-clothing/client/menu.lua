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
OPC.Menu = OPC.Menu or {}
local Menu = OPC.Menu

Menu.open = false
Menu.state = nil

-- Defined further down; declared here because earlier functions call it.
local recomputeChanged

local function sendNui(action, data)
  SendNUIMessage({ action = action, data = data })
end

local FREEMODE_MODELS = {
  { id = "mp_m_freemode_01", gender = "male" },
  { id = "mp_f_freemode_01", gender = "female" },
}

local MALE_IDLE = { dict = "anim@heists@heist_corona@team_idles@male_a", name = "idle" }
local FEMALE_IDLE = { dict = "anim@heists@heist_corona@team_idles@female_a", name = "idle" }

local HEAD_BLEND_KEYS = {
  "shapeFirst", "shapeSecond", "shapeThird",
  "skinFirst", "skinSecond", "skinThird",
  "shapeMix", "skinMix", "thirdMix",
}

local function getColorPalettes()
  local hair, makeup = {}, {}
  for i = 0, OPC.Engine.GetHairColorCount() - 1 do
    hair[#hair + 1] = OPC.Engine.GetColorRGB(i, "hair")
  end
  for i = 0, OPC.Engine.GetMakeupColorCount() - 1 do
    makeup[#makeup + 1] = OPC.Engine.GetColorRGB(i, "makeup")
  end
  return { hair = hair, makeup = makeup }
end

local function thumbColorForKey(key)
  return OPC.ThumbMap.ColorForKey(key)
end

local function resolveThumbKey(gender, kind, id, index, hash)
  return OPC.ThumbMap.ResolveKey(gender, kind, id, index, hash)
end

-- With no key, returns the whole cache-bust table; with a key, that entry.
local function thumbCacheBust(key)
  if key then
    return OPC.ThumbCacheBust[key]
  end
  return OPC.ThumbCacheBust
end

local function thumbColorBuckets()
  local source = {}
  if Config.Thumbnails and Config.Thumbnails.ColorBuckets then
    source = Config.Thumbnails.ColorBuckets
  end
  local out = {}
  for _, bucket in ipairs(source) do
    if bucket.id then
      out[#out + 1] = {
        id = bucket.id,
        r = bucket.r or 128,
        g = bucket.g or 128,
        b = bucket.b or 128,
      }
    end
  end
  return out
end

local function getThumbnailMode()
  if Config.Thumbnails and Config.Thumbnails.UiMode == "slider" then
    return "slider"
  end
  return "thumbnails"
end

-- Price for one option. nil when the shop is unpriced or the index is invalid.
local function priceFor(shop, def, index, priced, override)
  if not priced or index == nil or index < 0 then
    return nil
  end
  local price = OPC.ResolvePrice(shop, def)
  if override ~= nil then
    price = override
  end
  return price
end

-- Returns visible, rule hash, price override for one option.
local function visibilityGate(kind, id, index, shopId, isNone, needsFilter, hasOverrides)
  if isNone or index == nil or index < 0 then
    return true, nil, nil
  end
  if not needsFilter and not hasOverrides then
    return true, nil, nil
  end
  local gender = OPC.Util.GetPedGender(PlayerPedId())
  local hash = OPC.Admin.RuleHash(gender, kind, id, index)
  if needsFilter and not OPC.Admin.FilterByHash(hash, shopId) then
    return false, hash, nil
  end
  local override = nil
  if hasOverrides then
    local found = OPC.Admin.PriceOverrideByHash(hash, shopId)
    if found then
      override = found
    end
  end
  return true, hash, override
end

local function indexedPrice(priceIndex, kind, id, index)
  if not priceIndex then
    return nil
  end
  return priceIndex[string.format("%s_%s_%s", kind, tostring(id), tostring(index))]
end

-- One category for the NUI: its options, range, current value and prices.
local function buildItem(shop, shopId, def, gender, backup, priced, priceIndex)
  local isSlider = getThumbnailMode() == "slider"

  local needsFilter = nil
  if OPC.Admin and OPC.Admin.NeedsVisibilityFilter then
    needsFilter = OPC.Admin.NeedsVisibilityFilter()
  end

  -- PRESERVED: the original reads ShopHasPriceOverrides as a value and never calls it,
  -- so whenever the shop has the hook, hasOverrides is the function (truthy) itself.
  local hasOverrides = priced
  if OPC.Admin and OPC.Admin.ShopHasPriceOverrides then
    hasOverrides = priced and not priceIndex and OPC.Admin.ShopHasPriceOverrides
  end

  local item = {
    id = def.id,
    module = def.module,
    kind = def.kind,
    index = def.index,
    icon = def.icon,
    labelKey = def.labelKey,
    texture = def.texture == true,
    color = def.color == true,
    palette = def.palette,
    display = isSlider and "slider" or def.display,
    price = OPC.ResolvePrice(shop, def),
    items = {},
    range = {},
    current = {},
  }

  local kind = def.kind

  if kind == "component" then
    local idx = def.index
    local comp = backup.components[tostring(idx)]
    if not comp then
      comp = { drawable = 0, texture = 0 }
    end
    local range = OPC.Engine.GetComponentRange(idx, comp.drawable)
    item.range = range
    item.current = { drawable = comp.drawable, texture = comp.texture }

    local allowed = nil
    if shop and shop.allowedComponents then
      allowed = shop.allowedComponents[idx]
    end

    local noneDrawable = def.noneDrawable
    for drawable = 0, range.drawableMax do
      local isNone = noneDrawable ~= nil and drawable == noneDrawable
      if not allowed or tableContains(allowed, drawable) then
        local visible, hash, override = visibilityGate(
          "component", idx, drawable, shopId, isNone, needsFilter, hasOverrides
        )
        if visible then
          if override == nil then
            override = indexedPrice(priceIndex, "component", idx, drawable)
          end
          local thumb = nil
          if not isSlider and not isNone then
            thumb = resolveThumbKey(gender, "component", idx, drawable, hash) or nil
          end
          item.items[#item.items + 1] = {
            drawable = drawable,
            none = isNone or nil,
            thumb = thumb,
            thumbBust = thumb and thumbCacheBust(thumb) or nil,
            colorBucket = thumb and thumbColorForKey(thumb) or nil,
            price = priceFor(shop, def, drawable, priced, override),
          }
        end
      end
    end

    -- Move the "none" option to the front.
    if noneDrawable ~= nil then
      for i, entry in ipairs(item.items) do
        if entry.drawable == noneDrawable then
          table.remove(item.items, i)
          table.insert(item.items, 1, entry)
          break
        end
      end
    end

  elseif kind == "prop" then
    local idx = def.index
    local prop = backup.props[tostring(idx)]
    if not prop then
      prop = { drawable = -1, texture = -1 }
    end
    local range = OPC.Engine.GetPropRange(idx, prop.drawable)
    item.range = range
    item.current = { drawable = prop.drawable, texture = prop.texture }

    item.items[#item.items + 1] = { drawable = -1, thumb = nil, none = true }
    for drawable = 0, range.drawableMax do
      local visible, hash, override = visibilityGate(
        "prop", idx, drawable, shopId, false, needsFilter, hasOverrides
      )
      if visible then
        if override == nil then
          override = indexedPrice(priceIndex, "prop", idx, drawable)
        end
        local thumb = nil
        if not isSlider then
          thumb = resolveThumbKey(gender, "prop", idx, drawable, hash) or nil
        end
        item.items[#item.items + 1] = {
          drawable = drawable,
          thumb = thumb,
          thumbBust = thumb and thumbCacheBust(thumb) or nil,
          colorBucket = thumb and thumbColorForKey(thumb) or nil,
          price = priceFor(shop, def, drawable, priced, override),
        }
      end
    end

  elseif kind == "hair" then
    local hair = backup.hair
    local compRange = OPC.Engine.GetComponentRange(2, hair.style)
    item.range = {
      drawableMax = compRange.drawableMax,
      textureMax = compRange.textureMax,
      colorMax = OPC.Engine.GetHairColorCount() - 1,
    }
    item.current = {
      drawable = hair.style,
      texture = hair.texture,
      color = hair.color,
      secondColor = hair.highlight,
    }

    for drawable = 0, compRange.drawableMax do
      local visible, hash, override = visibilityGate(
        "component", 2, drawable, shopId, false, false, hasOverrides
      )
      if visible then
        if override == nil then
          override = indexedPrice(priceIndex, "component", 2, drawable)
        end
        local thumb = nil
        if not isSlider then
          thumb = resolveThumbKey(gender, "component", 2, drawable, hash) or nil
        end
        item.items[#item.items + 1] = {
          drawable = drawable,
          thumb = thumb,
          thumbBust = thumb and thumbCacheBust(thumb) or nil,
          colorBucket = thumb and thumbColorForKey(thumb) or nil,
          price = priceFor(shop, def, drawable, priced, override),
        }
      end
    end

  elseif kind == "overlay" then
    local overlay = backup.headOverlays[def.id]
    if not overlay then
      overlay = { style = 0, opacity = 0, color = 0, secondColor = 0 }
    end
    local colorMax
    if def.palette == "makeup" then
      colorMax = OPC.Engine.GetMakeupColorCount() - 1
    else
      colorMax = OPC.Engine.GetHairColorCount() - 1
    end
    item.range = {
      styleMax = OPC.Engine.GetOverlayMax(def.id),
      colorMax = colorMax,
    }
    item.current = {
      style = overlay.style,
      opacity = overlay.opacity,
      color = overlay.color,
      secondColor = overlay.secondColor,
    }

  elseif kind == "eyeColor" then
    item.range = { max = OPC.Engine.GetEyeColorCount() - 1 }
    item.current = { value = backup.eyeColor }

  elseif kind == "hairFade" then
    local styleCount = OPC.HairFades.Count(gender)
    local hair = backup.hair or {}
    item.color = true
    item.palette = def.palette or "hair"
    local colorCount = OPC.Engine.GetHairColorCount() or 64
    item.range = {
      styleMax = styleCount,
      colorMax = colorCount - 1,
    }
    local fade = hair.fade or 0
    local opacity = hair.fadeOpacity
    if not opacity then
      if fade > 0 then
        opacity = 1.0
      else
        opacity = 0.0
      end
    end
    item.current = {
      style = fade,
      opacity = opacity,
      color = hair.fadeColor or 0,
    }
  end

  return item
end

-- The identity step: face features, head blend and parent ranges.
local function identityStep(backup, includeFeatures, def)
  def = def or {}
  local features = {}
  if includeFeatures then
    for _, name in ipairs(OPC.FACE_FEATURES) do
      local value = backup.faceFeatures[name]
      if not value then
        value = 0.0
      end
      features[#features + 1] = { name = name, value = value }
    end
  end

  local ranges = OPC.GetHeadBlendParentRanges()
  local range = nil
  if includeFeatures then
    range = {
      parentMax = ranges.parentMax,
      mixMax = 1.0,
      maleParentMin = ranges.maleMin,
      maleParentMax = ranges.maleMax,
      femaleParentMin = ranges.femaleMin,
      femaleParentMax = ranges.femaleMax,
    }
  end

  local current = nil
  if includeFeatures then
    current = backup.headBlend
  end

  return {
    id = "identity",
    kind = "identity",
    module = def.module or "character",
    icon = def.icon or "users",
    labelKey = def.labelKey or "ui.step.identity",
    range = range,
    current = current,
    features = (includeFeatures and features) or nil,
  }
end

-- Whether the ped has more than one variation for this category.
local function hasVariations(ped, def)
  local kind = def.kind
  if kind == "component" then
    return GetNumberOfPedDrawableVariations(ped, def.index) > 1
  elseif kind == "prop" then
    return GetNumberOfPedPropDrawableVariations(ped, def.index) > 0
  elseif kind == "hair" then
    return GetNumberOfPedDrawableVariations(ped, 2) > 1
  elseif kind == "overlay" or kind == "eyeColor" or kind == "hairFade" then
    return OPC.Util.IsFreemode(ped)
  end
  return false
end

-- Whether a built item has anything to show.
local function itemAvailable(item, def)
  if not item or not def then
    return false
  end
  local isFreemode = OPC.Util.IsFreemode(PlayerPedId())
  local kind = def.kind

  if kind == "component" or kind == "hair" then
    if item.items and #item.items > 0 then
      return true
    end
    if isFreemode then
      local range = item.range
      return ((range and range.drawableMax) or 0) > 0
    end
    return false
  end

  if kind == "prop" then
    if item.items and #item.items > 0 then
      for _, entry in ipairs(item.items) do
        if not entry.none then
          local drawable = entry.drawable or -1
          if drawable >= 0 then
            return true
          end
        end
      end
    end
    if isFreemode then
      local range = item.range
      return ((range and range.drawableMax) or -1) >= 0
    end
    return false
  end

  if kind == "overlay" then
    local range = item.range
    return ((range and range.styleMax) or 0) > 0
  end

  if kind == "eyeColor" then
    local range = item.range
    return ((range and range.max) or 0) > 0
  end

  if kind == "hairFade" then
    local range = item.range
    return ((range and range.styleMax) or 0) > 0
  end

  return true
end

local function filterByVariations(ped, list)
  if OPC.Util.IsFreemode(ped) then
    return list
  end
  local out = {}
  for _, def in ipairs(list) do
    if hasVariations(ped, def) then
      out[#out + 1] = def
    end
  end
  return out
end

-- Gender from the model in the appearance (or the current model), else the ped.
local function genderFor(appearance)
  local model = appearance and appearance.model
  if not model then
    model = OPC.Engine.GetModelName()
  end
  if OPC.CustomPeds and OPC.CustomPeds.InferGender then
    return OPC.CustomPeds.InferGender(model)
  end
  return OPC.Util.GetPedGender(PlayerPedId())
end

-- Categories the current mode offers.
local function getCategories(options)
  local ped = PlayerPedId()
  if options.mode == "character" then
    local out = {}
    local categories = Config.Categories or {}
    for _, cat in ipairs(categories) do
      if cat.module == "barber" and hasVariations(ped, cat) then
        out[#out + 1] = cat
      end
    end
    if options.includeClothing then
      for _, cat in ipairs(categories) do
        if cat.module == "clothing" and hasVariations(ped, cat) then
          out[#out + 1] = cat
        end
      end
    end
    table.sort(out, function(a, b)
      if a.module ~= b.module then
        return a.module < b.module
      end
      return (a.order or 0) < (b.order or 0)
    end)
    return out
  end

  if options.mode == "tattoo" or options.mode == "wardrobe" or options.mode == "surgeon" then
    return {}
  end
  return filterByVariations(ped, OPC.GetShopCategories(options.shop))
end

-- Full NUI payload for the menu.
-- Reads one field from a NUI payload. Returns nil when the payload is not a table.
local function field(data, key)
  if type(data) ~= "table" then
    return nil
  end
  return data[key]
end

-- OPC.ShopLogoBust is a single number from the shop sync, or a per-shop table in older data.
local function logoBustFor(shopId)
  local bust = OPC.ShopLogoBust
  if type(bust) == "table" then
    return bust[shopId]
  end
  return bust
end

local function buildPayload(options, backup)
  -- Globals in the original; cleared on every build.
  thumbMap = nil
  colorMap = nil

  local ped = PlayerPedId()
  local isFreemode = OPC.Util.IsFreemode(ped)
  local gender = genderFor(backup)
  local currentModel = (backup and backup.model) or OPC.Engine.GetModelName()
  local priced = options.free ~= true

  local priceIndex = nil
  if priced and options.shopId and OPC.Admin and OPC.Admin.ShopPriceIndex
    and OPC.Admin.ShopHasPriceOverrides and OPC.Admin.ShopHasPriceOverrides(options.shopId) then
    local filterActive = OPC.Admin.NeedsVisibilityFilter and OPC.Admin.NeedsVisibilityFilter()
    if not filterActive then
      local index = OPC.Admin.ShopPriceIndex(options.shopId, gender)
      if next(index) then
        priceIndex = index
      end
    end
  end

  local categories = {}
  if options.mode == "character" then
    categories[#categories + 1] = identityStep(backup, isFreemode)
  elseif options.mode == "surgeon" and isFreemode then
    categories[#categories + 1] = identityStep(backup, true, {
      module = "surgeon",
      labelKey = "ui.surgeon",
      icon = "user",
    })
  end

  for _, def in ipairs(getCategories(options)) do
    local item = buildItem(options.shop, options.shopId, def, gender, backup, priced, priceIndex)
    if itemAvailable(item, def) then
      categories[#categories + 1] = item
    end
  end

  local customPedsCfg = Config.CustomPeds or {}

  local shop
  if options.shop then
    shop = {
      id = options.shopId,
      type = options.shop.type,
      label = options.shop.label,
      logo = OPC.ShopsRegistry.LogoUrl(
        options.shop.logo,
        logoBustFor(options.shopId)
      ),
    }
  else
    shop = {
      id = nil,
      type = options.mode,
      label = options.title or "",
    }
  end

  local payload = {
    mode = options.mode,
    free = options.free == true,
    allowCancel = options.allowCancel ~= false,
    allowModelChange = options.allowModelChange == true,
    models = FREEMODE_MODELS,
    shop = shop,
    gender = gender,
    isFreemode = isFreemode,
    currentModel = currentModel,
    customPedsEnabled = customPedsCfg.Enabled == true,
    allowCustomPed = options.allowCustomPed == true,
    pedImageBase = options.pedImageBase or customPedsCfg.ImageBase or "",
    customPeds = (options.allowCustomPed and options.customPedCatalog) or nil,
    thumbnailBase = OPC.ThumbnailBaseUrl(),
    thumbnailLocalBase = OPC.ThumbnailLocalBaseUrl(),
    localThumbKeys = OPC.ThumbMap.LocalKeysList(),
    thumbColorBuckets = thumbColorBuckets(),
    categories = categories,
    colors = getColorPalettes(),
    currency = OPC.GetPriceAccount(options.shop),
    saveOutfitPrice = (Config.Pricing and Config.Pricing.SaveOutfit) or 0,
    includeTattoos = (options.mode == "character" and options.includeTattoos == true and isFreemode) and true or nil,
  }

  if options.mode == "tattoo" then
    payload.tattoos = OPC.Tattoos.BuildShopData(options.shop)
  elseif options.mode == "character" then
    if options.includeTattoos and isFreemode then
      payload.tattoos = OPC.Tattoos.BuildShopData(nil)
    end
  end

  return payload
end

local function refreshThumbMapIfNeeded()
  if OPC.RequestThumbMapIfNeeded then
    OPC.RequestThumbMapIfNeeded()
  end
  local keys = OPC.ThumbMap.LocalKeysList()
  if keys and #keys > 0 then
    return
  end
  local p = promise.new()
  OPC.Framework.TriggerCallback(OPC.CB.GetThumbDoneKeys, function(serverKeys)
    if OPC.ThumbMap and type(serverKeys) == "table" then
      OPC.ThumbMap.SetLocalKeyList(serverKeys)
    end
    p:resolve()
  end)
  pcall(Citizen.Await, p)
end

-- Skin preview: keeps the dressed components and props so they can be restored.
local function skinPreviewComponentIds()
  local cfg = Config.SkinPreview
  local gender = OPC.Util.GetPedGender(PlayerPedId())
  local skin = {}
  if cfg then
    skin = cfg[gender] or cfg.male or {}
  end
  local ids = {}
  for key in pairs(skin) do
    local id = tonumber(key)
    if id and id ~= 2 then
      ids[#ids + 1] = id
    end
  end
  return ids
end

local function snapshotDressed(appearance)
  local snap = { components = {}, props = {} }
  if not appearance then
    return snap
  end
  for _, compId in ipairs(skinPreviewComponentIds()) do
    local comp = appearance.components and appearance.components[tostring(compId)]
    if comp then
      snap.components[tostring(compId)] = { drawable = comp.drawable, texture = comp.texture }
    end
  end
  for _, propId in ipairs(OPC.PROP_IDS) do
    local prop = appearance.props and appearance.props[tostring(propId)]
    if prop then
      snap.props[tostring(propId)] = { drawable = prop.drawable, texture = prop.texture }
    end
  end
  return snap
end

local function snapshotCurrent()
  return snapshotDressed(OPC.Engine.GetCurrent())
end

local function restoreDressed()
  local state = Menu.state
  local dressed = state and state.dressedSnapshot
  if not dressed then
    return
  end
  for key, comp in pairs(dressed.components) do
    OPC.Engine.SetComponent(tonumber(key), comp.drawable or 0, comp.texture or 0)
  end
  for key, prop in pairs(dressed.props) do
    local drawable = prop.drawable
    if not drawable then
      drawable = -1
    end
    OPC.Engine.SetProp(tonumber(key), drawable, prop.texture or 0)
  end
  OPC.Engine.ApplyTattoos()
end

local function applySkinPreviewBody()
  local cfg = Config.SkinPreview
  local gender = OPC.Util.GetPedGender(PlayerPedId())
  local skin = cfg[gender]
  if not skin then
    skin = cfg.male
  end
  OPC.Engine.ApplySkin(skin, cfg.ClearProps ~= false)
end

local function applySkinPreview()
  local state = Menu.state
  if not (state and state.skinPreview) then
    return
  end
  state.dressedSnapshot = snapshotDressed(state.backup)
  applySkinPreviewBody()
  state.skinStripped = true
end
Menu.ApplySkinPreview = applySkinPreview

local function setSkinStripped(flag)
  local state = Menu.state
  if not (state and state.skinPreview) then
    return
  end
  if not flag then
    flag = false
  end
  if state.skinStripped == flag then
    return
  end
  if flag then
    state.dressedSnapshot = snapshotCurrent()
    applySkinPreviewBody()
  else
    restoreDressed()
  end
  state.skinStripped = flag
end
Menu.SetSkinStripped = setSkinStripped

-- Freezes or releases the player; while frozen, plays the idle animation.
local function setFrozen(flag)
  if not flag then
    flag = false
  end
  Menu.frozen = flag
  local ped = PlayerPedId()

  if not flag then
    ClearPedTasksImmediately(ped)
    Menu.frozenAnim = nil
    return
  end

  local anim = FEMALE_IDLE
  if OPC.Util.GetPedGender(ped) == "male" then
    anim = MALE_IDLE
  end

  RequestAnimDict(anim.dict)
  local deadline = GetGameTimer() + 1500
  while true do
    if HasAnimDictLoaded(anim.dict) then
      break
    end
    if not (deadline > GetGameTimer()) then
      break
    end
    Wait(10)
  end

  if not HasAnimDictLoaded(anim.dict) then
    Menu.frozen = false
    return
  end

  Menu.frozenAnim = anim
  TaskPlayAnim(ped, anim.dict, anim.name, 8.0, -8.0, -1, 1, 0.0, false, false, false)
  CreateThread(function()
    while true do
      if not Menu.frozen then
        break
      end
      if not Menu.open then
        break
      end
      SetEntityAnimCurrentTime(ped, Menu.frozenAnim.dict, Menu.frozenAnim.name, 0.0)
      Wait(0)
    end
  end)
end
Menu.SetFrozen = setFrozen

-- Current appearance. While skin preview is active, the dressed components
-- and props are merged back in. Always run through ClothingHash.Enrich when present.
local function getCurrentOutfit()
  local current = OPC.Engine.GetCurrent()
  local state = Menu.state
  if state and state.skinPreview then
    if not state.skinStripped then
      state.dressedSnapshot = snapshotCurrent()
    end
    local dressed = state.dressedSnapshot
    if dressed then
      for key, comp in pairs(dressed.components) do
        current.components[key] = comp
      end
      for key, prop in pairs(dressed.props) do
        current.props[key] = prop
      end
    end
  end
  if OPC.ClothingHash and OPC.ClothingHash.Enrich then
    current = OPC.ClothingHash.Enrich(current)
  end
  return current
end

-- Comparison helpers used to decide which categories have changed.
local function sameValues(a, b)
  if a == nil and b == nil then
    return true
  end
  if a == nil or b == nil then
    return false
  end
  for key, value in pairs(a) do
    if b[key] ~= value then
      return false
    end
  end
  for key, value in pairs(b) do
    if a[key] ~= value then
      return false
    end
  end
  return true
end

local function componentSig(app, id)
  local comp = app and app.components and app.components[tostring(id)]
  if not comp then
    return nil
  end
  return { d = comp.drawable, t = comp.texture or 0 }
end

local function propSig(app, id)
  local prop = app and app.props and app.props[tostring(id)]
  if not prop then
    return { d = -1, t = -1 }
  end
  local drawable = tonumber(prop.drawable)
  if not drawable then
    drawable = -1
  end
  local texture = -1
  if drawable ~= -1 then
    texture = tonumber(prop.texture) or 0
  end
  return { d = drawable, t = texture }
end

local function hairSig(app)
  local hair = app and app.hair
  if not hair then
    return nil
  end
  return {
    d = hair.style,
    t = hair.texture,
    c = hair.color,
    hl = hair.highlight,
    f = hair.fade or 0,
    fc = hair.fadeColor or 0,
    fo = hair.fadeOpacity or 0,
  }
end

local function overlaySig(app, id)
  local overlay = app and app.headOverlays and app.headOverlays[id]
  if not overlay then
    return { s = 0, o = 0, c = 0, sc = 0 }
  end
  return {
    s = overlay.style,
    o = overlay.opacity,
    c = overlay.color,
    sc = overlay.secondColor,
  }
end

local function headBlendSig(app)
  local blend = app and app.headBlend
  if not blend then
    return nil
  end
  local out = {}
  for _, key in ipairs(HEAD_BLEND_KEYS) do
    out[key] = blend[key]
  end
  return out
end

-- Whether a category differs between appearance a (current) and b (backup).
local function isChanged(def, a, b)
  if not (def and a) or not b then
    return false
  end
  local kind = def.kind
  if kind == "component" then
    return not sameValues(componentSig(a, def.index), componentSig(b, def.index))
  elseif kind == "prop" then
    return not sameValues(propSig(a, def.index), propSig(b, def.index))
  elseif kind == "hair" then
    return not sameValues(hairSig(a), hairSig(b))
  elseif kind == "overlay" then
    return not sameValues(overlaySig(a, def.id), overlaySig(b, def.id))
  elseif kind == "eyeColor" then
    return (a.eyeColor or 0) ~= (b.eyeColor or 0)
  elseif kind == "hairFade" then
    local ah = a.hair or {}
    local bh = b.hair or {}
    return (ah.fade or 0) ~= (bh.fade or 0)
  elseif kind == "heritage" then
    return not sameValues(headBlendSig(a), headBlendSig(b))
  elseif kind == "faceFeatures" then
    for _, name in ipairs(OPC.FACE_FEATURES) do
      local av = (a.faceFeatures and a.faceFeatures[name]) or 0.0
      local bv = (b.faceFeatures and b.faceFeatures[name]) or 0.0
      if av ~= bv then
        return true
      end
    end
    return false
  end
  return false
end

-- Marks a tattoo key as changed and refreshes the price.
local function markChanged(key)
  local state = Menu.state
  if not state then
    return
  end
  if type(key) == "string" and key:sub(1, 7) == "tattoo_" then
    state.changed[key] = true
  end
  Menu.PushPrice()
end

-- Rebuilds the set of changed categories from the current appearance versus the backup.
-- Tattoo keys already marked stay marked.
function recomputeChanged()
  local state = Menu.state
  if not state then
    return
  end

  local tattooKeys = {}
  for key in pairs(state.changed or {}) do
    if type(key) == "string" and key:sub(1, 7) == "tattoo_" then
      tattooKeys[key] = true
    end
  end

  local current = getCurrentOutfit()
  local backup = state.backup
  local changed = {}
  if backup then
    for _, def in ipairs(getCategories(state)) do
      if isChanged(def, current, backup) then
        changed[def.id] = true
      end
    end
  end

  for key in pairs(tattooKeys) do
    changed[key] = true
  end

  if state.mode == "surgeon" and backup then
    if not sameValues(headBlendSig(current), headBlendSig(backup)) then
      changed.heritage = true
    end
    for _, name in ipairs(OPC.FACE_FEATURES) do
      local av = (current.faceFeatures and current.faceFeatures[name]) or 0.0
      local bv = (backup.faceFeatures and backup.faceFeatures[name]) or 0.0
      if av ~= bv then
        changed.facefeatures = true
        break
      end
    end
  end

  state.changed = changed
end

local function changedKeys()
  local keys = {}
  local state = Menu.state
  if state and type(state.changed) == "table" then
    for key in pairs(state.changed) do
      keys[#keys + 1] = key
    end
    table.sort(keys)
  end
  return keys
end

-- Closes the menu. Sends menuClosed when something was saved, bought or changed.
local function closeMenu(options)
  if type(options) ~= "table" then
    options = {}
  end
  local state = Menu.state
  local onClose = state and state.onClose
  local reason = options.reason or "cancelled"

  local changed = options.changed
  if type(changed) ~= "table" then
    changed = {}
    if state and type(state.changed) == "table" then
      for key in pairs(state.changed) do
        changed[#changed + 1] = key
      end
      table.sort(changed)
    end
  end

  local hadChanges = options.hadChanges
  if hadChanges == nil then
    hadChanges = #changed > 0
  end

  Menu.open = false
  SetNuiFocus(false, false)
  sendNui(OPC.NUI.SetVisible, { visible = false })

  if reason == "purchased" or reason == "saved" or hadChanges then
    local payload = {}
    payload.mode = state and state.mode or nil
    payload.shopId = state and state.shopId or nil
    local shopType = nil
    if state and state.shop and state.shop.type then
      shopType = state.shop.type
    elseif state and state.mode then
      shopType = state.mode
    end
    payload.shopType = shopType
    payload.reason = reason
    payload.changed = changed
    if reason == "purchased" or reason == "saved" then
      if type(options.appearance) == "table" then
        payload.appearance = options.appearance
      end
      if reason == "purchased" and options.price ~= nil then
        payload.price = options.price
      end
    end
    TriggerEvent("op-clothing:client:menuClosed", payload)
  end

  OPC.Camera.Stop()
  local ped = PlayerPedId()
  if Menu.frozen then
    Menu.frozen = false
    Menu.frozenAnim = nil
    ClearPedTasksImmediately(ped)
  end
  FreezeEntityPosition(ped, false)
  SetEntityInvincible(ped, false)

  if type(onClose) == "function" then
    onClose()
  end
end

-- Sends the locale strings (string keys and values only) to the NUI.
local function pushLocale()
  local lang = string.lower(Config.Locale or "en")
  local source = nil
  if Locales then
    source = Locales[lang] or Locales.en
  end
  local flat = {}
  if type(source) == "table" then
    for key, value in pairs(source) do
      if type(key) == "string" and type(value) == "string" then
        flat[key] = value
      end
    end
  end
  sendNui(OPC.NUI.SetLanguage, { locale = flat })
end
Menu.PushLocale = pushLocale

-- Opens the menu for the given options (mode, shop, free, callbacks...).
local function openMenu(options)
  if Menu.open then
    return
  end
  local ped = PlayerPedId()
  if Config.Preview.DisableInVehicle and IsPedInAnyVehicle(ped, false) then
    OPC.Framework.Notify(nil, TranslateIt("error.in_vehicle"), "error")
    return
  end

  options.backup = OPC.Appearance.Validate(OPC.Engine.GetCurrent())
  options.changed = {}
  options.outfitApplied = false
  if OPC.Engine.SyncOverlayColorCache then
    OPC.Engine.SyncOverlayColorCache(options.backup)
  end
  if OPC.Engine.CancelClothingGuard then
    OPC.Engine.CancelClothingGuard(PlayerPedId())
  end
  if OPC.Engine.PrimeHead then
    OPC.Engine.PrimeHead(options.backup)
  end

  local skinCfg = Config.SkinPreview
  local modeSetting = nil
  if skinCfg and skinCfg.Enabled and skinCfg.Modes then
    modeSetting = skinCfg.Modes[options.mode]
  end
  options.skinPreview = modeSetting

  Menu.state = options
  Menu.open = true
  Menu.frozen = false

  if Config.Preview.FreezePlayer then
    FreezeEntityPosition(ped, true)
    SetEntityInvincible(ped, true)
  end

  OPC.Camera.Start()
  if OPC.Camera.SetShopMode then
    OPC.Camera.SetShopMode(options.mode == "wardrobe" and "clothing" or options.mode)
  end

  Menu.ApplySkinPreview()

  if OPC.Admin and OPC.Admin.EnsureRules then
    OPC.Admin.EnsureRules()
    if options.free ~= true and options.shopId then
      if OPC.Admin.EnsurePrices then
        OPC.Admin.EnsurePrices(options.shopId)
      end
    end
  end

  refreshThumbMapIfNeeded()

  OPC.Framework.TriggerCallback(OPC.CB.GetOutfits, function(outfits)
    local payload = buildPayload(options, options.backup)
    payload.outfits = outfits or {}
    Menu.PushLocale()
    Menu.PushPrice()
    sendNui(OPC.NUI.SetData, payload)
    sendNui(OPC.NUI.SetVisible, { visible = true })
    SetNuiFocus(true, true)
    TriggerEvent("op-clothing:client:menuOpened", {
      mode = options.mode,
      shopId = options.shopId,
      free = options.free == true,
    })
  end)
end

local function openShop(shopId)
  local shop = OPC.GetShop(shopId)
  if not shop then
    return
  end
  if shop.type == "tattoo" and not OPC.IsTattooSystemEnabled() then
    return
  end
  if shop.type == "surgeon" and not OPC.Util.IsFreemode(PlayerPedId()) then
    OPC.Framework.Notify(nil, TranslateIt("error.surgeon_freemode"), "error")
    return
  end
  openMenu({
    mode = shop.type,
    shopId = shopId,
    shop = shop,
    free = false,
  })
end
Menu.OpenShop = openShop
Menu.Open = openShop

local function openCreator(options)
  options = options or {}
  local charCfg = Config.CharacterCreator or {}
  local requestAllowCustom = options.allowCustomPed == true

  local function pick(value, default)
    if value ~= nil then
      return value
    end
    return default
  end

  OPC.Framework.TriggerCallback(OPC.CB.GetCustomPedContext, function(ctx)
    ctx = ctx or {}

    local allowCustomPed = ctx.allowCustomPed == true
    if options.allowCustomPed == false then
      allowCustomPed = false
    end

    if allowCustomPed and ctx.catalog and OPC.CustomPeds and OPC.CustomPeds.BuildHashMap then
      OPC.CustomPeds.BuildHashMap(ctx.catalog.peds)
    end

    local includeTattoos = false
    if OPC.IsTattooSystemEnabled() then
      local value = pick(options.includeTattoos, charCfg.IncludeTattoos ~= false)
      if value then
        includeTattoos = value
      end
    end

    openMenu({
      mode = "character",
      free = true,
      allowCancel = pick(options.allowCancel, charCfg.AllowCancel ~= false),
      allowModelChange = pick(options.allowModelChange, charCfg.AllowModelChange ~= false),
      includeClothing = pick(options.includeClothing, charCfg.IncludeClothing ~= false),
      includeTattoos = includeTattoos,
      allowCustomPed = allowCustomPed,
      customPedCatalog = (allowCustomPed and ctx.catalog) or nil,
      pedImageBase = ctx.imageBase,
      onComplete = options.onComplete,
      title = TranslateIt("ui.character"),
    })
  end, requestAllowCustom)
end
Menu.OpenCreator = openCreator

local function openWardrobe(options)
  options = options or {}
  local title = options.title
  if not title then
    title = TranslateIt("ui.outfits")
  end
  openMenu({
    mode = "wardrobe",
    shopId = nil,
    shop = {
      type = "wardrobe",
      label = title,
      allowedCategories = "none",
    },
    free = true,
    allowCancel = options.allowCancel ~= false,
    onComplete = options.onComplete,
    onClose = options.onClose,
  })
end
Menu.OpenWardrobe = openWardrobe

local function openSurgeon(options)
  options = options or {}
  local surgeonCfg = Config.Surgeon or {}
  if surgeonCfg.Enabled == false and options.force ~= true then
    return
  end
  if not OPC.Util.IsFreemode(PlayerPedId()) then
    OPC.Framework.Notify(nil, TranslateIt("error.surgeon_freemode"), "error")
    return
  end
  local title = options.title
  if not title then
    title = TranslateIt("ui.surgeon")
  end
  openMenu({
    mode = "surgeon",
    free = true,
    allowCancel = options.allowCancel ~= false,
    allowModelChange = false,
    onComplete = options.onComplete,
    title = title,
    shop = { type = "surgeon", label = title },
  })
end
Menu.OpenSurgeon = openSurgeon

-- Cancel: restores the backup appearance and closes. Blocked when allowCancel is false.
local function cancelMenu()
  if not Menu.open then
    return
  end
  local state = Menu.state
  if state and state.allowCancel == false then
    return
  end
  recomputeChanged()
  local changed = changedKeys()
  local hadChanges = #changed > 0
  if state and state.backup then
    OPC.Engine.Apply(state.backup)
  end
  closeMenu({ reason = "cancelled", changed = changed, hadChanges = hadChanges })
  Menu.state = nil
end
Menu.Cancel = cancelMenu

local function resetMenu()
  local state = Menu.state
  if not (Menu.open and state) then
    return
  end
  OPC.Engine.Apply(state.backup)
  state.changed = {}
  state.outfitApplied = false
  Menu.ApplySkinPreview()
  OPC.Camera.ResetZoom()
  sendNui(OPC.NUI.SetData, buildPayload(state, state.backup))
  Menu.PushPrice()
end
Menu.Reset = resetMenu

-- Recomputes the total and per-line prices and sends them to the NUI.
local function pushPrice()
  local state = Menu.state
  if not state then
    return
  end

  if state.free then
    sendNui(OPC.NUI.UpdatePrice, { total = 0, free = true, lines = {} })
    return
  end

  recomputeChanged()
  local current = getCurrentOutfit()
  local total = 0
  local lines = {}

  for key in pairs(state.changed) do
    local price = 0
    local labelKey = nil

    if type(key) == "string" and key:sub(1, 7) == "tattoo_" then
      price = OPC.ResolvePrice(state.shop, { id = "tattoo", module = "tattoo" })
      labelKey = "category.tattoo"
    elseif state.mode == "surgeon" and (key == "heritage" or key == "facefeatures") then
      price = OPC.ResolveSurgeonChangePrice(state.shop, key) or 0
      labelKey = key == "heritage" and "category.heritage" or "category.facefeatures"
    else
      local def = OPC.GetCategory(key)
      if def then
        price = OPC.ResolvePrice(state.shop, def) or 0
        labelKey = def.labelKey
      end

      -- A price override applies to the drawable currently worn in this slot.
      if def and (def.kind == "component" or def.kind == "prop")
        and OPC.Admin and OPC.Admin.PriceOverride and current then
        local list = current.props
        if def.kind == "component" then
          list = current.components
        end
        local entry = list and list[tostring(def.index)]
        if entry then
          local override = OPC.Admin.PriceOverride(def.kind, def.index, entry.drawable, state.shopId)
          if override ~= nil then
            price = override
          end
        end
      end
    end

    total = total + price
    lines[#lines + 1] = { category = key, labelKey = labelKey, price = price }
  end

  sendNui(OPC.NUI.UpdatePrice, { total = total, lines = lines })
end
Menu.PushPrice = pushPrice

-- NUI callbacks ------------------------------------------------------------

RegisterNUICallback("opc:clothing:close", function(_, cb)
  cancelMenu()
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:requestLanguage", function(_, cb)
  pushLocale()
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:focusCategory", function(data, cb)
  OPC.Camera.FocusCategory(field(data, "category"))
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:focusTattooZone", function(data, cb)
  OPC.Camera.FocusTattooZone(field(data, "zone"))
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:skinContext", function(data, cb)
  local state = Menu.state
  if state and state.skinPreview then
    setSkinStripped(not data)
  end
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:freeze", function(data, cb)
  local frozen = nil
  if data then
    frozen = data.frozen == true
  end
  setFrozen(frozen)
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:setPreviewLayout", function(data, cb)
  OPC.Camera.SetPreviewLayout(data)
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:rotate", function(data, cb)
  if Config.Preview.AllowRotate ~= false then
    local ped = PlayerPedId()
    local speed = Config.Preview.RotateSpeed
    if not speed then
      speed = 1.0
    end
    local delta = tonumber(field(data, "delta"))
    if delta then
      SetEntityHeading(ped, GetEntityHeading(ped) + delta * speed)
    else
      local direction = field(data, "direction")
      if not direction then
        direction = 1
      end
      SetEntityHeading(ped, GetEntityHeading(ped) + speed * 15.0 * direction)
    end
  end
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:zoom", function(data, cb)
  OPC.Camera.AddZoom(tonumber(field(data, "delta")) or 0)
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:tilt", function(data, cb)
  if Config.Preview.AllowRotate ~= false then
    OPC.Camera.AddHeight(tonumber(field(data, "delta")) or 0)
  end
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:selectDrawable", function(data, cb)
  local def = OPC.GetCategory(data.category)
  if not def then
    return cb({ ok = false })
  end
  local drawable = tonumber(data.drawable) or 0

  if def.kind == "component" then
    OPC.Engine.SetComponent(def.index, drawable, 0)
    markChanged(def.id)
    cb({ ok = true, range = OPC.Engine.GetComponentRange(def.index, drawable) })
  elseif def.kind == "prop" then
    OPC.Engine.SetProp(def.index, drawable, 0)
    markChanged(def.id)
    cb({ ok = true, range = OPC.Engine.GetPropRange(def.index, drawable) })
  elseif def.kind == "hair" then
    OPC.Engine.SetHair(drawable, 0)
    markChanged(def.id)
    cb({ ok = true, range = OPC.Engine.GetComponentRange(2, drawable) })
  else
    cb({ ok = false })
  end
end)

RegisterNUICallback("opc:clothing:selectTexture", function(data, cb)
  local def = OPC.GetCategory(data.category)
  if not def then
    return cb({ ok = false })
  end
  local texture = tonumber(data.texture) or 0
  local drawable = tonumber(data.drawable) or 0

  if def.kind == "component" then
    OPC.Engine.SetComponent(def.index, drawable, texture)
  elseif def.kind == "prop" then
    OPC.Engine.SetProp(def.index, drawable, texture)
  elseif def.kind == "hair" then
    OPC.Engine.SetHair(drawable, texture)
  end
  markChanged(def.id)
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:setOverlay", function(data, cb)
  local def = OPC.GetCategory(data.category)
  if not (def and def.kind == "overlay") then
    return cb({ ok = false })
  end
  OPC.Engine.SetOverlay(def.id, tonumber(data.style) or 0, tonumber(data.opacity))
  markChanged(def.id)
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:setColor", function(data, cb)
  local def = OPC.GetCategory(data.category)
  if not def then
    return cb({ ok = false })
  end
  local color = tonumber(data.color) or 0
  local secondColor = tonumber(data.secondColor)
  if not secondColor then
    secondColor = color
  end

  if def.kind == "hair" then
    OPC.Engine.SetHairColor(color, secondColor)
  elseif def.kind == "overlay" then
    OPC.Engine.SetOverlayColor(def.id, color, secondColor)
  elseif def.kind == "eyeColor" then
    OPC.Engine.SetEyeColor(color)
  elseif def.kind == "hairFade" then
    OPC.Engine.SetHairFade(nil, nil, color)
  end
  markChanged(def.id)
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:setHairFade", function(data, cb)
  local def = OPC.GetCategory(field(data, "category"))
  if not (def and def.kind == "hairFade") then
    return cb({ ok = false })
  end
  local style = nil
  if data.style ~= nil then
    style = tonumber(data.style)
  end
  local opacity = nil
  if data.opacity ~= nil then
    opacity = tonumber(data.opacity)
  end
  local color = nil
  if data.color ~= nil then
    color = tonumber(data.color)
  end
  OPC.Engine.SetHairFade(style, opacity, color)
  markChanged(def.id)
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:setFeature", function(data, cb)
  local value = tonumber(data.value)
  if not value then
    value = 0.0
  end
  OPC.Engine.SetFaceFeature(data.feature, value)
  markChanged("facefeatures")
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:setHeadBlend", function(data, cb)
  if data and type(data.headBlend) == "table" then
    OPC.Engine.SetHeadBlend(data.headBlend)
    markChanged("heritage")
  end
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:setModel", function(data, cb)
  local state = Menu.state
  if not state then
    return cb({ ok = false })
  end

  -- PRESERVED: with no data, the original uses the state table itself as the model.
  local model = state
  if data then
    model = data.model
  end
  if not model then
    return cb({ ok = false })
  end

  if OPC.CustomPeds then
    -- Result ignored, as in the original.
    OPC.CustomPeds.IsFreemodeModel(model)
  end

  local allowModelChange = state.allowModelChange == true
  local allowCustomPed = state.allowCustomPed == true
  if not allowModelChange and not allowCustomPed then
    return cb({ ok = false })
  end

  if allowCustomPed and OPC.Admin and OPC.Admin.state then
    if OPC.Admin.state.disabledPeds[model] then
      return cb({ ok = false })
    end
  end

  if not OPC.Engine.SetModel(model) then
    return cb({ ok = false })
  end

  state.changed = { model = true }
  state.backup = OPC.Appearance.Validate(OPC.Engine.GetCurrent())
  Menu.ApplySkinPreview()

  local payload = buildPayload(state, state.backup)
  OPC.Framework.TriggerCallback(OPC.CB.GetOutfits, function(outfits)
    payload.outfits = outfits or {}
    sendNui(OPC.NUI.SetData, payload)
    cb({ ok = true })
  end)
end)

RegisterNUICallback("opc:clothing:previewTattoo", function(data, cb)
  OPC.Tattoos.Preview(field(data, "id"), field(data, "opacity"))
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:toggleTattoo", function(data, cb)
  local id = field(data, "id")
  if OPC.Tattoos.IsApplied(id) then
    OPC.Tattoos.Remove(id)
    cb({ ok = true, applied = false })
  else
    OPC.Tattoos.Add(id, field(data, "opacity"))
    markChanged("tattoo_" .. tostring(id))
    cb({ ok = true, applied = true, opacity = OPC.Tattoos.GetOpacity(id) })
  end
end)

RegisterNUICallback("opc:clothing:setTattooOpacity", function(data, cb)
  local id = field(data, "id")
  local opacity = field(data, "opacity")
  if type(id) ~= "string" or id == "" then
    return cb({ ok = false })
  end
  if not OPC.Tattoos.SetOpacity(id, opacity) then
    return cb({ ok = false })
  end
  markChanged("tattoo_" .. tostring(id))
  cb({ ok = true, opacity = OPC.Tattoos.GetOpacity(id) })
end)

RegisterNUICallback("opc:clothing:clearTattooPreview", function(_, cb)
  OPC.Engine.ApplyTattoos()
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:reset", function(_, cb)
  resetMenu()
  cb({ ok = true })
end)

RegisterNUICallback("opc:clothing:confirm", function(data, cb)
  local state = Menu.state
  if not state then
    return cb({ ok = false })
  end

  local appearance = getCurrentOutfit()
  if state.skinPreview then
    OPC.Engine.Apply(appearance)
  end

  local mustPay = (not state.free) and ((not state.outfitApplied) or next(state.changed) ~= nil)
  if mustPay then
    recomputeChanged()
    local changedList = {}
    for key in pairs(state.changed) do
      changedList[#changedList + 1] = key
    end
    table.sort(changedList)

    local shopId = state.shopId
    local mode = state.mode
    local payMethod = shopId
    if data then
      payMethod = data.payMethod
    end

    OPC.Framework.TriggerCallback(OPC.CB.Purchase, function(result)
      if result then
        if result.success then
          OPC.Framework.Notify(nil, TranslateIt("notify.purchased", result.price or 0), "success")
          if mode == "surgeon" then
            TriggerEvent("op-clothing:client:surgeonDone", appearance)
            TriggerServerEvent("opc:server:surgeonDone", appearance)
          end
          TriggerEvent("op-clothing:client:purchased", {
            shopId = shopId,
            price = result.price or 0,
          })
          closeMenu({
            reason = "purchased",
            changed = changedList,
            appearance = appearance,
            price = result.price or 0,
            hadChanges = true,
          })
          Menu.state = nil
          cb({ ok = true })
        end
        -- PRESERVED: a result without success is never answered and the state is kept.
      else
        local message = TranslateIt("error.framework_not_ready")
        OPC.Framework.Notify(nil, message, "error")
        cb({ ok = false, message = message })
      end
    end, {
      shopId = shopId,
      changed = changedList,
      appearance = appearance,
      payMethod = payMethod,
    })
    return
  end

  -- Save path (free, or outfit applied with no unpaid changes).
  if state.mode == "character" then
    TriggerEvent("op-clothing:client:characterCreated", appearance)
    TriggerServerEvent("opc:server:characterCreated", appearance)
  else
    TriggerServerEvent(OPC.NET.SaveAppearance, appearance)
    if state.mode == "surgeon" then
      TriggerEvent("op-clothing:client:surgeonDone", appearance)
      TriggerServerEvent("opc:server:surgeonDone", appearance)
    end
  end

  recomputeChanged()
  local changed = changedKeys()
  local onComplete = state.onComplete

  OPC.Framework.Notify(nil, TranslateIt("notify.saved"), "success")
  closeMenu({
    reason = "saved",
    changed = changed,
    appearance = appearance,
    hadChanges = true,
  })
  Menu.state = nil
  cb({ ok = true })

  if onComplete ~= nil then
    CreateThread(function()
      local callOk, err = pcall(onComplete, appearance)
      if not callOk then
        print(string.format(" onComplete callback error: %s", err))
      end
    end)
  end
end)

RegisterNUICallback("opc:clothing:saveOutfit", function(data, cb)
  local state = Menu.state
  if state and state.free ~= true then
    recomputeChanged()
    if state.changed and next(state.changed) then
      OPC.Framework.Notify(nil, TranslateIt("error.outfit_unpaid"), "error")
      return cb({ ok = false, message = "unpaid" })
    end
  end

  local payload = OPC.Appearance.OutfitPayload(getCurrentOutfit())
  OPC.Framework.TriggerCallback(OPC.CB.SaveOutfit, function(result)
    if result then
      if result.success then
        OPC.Framework.Notify(nil, TranslateIt("notify.outfit_saved"), "success")
        cb({ ok = true, outfits = result.outfits or {} })
      end
      -- PRESERVED: a result without success is never answered.
    else
      OPC.Framework.Notify(nil, TranslateIt("error.generic"), "error")
      cb({ ok = false })
    end
  end, {
    name = field(data, "name") or "Outfit",
    appearance = payload,
  })
end)

RegisterNUICallback("opc:clothing:wearOutfit", function(data, cb)
  OPC.Framework.TriggerCallback(OPC.CB.GetOutfits, function(outfits)
    local found = nil
    for _, outfit in ipairs(outfits or {}) do
      if tostring(outfit.id) == tostring(field(data, "id")) and outfit.appearance then
        found = outfit.appearance
        break
      end
    end
    if not found then
      return cb({ ok = false })
    end

    local state = Menu.state
    local merged = OPC.Appearance.MergeClothing(state.backup, OPC.Appearance.ExtractClothing(found))
    OPC.Engine.ApplyClothing(merged)

    if state.skinPreview then
      state.dressedSnapshot = snapshotDressed(merged)
      if state.skinStripped then
        setSkinStripped(false)
      end
    end

    state.backup = OPC.Appearance.Validate(merged)
    state.outfitApplied = true
    state.changed = {}
    Menu.PushPrice()

    local current = getCurrentOutfit()
    TriggerServerEvent(OPC.NET.SaveAppearance, current)

    local payload = buildPayload(state, OPC.Engine.GetCurrent())
    payload.outfits = outfits or {}
    sendNui(OPC.NUI.SetData, payload)
    OPC.Framework.Notify(nil, TranslateIt("notify.outfit_worn"), "success")
    cb({ ok = true })
  end)
end)

RegisterNUICallback("opc:clothing:deleteOutfit", function(data, cb)
  TriggerServerEvent(OPC.NET.DeleteOutfit, field(data, "id"))
  cb({ ok = true })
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
