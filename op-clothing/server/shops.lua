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

-- Shop store: shops and templates saved in data/shops_store.json, resolved for the client.

OPC = OPC or {}
OPC.Shops = OPC.Shops or {}

local Shops = OPC.Shops
local Registry = OPC.ShopsRegistry
local STORE_PATH = 'data/shops_store.json'

local logoBust = os.time()
local cachedStore = nil

local function emptyStore()
    return { shops = {}, templates = {} }
end

function Shops.LoadStore()
    if cachedStore then
        return cachedStore
    end
    local store = OPC.Store.read(STORE_PATH) or emptyStore()
    store.shops = type(store.shops) == 'table' and store.shops or {}
    store.templates = type(store.templates) == 'table' and store.templates or {}
    cachedStore = store
    return store
end

function Shops.SaveStore()
    local store = Shops.LoadStore()
    return OPC.Store.write(STORE_PATH, store)
end

function Shops.BumpLogo()
    logoBust = os.time()
end

local function logoBustValue()
    return logoBust
end

-- Resolves a shop by id from the store, then from Config.Shops as a fallback.
-- Returns the resolved shop (vector coords) or nil.
function Shops.Resolve(id)
    if id == nil then
        return nil
    end
    local key = tostring(id)
    local store = Shops.LoadStore()
    local raw = store.shops[key]
    if raw then
        local template = (Config.ShopTemplates or {})[raw.template] or store.templates[raw.template]
        return Registry.ResolveShop(key, raw, template)
    end
    local configured = (Config.Shops or {})[id] or (Config.Shops or {})[key]
    if type(configured) == 'table' then
        return Registry.ResolveShop(key, configured, nil)
    end
    return nil
end

-- Mirrors the client canAccess rule (client/shops.lua). Returns true when the player may use the shop.
function Shops.CanAccess(source, shop)
    if not (Config.RestrictionsEnabled and shop and shop.restrictions) then
        return true
    end

    local restrictions = shop.restrictions
    if restrictions.jobs then
        local job, grade = Fr.GetJob(source)
        local required = job and restrictions.jobs[job]
        if required ~= nil and (tonumber(grade) or 0) >= (tonumber(required) or 0) then
            return true
        end
        if not restrictions.gangs then
            return false
        end
    end

    if restrictions.gangs then
        local gang = Fr.GetGang(source)
        return gang ~= nil and restrictions.gangs[gang] ~= nil and restrictions.gangs[gang] ~= false
    end

    return true
end

-- Converts a resolved shop to plain tables so it can be sent to clients.
local function plainCoords(value)
    if type(value) == 'vector4' then
        return { x = value.x + 0.0, y = value.y + 0.0, z = value.z + 0.0, w = value.w + 0.0 }
    end
    return value
end

local function plainShop(shop)
    local out = {}
    for key, value in pairs(shop) do
        out[key] = value
    end
    out.coords = plainCoords(shop.coords)
    out.fittingRoom = plainCoords(shop.fittingRoom)
    return out
end

-- Builds the sync payload used by the client registry and admin UI.
function Shops.BuildSync()
    local store = Shops.LoadStore()
    local shops = {}
    for id in pairs(store.shops) do
        local resolved = Shops.Resolve(id)
        if resolved then
            shops[id] = plainShop(resolved)
        end
    end
    for id in pairs((Config.Shops or {})) do
        local key = tostring(id)
        if not shops[key] then
            local resolved = Shops.Resolve(key)
            if resolved then
                shops[key] = plainShop(resolved)
            end
        end
    end

    local templates = {}
    for name, template in pairs(Config.ShopTemplates or {}) do
        templates[name] = template
    end
    for name, template in pairs(store.templates) do
        templates[name] = template
    end

    return {
        shops = shops,
        templates = templates,
        store = { shops = store.shops, templates = store.templates },
        logoBust = logoBust,
    }
end

function Shops.Broadcast()
    TriggerClientEvent('opc:client:shops:sync', -1, Shops.BuildSync())
end

RegisterNetEvent('opc:server:shops:requestSync', function()
    TriggerClientEvent('opc:client:shops:sync', source, Shops.BuildSync())
end)

-- Shape read by the admin UI (web/build): raw shop entries, templates, resolved shops,
-- the category list used for allowed categories, blip presets and logo cache busters.
function Shops.BuildAdminPayload()
    local store = Shops.LoadStore()
    local sync = Shops.BuildSync()

    local templates = {}
    for name, template in pairs(Config.ShopTemplates or {}) do
        local copy = {}
        for key, value in pairs(template) do
            copy[key] = value
        end
        copy.id = name
        copy.builtin = true
        templates[name] = copy
    end

    local customTemplates = {}
    for name, template in pairs(store.templates) do
        local copy = {}
        for key, value in pairs(template) do
            copy[key] = value
        end
        copy.id = name
        copy.builtin = false
        customTemplates[name] = copy
    end

    local categories = {}
    for _, category in ipairs(Config.Categories or {}) do
        categories[#categories + 1] = category
    end
    table.sort(categories, function(a, b)
        return (a.order or 0) < (b.order or 0)
    end)

    local bustMap = {}
    for id in pairs(store.shops) do
        bustMap[id] = logoBustValue()
    end

    return {
        shops = store.shops,
        templates = templates,
        customTemplates = customTemplates,
        resolved = sync.shops,
        categoryIds = categories,
        blipPresets = (Config.ShopAdmin or {}).BlipPresets or {},
        logoBase = 'nui://' .. OPC.RESOURCE_NAME .. '/web/logos/',
        logoBust = bustMap,
    }
end

Fr.RegisterServerCallback('opc:cb:shopAdminPayload', function(source)
    if not OPC.IsAdmin(source) then
        return {}
    end
    return Shops.BuildAdminPayload()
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
