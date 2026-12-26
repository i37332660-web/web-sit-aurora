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
Config = Config or {}

OPC.Config = { Debug = Config.Debug == true }

function OPC.IsTattooSystemEnabled()
    local tattooSystem = Config.TattooSystem
    if tattooSystem == nil then
        return true
    end
    return tattooSystem.Enabled ~= false
end

local KNOWN_TARGETS = {
    ox_target = "ox-target",
    ["qb-target"] = "qb-target",
}

local function targetConfig()
    local cfg = Config
    return cfg and cfg.Target
end

function OPC.ResolveTargetMethod()
    local target = targetConfig() or {}
    local method = target.AccessMethod
    if method == "ox-target" or method == "qb-target" or method == "none" then
        return method
    end
    -- PRESERVED: if more than one known target resource is started, the one returned depends on pairs() order.
    for resource, value in pairs(KNOWN_TARGETS) do
        if GetResourceState(resource) == "started" then
            return value
        end
    end
    return "none"
end

function OPC.ShouldDrawTargetMarker()
    return targetConfig() ~= nil
end

function OPC.ShouldDrawTargetSprite()
    local target = targetConfig()
    if not target then
        return false
    end
    if target.DrawMarker == false then
        return false
    end
    return target.DrawSprite == true
end

-- Snapshot taken at load time. GetShopCategories reads Config.Categories on each call, so the two can diverge.
local categoriesById = {}
for _, category in ipairs(Config.Categories or {}) do
    -- PRESERVED: a category without an id makes this index nil, which raises an error while the file loads.
    categoriesById[category.id] = category
end

local function useConfigFallback()
    local shopAdmin = Config.ShopAdmin or {}
    return shopAdmin.UseConfigFallback == true
end

function OPC.GetShop(shopId)
    if OPC._shopResolver then
        local shop = OPC._shopResolver(shopId)
        if shop then
            return shop
        end
    end
    if useConfigFallback() then
        return (Config.Shops or {})[shopId]
    end
    return nil
end

function OPC.GetAllShops()
    if OPC._shopsListResolver then
        return OPC._shopsListResolver()
    end
    if useConfigFallback() then
        return Config.Shops or {}
    end
    return {}
end

function OPC.GetCategory(categoryId)
    return categoriesById[categoryId]
end

function OPC.GetShopCategories(shop)
    local result = {}
    if not shop then
        return result
    end

    local moduleKey = shop.type
    local allowed = shop.allowedCategories
    if type(allowed) == "table" then
        if next(allowed) == nil then
            allowed = "all"
        end
    elseif allowed == "none" then
        return {}
    end

    for _, category in ipairs(Config.Categories or {}) do
        if category.module == moduleKey then
            local include = false
            if allowed == "all" or allowed == nil then
                include = true
            elseif type(allowed) == "table" then
                include = tableContains(allowed, category.id) or allowed[category.id] == true
            end
            if include then
                result[#result + 1] = category
            end
        end
    end

    table.sort(result, function(a, b)
        return (a.order or 0) < (b.order or 0)
    end)
    return result
end

-- Returns the configured price for key, or nil when no entry exists. A non-numeric entry gives 0.
local function lookupPrice(map, key)
    if map and map[key] ~= nil then
        return tonumber(map[key]) or 0
    end
    return nil
end

function OPC.ResolvePrice(shop, item)
    local pricing = Config.Pricing or {}
    local key = (type(item) == "table" and item.id) or item
    local module = (type(item) == "table" and item.module) or "clothing"

    if shop and shop.pricing then
        local price = lookupPrice(shop.pricing.categories, key)
        if price ~= nil then
            return price
        end
        price = lookupPrice(shop.pricing.modules, module)
        if price ~= nil then
            return price
        end
    end

    local price = lookupPrice(pricing.Categories, key)
    if price ~= nil then
        return price
    end
    price = lookupPrice(pricing.Modules, module)
    if price ~= nil then
        return price
    end
    return tonumber(pricing.Default) or 0
end

function OPC.ResolveSurgeonChangePrice(shop, id)
    return OPC.ResolvePrice(shop, { id = id, module = "surgeon" })
end

function OPC.GetHeadBlendParentRanges()
    local cc = Config.CharacterCreator or {}

    local parentMax = tonumber(cc.ParentMax) or 45
    if parentMax < 45 then
        parentMax = 45
    end

    local maleMax = tonumber(cc.ParentMaxMale) or 22

    local femaleMin = tonumber(cc.ParentFemaleMin) or 23
    if femaleMin < 23 then
        femaleMin = 23
    end
    if parentMax < femaleMin then
        femaleMin = 23
    end

    return {
        min = 0,
        max = parentMax,
        parentMax = parentMax,
        maleMin = 0,
        maleMax = maleMax,
        femaleMin = femaleMin,
        femaleMax = parentMax,
    }
end

function OPC.GetFreemodeHeadBlendDefault(model)
    if model == "mp_f_freemode_01" then
        return {
            shapeFirst = 45,
            shapeSecond = 21,
            shapeThird = 0,
            skinFirst = 20,
            skinSecond = 15,
            skinThird = 0,
            shapeMix = 0.3,
            skinMix = 0.1,
            thirdMix = 0.0,
        }
    end
    return {
        shapeFirst = 0,
        shapeSecond = 0,
        shapeThird = 0,
        skinFirst = 0,
        skinSecond = 0,
        skinThird = 0,
        shapeMix = 0.0,
        skinMix = 0.0,
        thirdMix = 0.0,
    }
end

function OPC.NormalizeHeadBlendForModel(model, blend)
    if type(blend) ~= "table" or model ~= "mp_f_freemode_01" then
        return blend
    end

    local ranges = OPC.GetHeadBlendParentRanges()
    local result = {}
    for key, value in pairs(blend) do
        result[key] = value
    end

    local function clampKey(key, minValue, maxValue)
        local value = math.floor(tonumber(result[key]) or 0)
        if value < minValue then
            value = minValue
        end
        if value > maxValue then
            value = maxValue
        end
        result[key] = value
    end

    clampKey("shapeFirst", ranges.femaleMin, ranges.femaleMax)
    clampKey("shapeSecond", ranges.maleMin, ranges.maleMax)
    clampKey("skinFirst", ranges.femaleMin, ranges.femaleMax)
    clampKey("skinSecond", ranges.maleMin, ranges.maleMax)
    return result
end

function OPC.GetPriceAccount(shop)
    if shop and shop.pricing and shop.pricing.account then
        return shop.pricing.account
    end
    local pricing = Config.Pricing
    if pricing and pricing.Account then
        return pricing.Account
    end
    return "cash"
end

local function passesTattooFilter(filter, tattoo)
    if not filter then
        return true
    end
    if filter.zones and #filter.zones > 0 and not tableContains(filter.zones, tattoo.zone) then
        return false
    end
    if filter.collections and #filter.collections > 0 and not tableContains(filter.collections, tattoo.collection) then
        return false
    end
    if filter.ids and #filter.ids > 0 and not tableContains(filter.ids, tattoo.id) then
        return false
    end
    return true
end

function OPC.GetShopTattoos(shop)
    if not OPC.IsTattooSystemEnabled() then
        return {}
    end

    local filter = shop and shop.allowedTattoos or nil
    local result = {}
    for _, tattoo in ipairs(Config.Tattoos or {}) do
        if passesTattooFilter(filter, tattoo) then
            result[#result + 1] = tattoo
        end
    end
    return result
end

function OPC.ThumbnailStoreResource()
    local thumbs = Config.Thumbnails
    if thumbs and thumbs.StoreResource then
        return thumbs.StoreResource
    end
    -- PRESERVED: OPC.RESOURCE_NAME is not set in this file. If nothing else sets it, this returns nil,
    -- and the URLs built from it contain "nil" in the resource position.
    return OPC.RESOURCE_NAME
end

function OPC.ThumbnailStorePath()
    local thumbs = Config.Thumbnails
    if thumbs and thumbs.StorePath then
        return thumbs.StorePath
    end
    return "thumbnails"
end

local function normalizeThumbnailPath(path, fallback)
    if type(path) ~= "string" or path == "" then
        return fallback
    end
    path = (path:gsub("%%s%.webp", "%%s.png"))
    if path:find("%%s") and not path:find("%.png") then
        path = path .. ".png"
    end
    return path
end

function OPC.ThumbnailBaseUrl()
    local thumbs = Config.Thumbnails or {}
    local cdn = thumbs.Cdn
    if cdn and cdn.Enabled == true and type(cdn.BaseUrl) == "string" and cdn.BaseUrl ~= "" then
        return normalizeThumbnailPath(cdn.BaseUrl .. "%s", nil)
    end
    local formatted = string.format("nui://%s/%s/%%s.png", OPC.ThumbnailStoreResource(), OPC.ThumbnailStorePath())
    return normalizeThumbnailPath(thumbs.BaseUrl, formatted)
end

function OPC.ThumbnailLocalBaseUrl()
    local thumbs = Config.Thumbnails or {}
    local formatted = string.format("nui://%s/%s/%%s.png", OPC.ThumbnailStoreResource(), OPC.ThumbnailStorePath())
    return normalizeThumbnailPath(thumbs.LocalBaseUrl, formatted)
end

function OPC.IsAdmin(source)
    if source == nil or source == 0 then
        return true
    end

    local perms = Config.Permissions or {}
    if perms.AcePermission and IsPlayerAceAllowed(source, perms.AcePermission) then
        return true
    end

    if Fr and Fr.HasPermission then
        for _, allowed in ipairs(perms.AllowedGroups or {}) do
            if Fr.HasPermission(source, allowed) then
                return true
            end
        end
    end

    local group
    local framework = OPC.Framework
    if framework and framework.GetGroup then
        group = framework.GetGroup(source)
    end

    if type(group) == "string" then
        for _, allowed in ipairs(perms.AllowedGroups or {}) do
            if group == allowed then
                return true
            end
        end
    elseif type(group) == "table" then
        for _, allowed in ipairs(perms.AllowedGroups or {}) do
            if group[allowed] == true then
                return true
            end
        end
    end
    return false
end

--[[
    ╔══════════════════════════════════════════════╗
    ║                                              ║
    ║          Cleaned & Fixed by Foxy.al          ║
    ║                                              ║
    ║             Posted by Fivevault.net          ║
    ║                                              ║
    ╚══════════════════════════════════════════════╝
]]
