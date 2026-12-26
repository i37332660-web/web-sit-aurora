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

-- Item rules (blacklist, shop/job restrictions, price overrides) and disabled custom peds.
-- Reads are open to every player, since the client needs the rules to filter what is shown.
-- Writes are limited to OPC.IsAdmin.

OPC = OPC or {}
OPC.Admin = OPC.Admin or {}

local AdminRules = {}
OPC.AdminRules = AdminRules

local ITEMS_PATH = 'data/admin_items.json'
local cached = nil

local function asSet(value)
    local set = {}
    if type(value) ~= 'table' then
        return set
    end
    for key, entry in pairs(value) do
        if type(key) == 'number' then
            set[tostring(entry)] = true
        elseif entry ~= nil and entry ~= false then
            set[tostring(key)] = true
        end
    end
    return set
end

local function asMap(value)
    local map = {}
    if type(value) ~= 'table' then
        return map
    end
    for key, entry in pairs(value) do
        if type(key) == 'string' then
            map[key] = entry
        end
    end
    return map
end

function AdminRules.Load()
    if cached then
        return cached
    end
    local data = OPC.Store.read(ITEMS_PATH) or {}
    cached = {
        blacklist = asSet(data.blacklist),
        shops = asMap(data.shops),
        jobs = asMap(data.jobs),
        prices = asMap(data.prices),
        disabledPeds = asSet(data.disabledPeds),
    }
    return cached
end

local function persist()
    local state = AdminRules.Load()
    OPC.Store.write(ITEMS_PATH, {
        blacklist = state.blacklist,
        shops = state.shops,
        jobs = state.jobs,
        prices = state.prices,
        disabledPeds = state.disabledPeds,
    })
end

local function priceShopIds(prices)
    local ids = {}
    for _, byShop in pairs(prices) do
        if type(byShop) == 'table' then
            for shopId in pairs(byShop) do
                ids[#ids + 1] = tostring(shopId)
            end
        end
    end
    return ids
end

local function stateFor(includePrices)
    local state = AdminRules.Load()
    local payload = {
        blacklist = state.blacklist,
        shops = state.shops,
        jobs = state.jobs,
        disabledPeds = state.disabledPeds,
    }
    if includePrices then
        payload.prices = state.prices
    else
        payload.pricesOmitted = true
        payload.priceShopIds = priceShopIds(state.prices)
    end
    return payload
end

local function isAdmin(source)
    return OPC.IsAdmin(source) == true
end

local function isHash(value)
    return type(value) == 'string' and value ~= '' and #value <= 32
end

RegisterNetEvent('opc:server:admin:request', function()
    TriggerClientEvent('opc:client:admin:state', source, stateFor(false))
end)

RegisterNetEvent('opc:server:admin:requestFull', function()
    TriggerClientEvent('opc:client:admin:state', source, stateFor(true))
end)

RegisterNetEvent('opc:server:admin:requestPrices', function()
    TriggerClientEvent('opc:client:admin:prices', source, AdminRules.Load().prices)
end)

RegisterNetEvent('opc:server:admin:setRule', function(data)
    if not isAdmin(source) or type(data) ~= 'table' or not isHash(data.hash) then
        return
    end
    local hash = data.hash
    local state = AdminRules.Load()

    state.blacklist[hash] = data.blacklist == true and true or nil

    local shopSet = nil
    if type(data.shops) == 'table' and #data.shops > 0 then
        shopSet = asSet(data.shops)
    end
    state.shops[hash] = shopSet

    local jobs = nil
    if type(data.jobs) == 'table' and #data.jobs > 0 then
        jobs = data.jobs
    end
    state.jobs[hash] = jobs

    local priceMap = nil
    if type(data.prices) == 'table' and #data.prices > 0 then
        priceMap = {}
        for _, entry in ipairs(data.prices) do
            if type(entry) == 'table' and type(entry.shop) == 'string' then
                local price = tonumber(entry.price)
                if price and price >= 0 then
                    priceMap[entry.shop] = math.floor(price)
                end
            end
        end
    end
    state.prices[hash] = priceMap

    persist()
    TriggerClientEvent('opc:client:admin:patch', -1, {
        kind = 'rule',
        hash = hash,
        blacklist = state.blacklist[hash] == true,
        shops = state.shops[hash],
        jobs = state.jobs[hash],
        prices = state.prices[hash],
    })
end)

RegisterNetEvent('opc:server:admin:setPedDisabled', function(data)
    if not isAdmin(source) or type(data) ~= 'table' or type(data.pedId) ~= 'string' or data.pedId == '' then
        return
    end
    local state = AdminRules.Load()
    local disabled = data.disabled == true
    state.disabledPeds[data.pedId] = disabled and true or nil
    persist()
    TriggerClientEvent('opc:client:admin:patch', -1, {
        kind = 'ped',
        pedId = data.pedId,
        disabled = disabled,
    })
end)

RegisterNetEvent('opc:server:admin:reshoot', function(data)
    if not isAdmin(source) or type(data) ~= 'table' then
        return
    end
    TriggerClientEvent('opc:client:admin:reshoot', source, {
        gender = data.gender,
        kind = data.kind,
        index = data.index,
        drawable = data.drawable,
    })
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
