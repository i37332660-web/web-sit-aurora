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

-- Core player-facing server logic: saved appearance, personal outfits, shop purchases.

OPC = OPC or {}

local DB = OPC.DB

local OUTFIT_NAME_MAX = 40

local function playerOf(source)
    local src = tonumber(source)
    if not src or src <= 0 then
        return nil
    end
    return src
end

local function ownerOf(source)
    local src = playerOf(source)
    if not src then
        return nil
    end
    return Fr.GetIdentifier(src)
end

-- Validates an appearance table. Returns the validated table, or nil when it is rejected.
local function cleanAppearance(source, appearance)
    if type(appearance) ~= 'table' then
        return nil
    end
    local ok, validated = pcall(OPC.Appearance.Validate, appearance)
    if not ok then
        print(('^1[op-clothing] appearance from %s rejected: %s^7'):format(tostring(source), tostring(validated)))
        return nil
    end
    if type(validated) ~= 'table' then
        return nil
    end
    return validated
end

local function cleanOutfitName(value)
    local name = tostring(value or 'Outfit')
    name = name:gsub('^%s+', ''):gsub('%s+$', '')
    if name == '' then
        name = 'Outfit'
    end
    return name:sub(1, OUTFIT_NAME_MAX)
end

local function saveAppearanceFor(source, appearance)
    local owner = ownerOf(source)
    local clean = cleanAppearance(source, appearance)
    if not owner or not clean then
        return false
    end
    return DB.saveSkin(owner, clean)
end

local function outfitList(source)
    local owner = ownerOf(source)
    if not owner then
        return {}
    end
    return DB.listOutfits(owner)
end

local function saveOutfitFor(source, name, appearance)
    local owner = ownerOf(source)
    local clean = cleanAppearance(source, appearance)
    if not owner or not clean then
        return { success = false, message = 'invalid' }
    end
    DB.insertOutfit(owner, cleanOutfitName(name), clean)
    return { success = true, outfits = outfitList(source) }
end

-- ---------------------------------------------------------------------------
-- Appearance events
-- ---------------------------------------------------------------------------

RegisterNetEvent(OPC.NET.SaveAppearance, function(appearance)
    saveAppearanceFor(source, appearance)
end)

RegisterNetEvent('opc:server:characterCreated', function(appearance)
    if saveAppearanceFor(source, appearance) then
        print(('^2[op-clothing] character appearance saved for %s^7'):format(tostring(source)))
    end
end)

RegisterNetEvent('opc:server:surgeonDone', function(appearance)
    saveAppearanceFor(source, appearance)
end)

RegisterNetEvent(OPC.NET.SaveOutfit, function(data)
    if type(data) ~= 'table' then
        return
    end
    saveOutfitFor(source, data.name, data.appearance)
end)

RegisterNetEvent(OPC.NET.DeleteOutfit, function(id)
    local owner = ownerOf(source)
    local outfitId = tonumber(id)
    if owner and outfitId then
        DB.deleteOutfit(owner, outfitId)
    end
end)

-- ---------------------------------------------------------------------------
-- Callbacks used by the client
-- ---------------------------------------------------------------------------

Fr.RegisterServerCallback(OPC.CB.GetAppearance, function(source)
    local owner = ownerOf(source)
    if not owner then
        return nil
    end
    return DB.loadSkin(owner)
end)

Fr.RegisterServerCallback(OPC.CB.GetOutfits, function(source)
    return outfitList(source)
end)

Fr.RegisterServerCallback(OPC.CB.SaveOutfit, function(source, data)
    if type(data) ~= 'table' then
        return { success = false, message = 'invalid' }
    end
    return saveOutfitFor(source, data.name, data.appearance)
end)

Fr.RegisterServerCallback(OPC.CB.CanOpenShop, function(source, shopId)
    local shop = OPC.Shops.Resolve(shopId)
    if not shop then
        return false
    end
    return OPC.Shops.CanAccess(source, shop)
end)

-- Charges for the changed categories and saves the appearance. Price is computed here from the
-- shop's pricing, never taken from the client. Returns { success, price } or { success = false, message }.
Fr.RegisterServerCallback(OPC.CB.Purchase, function(source, data)
    if type(data) ~= 'table' then
        return { success = false, message = 'invalid' }
    end

    local shop = OPC.Shops.Resolve(data.shopId)
    if not shop or not OPC.Shops.CanAccess(source, shop) then
        return { success = false, message = 'no_access' }
    end

    local changed = {}
    if type(data.changed) == 'table' then
        for _, key in ipairs(data.changed) do
            if type(key) == 'string' and key ~= '' then
                changed[#changed + 1] = key
            end
        end
    end

    local total = 0
    for _, key in ipairs(changed) do
        total = total + (OPC.ResolvePrice(shop, key) or 0)
    end

    local account = data.payMethod == 'bank' and 'bank' or OPC.GetPriceAccount(shop)
    if total > 0 then
        if not Fr.HasMoney(source, account, total) then
            return { success = false, message = 'insufficient_funds', price = total }
        end
        if not Fr.RemoveMoney(source, account, total, 'op-clothing purchase') then
            return { success = false, message = 'payment_failed', price = total }
        end
    end

    local saved = saveAppearanceFor(source, data.appearance)
    if not saved then
        if total > 0 then
            Fr.AddMoney(source, account, total, 'op-clothing refund')
        end
        return { success = false, message = 'save_failed', price = total }
    end

    return { success = true, price = total }
end)

-- ---------------------------------------------------------------------------
-- Admin commands. Each one only forwards the request to the client that owns the UI.
-- ---------------------------------------------------------------------------

local function registerAdminCommand(name, handler)
    if type(name) ~= 'string' or name == '' then
        return
    end
    RegisterCommand(name, function(src, args)
        if not OPC.IsAdmin(src) then
            print(('^3[op-clothing] /%s denied for player %s (not in AcePermission or AllowedGroups)^7'):format(name, tostring(src)))
            return
        end
        handler(src, args or {})
    end, false)
end

CreateThread(function()
    local cfg = Config
    registerAdminCommand((cfg.CharacterCreator or {}).Command, function(src)
        TriggerClientEvent('opc:client:openCharacterCreator', src, nil)
    end)

    registerAdminCommand((cfg.ClothingAdmin or {}).Command, function(src)
        TriggerClientEvent('opc:client:admin:open', src, nil)
    end)

    local surgeon = cfg.Surgeon or {}
    if surgeon.Enabled ~= false then
        registerAdminCommand(surgeon.Command, function(src, args)
            local target = tonumber(args[1]) or src
            if target > 0 and GetPlayerName(target) then
                TriggerClientEvent('opc:client:openSurgeon', target, nil)
            end
        end)
    end

    registerAdminCommand((cfg.Thumbnails or {}).Command, function(src, args)
        if args[1] == 'hashmap' then
            TriggerClientEvent('opc:client:runHashMap', src, { gender = args[2] })
        else
            TriggerClientEvent('opc:client:runThumbnails', src, nil)
        end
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
