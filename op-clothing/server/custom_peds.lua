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

-- Custom ped catalog: data/custom_peds.json, per-player permission, and the context sent to clients.

OPC = OPC or {}
OPC.CustomPeds = OPC.CustomPeds or {}

local CustomPeds = OPC.CustomPeds
local DB = OPC.DB
local CATALOG_PATH = 'data/custom_peds.json'
local DEFAULT_IMAGE_BASE = 'https://docs.fivem.net/peds/%s.webp'
local ALL_PEDS_GRANT = '*'

local catalog = nil

local function loadCatalog()
    if catalog then
        return catalog
    end
    local raw = OPC.Store.read(CATALOG_PATH) or {}
    catalog = {
        categories = type(raw.categories) == 'table' and raw.categories or {},
        peds = type(raw.peds) == 'table' and raw.peds or {},
    }
    CustomPeds.BuildHashMap(catalog.peds)
    return catalog
end

local function disabledSet()
    local set = {}
    local state = OPC.AdminRules and OPC.AdminRules.Load()
    for pedId in pairs(state and state.disabledPeds or {}) do
        set[pedId] = true
    end
    return set
end

local function imageBase()
    local custom = Config.CustomPeds or {}
    return custom.ImageBase or DEFAULT_IMAGE_BASE
end

local function hasCustomPedAccess(source)
    local custom = Config.CustomPeds or {}
    if custom.Enabled == false then
        return false
    end
    if custom.AllowAce and IsPlayerAceAllowed(source, custom.AllowAce) then
        return true
    end
    local owner = Fr.GetIdentifier(source)
    return owner ~= nil and DB.hasPedPermission(owner, ALL_PEDS_GRANT)
end

Fr.RegisterServerCallback(OPC.CB.GetCustomPedContext, function(source, requestAllowCustom)
    local allowed = requestAllowCustom ~= false and hasCustomPedAccess(source)
    if not allowed then
        return { allowCustomPed = false, imageBase = imageBase() }
    end
    local data = loadCatalog()
    return {
        allowCustomPed = true,
        catalog = CustomPeds.FilterCatalog(data, disabledSet()),
        imageBase = imageBase(),
    }
end)

Fr.RegisterServerCallback(OPC.CB.CustomPedAdminPayload, function(source)
    if not OPC.IsAdmin(source) then
        return nil
    end
    local data = loadCatalog()
    return {
        catalog = { categories = data.categories, peds = data.peds },
        disabled = disabledSet(),
        imageBase = imageBase(),
    }
end)

-- /allowcustomped <serverId> [off]. Grants or revokes custom ped access for a player.
local function registerAllowCommand()
    local custom = Config.CustomPeds or {}
    if not custom.AllowCommand then
        return
    end
    RegisterCommand(custom.AllowCommand, function(src, args)
        if src ~= 0 and not (custom.AllowAce and IsPlayerAceAllowed(src, custom.AllowAce)) then
            return
        end
        local target = tonumber(args[1])
        if not target or not GetPlayerName(target) then
            print('^1usage: /' .. custom.AllowCommand .. ' <serverId> [off]^7')
            return
        end
        local owner = Fr.GetIdentifier(target)
        if not owner then
            return
        end
        if args[2] == 'off' then
            DB.revokePedPermission(owner, ALL_PEDS_GRANT)
        else
            DB.grantPedPermission(owner, ALL_PEDS_GRANT)
        end
    end, false)
end

CreateThread(function()
    loadCatalog()
    registerAllowCommand()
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
