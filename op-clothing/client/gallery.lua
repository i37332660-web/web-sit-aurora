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
OPC.ThumbCacheBust = OPC.ThumbCacheBust or {}
OPC.Admin = OPC.Admin or {}
local Admin = OPC.Admin

Admin.open = false
Admin.hydrated = false
Admin.state = {
    blacklist = {},
    shops = {},
    jobs = {},
    prices = {},
    disabledPeds = {},
}
Admin.items = nil
Admin.pendingRestore = nil

local function sendNui(action, data)
    SendNUIMessage({ action = action, data = data })
end

-- Derived lookups rebuilt from Admin.state by rebuildFlags().
local flags = {
    hasBlacklist = false,
    hasShops = false,
    hasJobs = false,
    hasPrices = false,
    needsFilter = false,
    priceShops = {},
}

-- Rule hash cache, tied to the ped it was built for.
local ruleHashCache = {}
local ruleHashPed = 0

local function resetRuleCache()
    ruleHashCache = {}
    ruleHashPed = 0
end

local function rebuildFlags()
    local state = Admin.state or {}
    flags.hasBlacklist = type(state.blacklist) == "table"
    flags.hasShops = type(state.shops) == "table"
    flags.hasJobs = type(state.jobs) == "table"

    local pricesIsTable = type(state.prices) == "table"
    local priceShops = {}
    if pricesIsTable then
        for _, byShop in pairs(state.prices) do
            if type(byShop) == "table" then
                for shopKey in pairs(byShop) do
                    priceShops[tostring(shopKey)] = true
                end
            end
        end
    elseif type(state.priceShopIds) == "table" then
        for _, shopId in ipairs(state.priceShopIds) do
            priceShops[tostring(shopId)] = true
        end
        for key, enabled in pairs(state.priceShopIds) do
            if enabled == true and type(key) == "string" then
                priceShops[key] = true
            end
        end
    end

    flags.priceShops = priceShops
    flags.hasPrices = next(priceShops) ~= nil
    flags.needsFilter = flags.hasBlacklist or flags.hasShops or flags.hasJobs

    if pricesIsTable then
        Admin._pricesReady = true
    else
        Admin._pricesReady = not flags.hasPrices
    end
end

Admin.InvalidateRuleCache = function()
    resetRuleCache()
    rebuildFlags()
end

local function shopHasPriceOverrides(shopId)
    if not flags.hasPrices then
        return false
    end
    if not shopId then
        return true
    end
    return flags.priceShops[tostring(shopId)] == true
end
Admin.ShopHasPriceOverrides = shopHasPriceOverrides

Admin.NeedsVisibilityFilter = function()
    return flags.needsFilter
end

-- Builds a lookup from "<kind>_<index>_<drawable>" to the shop price for one gender.
local function shopPriceIndex(shopId, gender)
    local index = {}
    if not shopId or not Admin.ShopHasPriceOverrides(shopId) then
        return index
    end

    local shopKey = tostring(shopId)
    if not gender then
        gender = "male"
    end

    local thumbs = nil
    if OPC.ThumbMap and OPC.ThumbMap.Merged then
        thumbs = OPC.ThumbMap.Merged()[gender]
    end
    if not thumbs then
        thumbs = {}
    end

    local prices = Admin.state.prices or {}
    for key, entry in pairs(prices) do
        if type(entry) == "table" then
            local price = tonumber(entry[shopKey])
            if price then
                local keyString = tostring(key)
                local matchGender, matchKind, matchSlot, matchDrawable =
                    string.match(keyString, "^idx_(%a+)_(%a+)_(%d+)_(%d+)$")
                if matchKind and matchGender == gender then
                    index[matchKind .. "_" .. matchSlot .. "_" .. matchDrawable] = price
                else
                    local thumb = thumbs[keyString]
                    if not thumb then
                        thumb = thumbs[key]
                    end
                    if type(thumb) == "string" then
                        local _, thumbKind, thumbSlot, thumbDrawable =
                            string.match(thumb, "^(%a+)_(%a+)_(%d+)_(%d+)_%d+$")
                        if thumbKind then
                            index[thumbKind .. "_" .. thumbSlot .. "_" .. thumbDrawable] = price
                        end
                    end
                end
            end
        end
    end
    return index
end
Admin.ShopPriceIndex = shopPriceIndex

---------------------------------------------------------------------------
-- Server state, prices and patches
---------------------------------------------------------------------------

-- Resolves an await result. Preserved from the original: when the await fails,
-- the result is the Citizen.Await function value (truthy), not false.
local function resultAfterAwait(ok, readyFlag)
    if not ok then
        return Citizen.Await
    end
    return readyFlag == true
end

local function onAdminState(data)
    if type(data) ~= "table" then
        return
    end

    local previousPrices = nil
    if Admin.state then
        previousPrices = Admin.state.prices
    end

    local prices = data.prices
    if data.pricesOmitted then
        if type(previousPrices) == "table" and next(previousPrices) then
            prices = previousPrices
        end
    elseif type(prices) ~= "table" then
        prices = {}
    end
    if type(prices) ~= "table" then
        prices = {}
    end

    Admin.state = {
        blacklist = data.blacklist or {},
        shops = data.shops or {},
        jobs = data.jobs or {},
        prices = prices,
        disabledPeds = data.disabledPeds or {},
        priceShopIds = data.priceShopIds,
    }
    Admin._rulesReady = true

    if not data.pricesOmitted and type(data.prices) == "table" then
        Admin._pricesReady = true
        Admin._fullReady = true
    end

    resetRuleCache()
    rebuildFlags()

    if Admin.open then
        sendNui("opc:admin:setRules", Admin.state)
    end

    local waiter = Admin._rulesWaiter
    if waiter then
        Admin._rulesWaiter = nil
        waiter:resolve(true)
    end
end

local function onAdminPrices(data)
    if type(data) ~= "table" then
        data = {}
    end
    if not Admin.state then
        Admin.state = {
            blacklist = {},
            shops = {},
            jobs = {},
            prices = {},
            disabledPeds = {},
        }
    end
    Admin.state.prices = data
    Admin._pricesReady = true

    rebuildFlags()

    if Admin.open then
        sendNui("opc:admin:setRules", Admin.state)
    end

    local waiter = Admin._pricesWaiter
    if waiter then
        Admin._pricesWaiter = nil
        waiter:resolve(true)
    end
end

local function onAdminPatch(patch)
    if type(patch) ~= "table" then
        return
    end

    if patch.kind == "rule" then
        if type(patch.hash) == "string" and patch.hash ~= "" then
            local hash = patch.hash

            if patch.blacklist == true then
                Admin.state.blacklist[hash] = true
            else
                Admin.state.blacklist[hash] = nil
            end

            if type(patch.shops) == "table" then
                if next(patch.shops) then
                    Admin.state.shops[hash] = patch.shops
                end
            else
                Admin.state.shops[hash] = nil
            end

            if type(patch.jobs) == "table" then
                if #patch.jobs > 0 then
                    Admin.state.jobs[hash] = patch.jobs
                end
            else
                Admin.state.jobs[hash] = nil
            end

            if type(patch.prices) == "table" then
                if next(patch.prices) then
                    Admin.state.prices[hash] = patch.prices
                    Admin._pricesReady = true
                end
            else
                Admin.state.prices[hash] = nil
            end

            rebuildFlags()
        end
    elseif patch.kind == "ped" then
        if type(patch.pedId) == "string" and patch.pedId ~= "" then
            if patch.disabled == true then
                Admin.state.disabledPeds[patch.pedId] = true
            else
                Admin.state.disabledPeds[patch.pedId] = nil
            end
        end
    else
        return
    end

    if Admin.open then
        sendNui("opc:admin:setRules", Admin.state)
    end
end

RegisterNetEvent("opc:client:admin:state", onAdminState)
RegisterNetEvent("opc:client:admin:prices", onAdminPrices)
RegisterNetEvent("opc:client:admin:patch", onAdminPatch)

---------------------------------------------------------------------------
-- Waiting for the server rule and price payloads
---------------------------------------------------------------------------

local function ensureRules()
    if Admin._rulesReady then
        return true
    end
    if Admin._rulesWaiter then
        local ok = pcall(Citizen.Await, Admin._rulesWaiter)
        return resultAfterAwait(ok, Admin._rulesReady)
    end

    local waiter = promise.new()
    Admin._rulesWaiter = waiter
    TriggerServerEvent("opc:server:admin:request")
    SetTimeout(15000, function()
        if Admin._rulesWaiter == waiter then
            Admin._rulesWaiter = nil
            waiter:resolve(false)
        end
    end)

    local ok = pcall(Citizen.Await, waiter)
    return resultAfterAwait(ok, Admin._rulesReady)
end
Admin.EnsureRules = ensureRules

local function ensurePrices(shopId)
    if Admin._pricesReady then
        return true
    end
    if shopId and not Admin.ShopHasPriceOverrides(shopId) then
        return true
    end
    if not flags.hasPrices then
        Admin._pricesReady = true
        return true
    end
    if Admin._pricesWaiter then
        local ok = pcall(Citizen.Await, Admin._pricesWaiter)
        return resultAfterAwait(ok, Admin._pricesReady)
    end

    local waiter = promise.new()
    Admin._pricesWaiter = waiter
    TriggerServerEvent("opc:server:admin:requestPrices")
    SetTimeout(20000, function()
        if Admin._pricesWaiter == waiter then
            Admin._pricesWaiter = nil
            Admin._pricesReady = true
            waiter:resolve(false)
        end
    end)

    local ok = pcall(Citizen.Await, waiter)
    return resultAfterAwait(ok, Admin._pricesReady)
end
Admin.EnsurePrices = ensurePrices

local function ensureFullRules()
    if Admin._fullReady and Admin._pricesReady then
        return true
    end
    if Admin._rulesWaiter then
        pcall(Citizen.Await, Admin._rulesWaiter)
    end

    local waiter = promise.new()
    Admin._rulesWaiter = waiter
    TriggerServerEvent("opc:server:admin:requestFull")
    SetTimeout(20000, function()
        if Admin._rulesWaiter == waiter then
            Admin._rulesWaiter = nil
            waiter:resolve(false)
        end
    end)

    pcall(Citizen.Await, waiter)
    return Admin._fullReady == true
end
Admin.EnsureFullRules = ensureFullRules

---------------------------------------------------------------------------
-- Rule hashes and filtering
---------------------------------------------------------------------------

local function ruleHash(gender, kind, slot, drawable)
    if drawable == nil or drawable < 0 then
        return nil
    end

    local ped = PlayerPedId()
    if ped ~= ruleHashPed then
        resetRuleCache()
        ruleHashPed = ped
    end

    local genderKey = gender or "male"
    local kindKey = kind or ""
    local key = string.format("%s|%s|%s|%s", genderKey, kindKey, tostring(slot), tostring(drawable))

    local cached = ruleHashCache[key]
    if cached ~= nil then
        return cached or nil
    end

    local hash = OPC.Engine.StableKey(ped, gender, kind, slot, drawable)
    ruleHashCache[key] = hash or false
    return hash
end
Admin.RuleHash = ruleHash

local function filterByHash(hash, shopId)
    if not hash then
        return true
    end
    if not flags.needsFilter then
        return true
    end

    local state = Admin.state

    if flags.hasBlacklist and state.blacklist[hash] then
        return false
    end

    if shopId and flags.hasShops then
        local shopEntry = state.shops[hash]
        if shopEntry and next(shopEntry) then
            if not shopEntry[tostring(shopId)] then
                return false
            end
        end
    end

    if flags.hasJobs then
        local jobs = state.jobs[hash]
        if jobs and #jobs > 0 then
            local job, grade = OPC.Framework.GetJob()
            local playerGrade = tonumber(grade) or 0
            for _, rule in ipairs(jobs) do
                if rule.job == job then
                    local minGrade = tonumber(rule.grade) or 0
                    if playerGrade >= minGrade then
                        return true
                    end
                end
            end
            return false
        end
    end

    return true
end
Admin.FilterByHash = filterByHash

local function priceOverrideByHash(hash, shopId)
    if not hash or not shopId or not flags.hasPrices then
        return nil
    end
    local byShop = Admin.state.prices and Admin.state.prices[hash]
    if not byShop then
        return nil
    end
    local price = byShop[tostring(shopId)]
    if price == nil then
        return nil
    end
    return tonumber(price)
end
Admin.PriceOverrideByHash = priceOverrideByHash

local function filter(kind, slot, drawable, shopId)
    if drawable == nil or drawable < 0 then
        return true
    end
    if not flags.needsFilter then
        return true
    end
    local gender = OPC.Util.GetPedGender(PlayerPedId())
    local hash = Admin.RuleHash(gender, kind, slot, drawable)
    return Admin.FilterByHash(hash, shopId)
end
Admin.Filter = filter

local function priceOverride(kind, slot, drawable, shopId)
    if not shopId or drawable == nil or drawable < 0 then
        return nil
    end
    if not Admin.ShopHasPriceOverrides(shopId) then
        return nil
    end
    local gender = OPC.Util.GetPedGender(PlayerPedId())
    local hash = Admin.RuleHash(gender, kind, slot, drawable)
    return Admin.PriceOverrideByHash(hash, shopId)
end
Admin.PriceOverride = priceOverride

rebuildFlags()

---------------------------------------------------------------------------
-- Catalogue builders
---------------------------------------------------------------------------

local function countDrawables(ped, kind, index)
    if kind == "prop" then
        return GetNumberOfPedPropDrawableVariations(ped, index)
    end
    return GetNumberOfPedDrawableVariations(ped, index)
end

local function countTextures(ped, kind, index, drawable)
    if kind == "prop" then
        return GetNumberOfPedPropTextureVariations(ped, index, drawable)
    end
    return GetNumberOfPedTextureVariations(ped, index, drawable)
end

-- Spawns a hidden ped of the given gender and lists every clothing and hair
-- entry it has, with its stable key and thumbnail key.
local function buildItemCatalog(gender)
    local modelName = "mp_m_freemode_01"
    if gender == "female" then
        modelName = "mp_f_freemode_01"
    end

    local modelHash = OPC.Util.LoadModel(modelName)
    if not modelHash then
        return {}
    end

    local ped = CreatePed(4, modelHash, 0.0, 0.0, -250.0, 0.0, false, false)
    SetEntityVisible(ped, false, false)
    SetEntityCollision(ped, false, false)
    FreezeEntityPosition(ped, true)
    SetPedDefaultComponentVariation(ped)
    Wait(0)

    local entries = {}
    local categories = Config.Categories or {}
    for _, category in ipairs(categories) do
        if category.module == "clothing" then
            local kind = category.kind
            if kind == "component" or kind == "prop" then
                local index = category.index
                local count = countDrawables(ped, kind, index)
                for drawable = 0, count - 1 do
                    local gameHash = nil
                    if kind == "component" then
                        gameHash = GetHashNameForComponent(ped, index, drawable, 0)
                    end
                    if not gameHash then
                        gameHash = GetHashNameForProp(ped, index, drawable, 0)
                    end

                    local stableKey = OPC.Engine.StableKey(ped, gender, kind, index, drawable)
                    local textures = countTextures(ped, kind, index, drawable)

                    entries[#entries + 1] = {
                        slot = kind .. "_" .. index,
                        kind = kind,
                        index = index,
                        drawable = drawable,
                        textures = textures,
                        hash = stableKey,
                        thumb = OPC.ThumbMap.ResolveKey(gender, kind, index, drawable, gameHash),
                    }
                end
            end
        elseif category.kind == "hair" then
            local index = category.index
            local count = GetNumberOfPedDrawableVariations(ped, index)
            for drawable = 0, count - 1 do
                local gameHash = GetHashNameForComponent(ped, index, drawable, 0)
                local stableKey = OPC.Engine.StableKey(ped, gender, "component", index, drawable)
                local textures = GetNumberOfPedTextureVariations(ped, index, drawable)

                entries[#entries + 1] = {
                    slot = "component_" .. index,
                    kind = "component",
                    index = index,
                    drawable = drawable,
                    textures = textures,
                    hash = stableKey,
                    thumb = OPC.ThumbMap.ResolveKey(gender, "component", index, drawable, gameHash),
                }
            end
        end
    end

    DeletePed(ped)
    SetModelAsNoLongerNeeded(modelHash)
    return entries
end

local function buildItems()
    if Admin.items then
        return Admin.items
    end
    local items = {}
    items.male = buildItemCatalog("male")
    items.female = buildItemCatalog("female")
    Admin.items = items
    return items
end

-- Preserved from the original: the template label falls back to the template id.
local function templateLabelFor(templateId)
    if not templateId or templateId == "" then
        return nil
    end

    local templates = Config.ShopTemplates or {}
    local template = templates[templateId]
    if template then
        local label = template.label
        if label then
            return label
        end
    end

    local labels = nil
    if OPC.ShopTemplateLabels then
        labels = OPC.ShopTemplateLabels[templateId]
    end
    if labels then
        return labels
    end
    return templateId
end

local function buildShopList()
    local list = {}
    local shops = OPC.GetAllShops() or {}
    for id, shop in pairs(shops) do
        local shopType = shop.type
        if shopType == "clothing" or shopType == "barber" then
            if OPC.PersistedShopIds and OPC.PersistedShopIds[id] then
                local template = shop.template or id
                list[#list + 1] = {
                    id = id,
                    label = shop.label or id,
                    type = shopType,
                    template = template,
                    templateLabel = templateLabelFor(template),
                }
            end
        end
    end

    table.sort(list, function(a, b)
        local aKey = a.templateLabel or a.label
        local bKey = b.templateLabel or b.label
        if aKey ~= bKey then
            return aKey < bKey
        end
        return a.label < b.label
    end)
    return list
end

local function buildShopPrices()
    local prices = {}
    local shops = OPC.GetAllShops() or {}
    for id, shop in pairs(shops) do
        if OPC.PersistedShopIds and OPC.PersistedShopIds[id] then
            if shop.type == "clothing" then
                prices[id] = OPC.ResolvePrice(shop, { id = "clothing", module = "clothing" })
            elseif shop.type == "barber" then
                prices[id] = OPC.ResolvePrice(shop, { id = "hair", module = "barber" })
            end
        end
    end
    return prices
end

---------------------------------------------------------------------------
-- Opening and closing the admin gallery
---------------------------------------------------------------------------

-- Preserved from the original: the value is compared against "string" itself,
-- so only the literal string "string" survives and every other value becomes nil.
-- This looks unintended; see the notes with this file.
local function tabNameFrom(value)
    local name = value or type(value)
    if "string" ~= name or value == "" or not value then
        return nil
    end
    return name
end

local function fetchAdminPayloads()
    local shops, peds, lockers = {}, {}, {}
    if lib and lib.callback and lib.callback.await then
        shops = lib.callback.await("opc:cb:shopAdminPayload", false) or {}
        peds = lib.callback.await("opc:cb:customPedAdminPayload", false) or {}
        lockers = lib.callback.await("opc:cb:lockerAdminPayload", false) or {
            lockers = {},
            resolved = {},
            outfitsByLocker = {},
            blipPresets = {},
        }
    end
    return shops, peds, lockers
end

local function openAdmin(restore, tabArg)
    if Admin.open then
        return
    end

    Admin.open = true
    Admin.items = nil

    if OPC.ShopsAdmin then
        OPC.ShopsAdmin.open = true
    end
    if OPC.JobLockersAdmin then
        OPC.JobLockersAdmin.open = true
    end
    if OPC.Menu and OPC.Menu.PushLocale then
        OPC.Menu.PushLocale()
    end

    Admin.EnsureFullRules()

    local tab = tabNameFrom(tabArg)

    if Admin.hydrated and not restore then
        local shops, peds, lockers = fetchAdminPayloads()

        local payload = { visible = true }
        if tab then
            payload.tab = tab
        end
        sendNui(OPC.NUI.SetAdminVisible, payload)
        sendNui(OPC.NUI.UpdateAdmin, shops)
        sendNui("opc:admin:setRules", Admin.state)
        if next(peds) then
            sendNui("opc:admin:setPeds", peds)
        end
        sendNui("opc:clothing:updateAdminLockers", lockers)
    else
        local shops, peds, lockers = fetchAdminPayloads()

        local extra = {
            admin = true,
            thumbnailBase = OPC.ThumbnailBaseUrl(),
            thumbnailLocalBase = OPC.ThumbnailLocalBaseUrl(),
            localThumbKeys = OPC.ThumbMap.LocalKeysList(),
            shops = buildShopList(),
            shopPrices = buildShopPrices(),
            items = buildItems(),
            rules = Admin.state,
            restore = restore,
        }

        sendNui(OPC.NUI.OpenAdmin, {
            tab = tab or "items",
            items = extra,
            shops = shops,
            lockers = lockers,
            peds = peds,
        })
        Admin.hydrated = true
    end

    SetNuiFocus(true, true)
end
Admin.Open = openAdmin

-- Called after a reshoot finishes. Waits briefly for the thumbnail, then reopens the gallery.
local function onReshootComplete(ready, thumbKey)
    local pending = Admin.pendingRestore
    if not pending then
        return
    end
    Admin.pendingRestore = nil

    if ready and thumbKey then
        if OPC.ThumbMap and OPC.ThumbMap.RegisterLocalKey then
            OPC.ThumbMap.RegisterLocalKey(thumbKey)
        end

        local deadline = GetGameTimer() + 1500
        while true do
            if OPC.ThumbInline and OPC.ThumbInline[thumbKey] then
                break
            end
            if not (deadline > GetGameTimer()) then
                break
            end
            Wait(50)
        end

        local bust = GetGameTimer()
        pending.thumbRefresh = bust
        pending.thumbKey = thumbKey

        local inline = nil
        if OPC.ThumbInline and OPC.ThumbInline[thumbKey] then
            inline = OPC.ThumbInline[thumbKey]
        end
        pending.thumbDataUrl = inline

        OPC.ThumbCacheBust = OPC.ThumbCacheBust or {}
        OPC.ThumbCacheBust[thumbKey] = bust

        SendNUIMessage({
            action = OPC.NUI.UpdateGalleryThumb,
            data = {
                key = thumbKey,
                bust = bust,
                dataUrl = pending.thumbDataUrl,
            },
        })
        TriggerServerEvent("opc:server:reloadThumbStore")
    end

    CreateThread(function()
        Wait(500)
        Admin.Open(pending)
    end)
end
Admin.OnReshootComplete = onReshootComplete

local function closeAdmin()
    if not Admin.open then
        return
    end

    Admin.open = false
    if OPC.ShopsAdmin then
        OPC.ShopsAdmin.open = false
    end
    if OPC.JobLockersAdmin then
        OPC.JobLockersAdmin.open = false
    end

    SetNuiFocus(false, false)
    sendNui(OPC.NUI.SetAdminVisible, { visible = false })
end
Admin.Close = closeAdmin

---------------------------------------------------------------------------
-- NUI callbacks
---------------------------------------------------------------------------

RegisterNUICallback("opc:clothing:closeGallery", function(_, cb)
    Admin.Close()
    cb({ ok = true })
end)

RegisterNUICallback("opc:admin:close", function(_, cb)
    Admin.Close()
    cb({ ok = true })
end)

RegisterNUICallback("opc:admin:setRule", function(data, cb)
    if type(data) == "table" and type(data.hash) == "string" then
        local hash = data.hash
        local state = Admin.state

        if data.blacklist == true then
            state.blacklist[hash] = true
        else
            state.blacklist[hash] = nil
        end

        if type(data.shops) == "table" then
            if #data.shops > 0 then
                local shopSet = {}
                for _, shopId in ipairs(data.shops) do
                    shopSet[tostring(shopId)] = true
                end
                state.shops[hash] = shopSet
            end
        else
            state.shops[hash] = nil
        end

        if type(data.jobs) == "table" then
            if #data.jobs > 0 then
                state.jobs[hash] = data.jobs
            end
        else
            state.jobs[hash] = nil
        end

        if type(data.prices) == "table" then
            if #data.prices > 0 then
                local priceMap = {}
                for _, entry in ipairs(data.prices) do
                    if type(entry) == "table" and type(entry.shop) == "string" then
                        local price = tonumber(entry.price)
                        if price ~= nil and price >= 0 then
                            priceMap[entry.shop] = math.floor(price)
                        end
                    end
                end
                state.prices[hash] = priceMap
            end
        else
            state.prices[hash] = nil
        end

        TriggerServerEvent("opc:server:admin:setRule", data)
    end

    cb({ ok = true })
end)

RegisterNUICallback("opc:admin:setPedDisabled", function(data, cb)
    if type(data) == "table" and type(data.pedId) == "string" then
        TriggerServerEvent("opc:server:admin:setPedDisabled", data)
    end
    cb({ ok = true })
end)

RegisterNUICallback("opc:admin:reshoot", function(data, cb)
    if type(data) == "table" then
        Admin.pendingRestore = data.uiState
        Admin.Close()
        TriggerServerEvent("opc:server:admin:reshoot", {
            gender = data.gender,
            kind = data.kind,
            index = data.index,
            drawable = data.drawable,
        })
    end
    cb({ ok = true })
end)

---------------------------------------------------------------------------
-- Net events, loops and exports
---------------------------------------------------------------------------

RegisterNetEvent("opc:client:admin:open", function(arg)
    Admin.Open(nil, tabNameFrom(arg))
end)

RegisterNetEvent("opc:client:admin:reshoot", function(arg)
    if OPC.Thumbnails and OPC.Thumbnails.GenerateOne then
        OPC.Thumbnails.GenerateOne(arg)
    end
end)

CreateThread(function()
    while true do
        if Admin.open then
            if IsControlJustReleased(0, 322) then
                Admin.Close()
            end
            Wait(0)
        else
            Wait(250)
        end
    end
end)

AddEventHandler("onResourceStop", function(resourceName)
    if resourceName == GetCurrentResourceName() then
        if Admin.open then
            SetNuiFocus(false, false)
        end
    end
end)

exports("OpenAdminMenu", function()
    Admin.Open()
end)

exports("OpenThumbnailGallery", function()
    Admin.Open()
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
