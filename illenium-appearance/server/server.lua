

local outfitCache = {}
local uniformCache = {}

local function getMoneyForShop(shopType)
    local money = 0
    if shopType == "clothing" then
        money = Config.ClothingCost
    elseif shopType == "barber" then
        money = Config.BarberCost
    elseif shopType == "tattoo" then
        money = Config.TattooCost
    elseif shopType == "surgeon" then
        money = Config.SurgeonCost
    end
    return money
end

local function getOutfitsForPlayer(citizenid)
    outfitCache[citizenid] = {}
    local result = Database.PlayerOutfits.GetAllByCitizenID(citizenid)
    for i = 1, #result, 1 do
        local components = result[i].components and json.decode(result[i].components)
        local props = result[i].props and json.decode(result[i].props)
        
        if (not components or not props) and result[i].skin then
            local legacyData = json.decode(result[i].skin)
            if legacyData then
                components = components or legacyData.components
                props = props or legacyData.props
            end
        end

        outfitCache[citizenid][#outfitCache[citizenid] + 1] = {
            id = result[i].id,
            name = result[i].outfitname,
            model = result[i].model,
            components = components or {},
            props = props or {}
        }
    end
end

local function GenerateUniqueCode()
    local code, exists
    repeat
        code = GenerateNanoID(Config.OutfitCodeLength)
        exists = Database.PlayerOutfitCodes.GetByCode(code)
    until not exists
    return code
end

lib.callback.register("illenium-appearance:server:generateOutfitCode", function(source, outfitID)
    -- only the outfit's owner may mint a share code for it
    local citizenID = Framework.GetPlayerID(source)
    local owned = Database.PlayerOutfits.GetByID(outfitID)
    if not citizenID or not owned or owned.citizenid ~= citizenID then
        return
    end
    local existingOutfitCode = Database.PlayerOutfitCodes.GetByOutfitID(outfitID)
    if not existingOutfitCode then
        local code = GenerateUniqueCode()
        local id = Database.PlayerOutfitCodes.Add(outfitID, code)
        if not id then
            return
        end
        return code
    end
    return existingOutfitCode.code
end)

lib.callback.register("illenium-appearance:server:importOutfitCode", function(source, outfitName, outfitCode)
    local citizenID = Framework.GetPlayerID(source)
    local existingOutfitCode = Database.PlayerOutfitCodes.GetByCode(outfitCode)
    if not existingOutfitCode then
        return nil
    end
    local playerOutfit = Database.PlayerOutfits.GetByID(existingOutfitCode.outfitid)
    if not playerOutfit then
        return
    end
    if playerOutfit.citizenid == citizenID then return end
    if Database.PlayerOutfits.GetByOutfit(outfitName, citizenID) then return end
    local id = Database.PlayerOutfits.Add(citizenID, outfitName, playerOutfit.model, playerOutfit.components, playerOutfit.props)
    if not id then
        return
    end
    if outfitCache[citizenID] == nil then
        getOutfitsForPlayer(citizenID)
    end
    outfitCache[citizenID][#outfitCache[citizenID] + 1] = {
        id = id,
        name = outfitName,
        model = playerOutfit.model,
        components = json.decode(playerOutfit.components),
        props = json.decode(playerOutfit.props)
    }
    return true
end)

lib.callback.register("illenium-appearance:server:getAppearance", function(source, model)
    local citizenID = Framework.GetPlayerID(source)
    return Framework.GetAppearance(citizenID, model)
end)

lib.callback.register("illenium-appearance:server:hasMoney", function(source, shopType)
    local money = getMoneyForShop(shopType)
    if Framework.HasMoney(source, "cash", money) then
        return true, money
    else
        return false, money
    end
end)

-- Server-side tattoo price table: never trust a client-sent cost.
local tattooCostByName
local function getTattooCost(tattoo)
    if not tattooCostByName then
        tattooCostByName = {}
        for _, zoneTattoos in pairs(Config.Tattoos) do
            for i = 1, #zoneTattoos do
                tattooCostByName[zoneTattoos[i].name] = zoneTattoos[i].cost
            end
        end
    end
    return (tattoo and tattoo.name and tattooCostByName[tattoo.name]) or Config.TattooCost
end

lib.callback.register("illenium-appearance:server:payForTattoo", function(source, tattoo)
    local src = source
    local cost = getTattooCost(tattoo)
    if Framework.RemoveMoney(src, "cash", cost) then
        lib.notify(src, {
            title = _L("purchase.tattoo.success.title"),
            description = string.format(_L("purchase.tattoo.success.description"), tattoo.label, cost),
            type = "success",
            position = Config.NotifyOptions.position
        })
        return true
    else
        lib.notify(src, {
            title = _L("purchase.tattoo.failure.title"),
            description = _L("purchase.tattoo.failure.description"),
            type = "error",
            position = Config.NotifyOptions.position
        })
        return false
    end
end)

lib.callback.register("illenium-appearance:server:getOutfits", function(source)
    local citizenID = Framework.GetPlayerID(source)
    if outfitCache[citizenID] == nil then
        getOutfitsForPlayer(citizenID)
    end
    return outfitCache[citizenID]
end)

lib.callback.register("illenium-appearance:server:getManagementOutfits", function(source, mType, gender)
    local job = Framework.GetJob(source)
    if mType == "Gang" then
        job = Framework.GetGang(source)
    end
    local grade = tonumber(job.grade.level)
    local managementOutfits = {}
    local result = Database.ManagementOutfits.GetAllByJob(mType, job.name, gender)
    for i = 1, #result, 1 do
        if grade >= result[i].minrank then
            managementOutfits[#managementOutfits + 1] = {
                id = result[i].id,
                name = result[i].name,
                model = result[i].model,
                gender = result[i].gender,
                components = json.decode(result[i].components),
                props = json.decode(result[i].props)
            }
        end
    end
    return managementOutfits
end)

lib.callback.register("illenium-appearance:server:getUniform", function(source)
    return uniformCache[Framework.GetPlayerID(source)]
end)

RegisterServerEvent("illenium-appearance:server:saveAppearance", function(appearance)
    local src = source
    local citizenID = Framework.GetPlayerID(src)
    if appearance ~= nil then
        Framework.SaveAppearance(appearance, citizenID)
    end
end)

RegisterServerEvent("illenium-appearance:server:chargeCustomer", function(shopType)
    local src = source
    local money = getMoneyForShop(shopType)
    if Framework.RemoveMoney(src, "cash", money) then
        lib.notify(src, {
            title = _L("purchase.store.success.title"),
            description = string.format(_L("purchase.store.success.description"), money, shopType),
            type = "success",
            position = Config.NotifyOptions.position
        })
    else
        lib.notify(src, {
            title = _L("purchase.store.failure.title"),
            description = _L("purchase.store.failure.description"),
            type = "error",
            position = Config.NotifyOptions.position
        })
    end
end)

RegisterNetEvent("illenium-appearance:server:saveOutfit", function(name, model, components, props)
    local src = source
    local citizenID = Framework.GetPlayerID(src)
    if outfitCache[citizenID] == nil then
        getOutfitsForPlayer(citizenID)
    end
    if model and components and props then
        local id = Database.PlayerOutfits.Add(citizenID, name, model, json.encode(components), json.encode(props))
        if not id then
            return
        end
        outfitCache[citizenID][#outfitCache[citizenID] + 1] = {
            id = id,
            name = name,
            model = model,
            components = components,
            props = props
        }
        lib.notify(src, {
            title = _L("outfits.save.success.title"),
            description = string.format(_L("outfits.save.success.description"), name),
            type = "success",
            position = Config.NotifyOptions.position
        })
    end
end)

RegisterNetEvent("illenium-appearance:server:updateOutfit", function(id, model, components, props)
    local src = source
    local citizenID = Framework.GetPlayerID(src)
    if outfitCache[citizenID] == nil then
        getOutfitsForPlayer(citizenID)
    end
    if model and components and props then
        local owned = Database.PlayerOutfits.GetByID(id)
        if not owned or owned.citizenid ~= citizenID then return end
        if not Database.PlayerOutfits.Update(id, model, json.encode(components), json.encode(props)) then return end
        local outfitName = ""
        for i = 1, #outfitCache[citizenID], 1 do
            local outfit = outfitCache[citizenID][i]
            if outfit.id == id then
                outfit.model = model
                outfit.components = components
                outfit.props = props
                outfitName = outfit.name
                break
            end
        end
        lib.notify(src, {
            title = _L("outfits.update.success.title"),
            description = string.format(_L("outfits.update.success.description"), outfitName),
            type = "success",
            position = Config.NotifyOptions.position
        })
    end
end)

RegisterNetEvent("illenium-appearance:server:saveManagementOutfit", function(outfitData)
    local src = source
    local id = Database.ManagementOutfits.Add(outfitData)
    if not id then
        return
    end
    lib.notify(src, {
        title = _L("outfits.save.success.title"),
        description = string.format(_L("outfits.save.success.description"), outfitData.Name),
        type = "success",
        position = Config.NotifyOptions.position
    })
end)

RegisterNetEvent("illenium-appearance:server:deleteManagementOutfit", function(id)
    Database.ManagementOutfits.DeleteByID(id)
end)

RegisterNetEvent("illenium-appearance:server:syncUniform", function(uniform)
    local src = source
    uniformCache[Framework.GetPlayerID(src)] = uniform
end)

RegisterNetEvent("illenium-appearance:server:deleteOutfit", function(id)
    local src = source
    local citizenID = Framework.GetPlayerID(src)
    local owned = Database.PlayerOutfits.GetByID(id)
    if not owned or owned.citizenid ~= citizenID then return end
    Database.PlayerOutfitCodes.DeleteByOutfitID(id)
    Database.PlayerOutfits.DeleteByID(id)
    if outfitCache[citizenID] == nil then return end
    for k, v in ipairs(outfitCache[citizenID]) do
        if v.id == id then
            table.remove(outfitCache[citizenID], k)
            break
        end
    end
end)

RegisterNetEvent("illenium-appearance:server:resetOutfitCache", function()
    local src = source
    local citizenID = Framework.GetPlayerID(src)
    if citizenID then
        outfitCache[citizenID] = nil
    end
end)

RegisterNetEvent("illenium-appearance:server:ChangeRoutingBucket", function()
    local src = source
    SetPlayerRoutingBucket(src, src)
end)

RegisterNetEvent("illenium-appearance:server:ResetRoutingBucket", function()
    local src = source
    SetPlayerRoutingBucket(src, 0)
end)

if Config.EnablePedMenu then
    lib.addCommand("pedmenu", {
        help = _L("commands.pedmenu.title"),
        params = {
            {
                name = "playerID",
                type = "number",
                help = "Target player's server id",
                optional = true
            },
        },
        restricted = Config.PedMenuGroup
    }, function(source, args)
        local target = source
        if args.playerID then
            local citizenID = Framework.GetPlayerID(args.playerID)
            if citizenID then
                target = args.playerID
            else
                lib.notify(source, {
                    title = _L("commands.pedmenu.failure.title"),
                    description = _L("commands.pedmenu.failure.description"),
                    type = "error",
                    position = Config.NotifyOptions.position
                })
                return
            end
        end
        TriggerClientEvent("illenium-appearance:client:openClothingShopMenu", target, true)
    end)
end

if Config.EnableJobOutfitsCommand then
    lib.addCommand("joboutfits", { help = _L("commands.joboutfits.title"), }, function(source)
        TriggerClientEvent("illenium-appearance:client:outfitsCommand", source, true)
    end)
    lib.addCommand("gangoutfits", { help = _L("commands.gangoutfits.title"), }, function(source)
        TriggerClientEvent("illenium-appearance:client:outfitsCommand", source)
    end)
end

lib.addCommand("reloadskin", { help = _L("commands.reloadskin.title") }, function(source)
    TriggerClientEvent("illenium-appearance:client:reloadSkin", source)
end)

lib.addCommand("clearstuckprops", { help = _L("commands.clearstuckprops.title") }, function(source)
    TriggerClientEvent("illenium-appearance:client:ClearStuckProps", source)
end)

-- ============================================================================
-- REDLINE v2: theme studio + wardrobe callbacks
-- ============================================================================

local THEME_COMMAND = Config.ThemeCommand or "appearancetheme"

local function isThemeAdmin(src)
    return IsPlayerAceAllowed(src, "command." .. THEME_COMMAND)
end

local function decodeThemeRow(row)
    local ok, decoded = pcall(json.decode, row.data)
    if not ok or type(decoded) ~= "table" then
        decoded = {}
    end
    decoded.id = decoded.id or row.theme_id
    decoded.label = decoded.label or row.label or row.theme_id
    return decoded
end

local function getThemeRows()
    local rows = Database.Themes.GetAll()
    local themes = {}
    local activeId
    local activeData
    for i = 1, #rows do
        local decoded = decodeThemeRow(rows[i])
        themes[#themes + 1] = decoded
        -- oxmysql may hand TINYINT(1) back as boolean or number depending on config
        if rows[i].is_active == 1 or rows[i].is_active == true then
            activeId = decoded.id
            activeData = decoded
        end
    end
    return themes, activeId, activeData
end

lib.callback.register("illenium-appearance:server:v2:getThemes", function(source)
    local themes, activeId, activeData = getThemeRows()
    return {
        themes = themes,
        activeId = activeId or (Config.Theme and Config.Theme.currentTheme) or "redline",
        active = activeData,
        isAdmin = isThemeAdmin(source)
    }
end)

local function sanitizeThemeId(id)
    id = tostring(id or ""):lower():gsub("[^a-z0-9_%-]", ""):sub(1, 50)
    return id
end

lib.callback.register("illenium-appearance:server:v2:saveTheme", function(source, theme)
    if not isThemeAdmin(source) then return { ok = false } end
    if type(theme) ~= "table" then return { ok = false } end
    local id = sanitizeThemeId(theme.id)
    if id == "" then return { ok = false } end
    theme.id = id
    local label = tostring(theme.label or id):sub(1, 64)
    theme.label = label
    local dataJson = json.encode(theme)
    if not dataJson or #dataJson > 100000 then return { ok = false } end

    Database.Themes.Upsert(id, label, dataJson)

    local themes, activeId = getThemeRows()
    if activeId == id then
        TriggerClientEvent("illenium-appearance:client:themeUpdated", -1, theme)
    end
    return { ok = true, themes = themes }
end)

lib.callback.register("illenium-appearance:server:v2:applyTheme", function(source, id)
    if not isThemeAdmin(source) then return { ok = false } end
    id = sanitizeThemeId(id)
    if id == "" then return { ok = false } end

    local themes = getThemeRows()
    local payload
    for i = 1, #themes do
        if themes[i].id == id then
            payload = themes[i]
            break
        end
    end
    payload = payload or { id = id }

    Database.Themes.SetActive(id, json.encode(payload))
    TriggerClientEvent("illenium-appearance:client:themeUpdated", -1, payload)
    return { ok = true, theme = payload }
end)

lib.callback.register("illenium-appearance:server:v2:deleteTheme", function(source, id)
    if not isThemeAdmin(source) then return { ok = false } end
    id = sanitizeThemeId(id)
    if id == "" then return { ok = false } end
    local _, activeId = getThemeRows()
    Database.Themes.Delete(id)
    if activeId == id then
        -- the deleted theme was live: revert everyone to the default preset
        local fallback = { id = (Config.Theme and Config.Theme.currentTheme) or "redline" }
        TriggerClientEvent("illenium-appearance:client:themeUpdated", -1, fallback)
    end
    local themes = getThemeRows()
    return { ok = true, themes = themes }
end)

lib.addCommand(THEME_COMMAND, {
    help = "Open the appearance theme studio (admin)",
    restricted = Config.PedMenuGroup
}, function(source)
    TriggerClientEvent("illenium-appearance:client:openThemeEditor", source)
end)

-- --- wardrobe v2 ------------------------------------------------------------

local function outfitRows(citizenID)
    if outfitCache[citizenID] == nil then
        getOutfitsForPlayer(citizenID)
    end
    local rows = {}
    for i = 1, #outfitCache[citizenID] do
        local o = outfitCache[citizenID][i]
        rows[#rows + 1] = { id = o.id, name = o.name, model = o.model }
    end
    return rows
end

lib.callback.register("illenium-appearance:server:v2:saveOutfit", function(source, name, model, components, props)
    local citizenID = Framework.GetPlayerID(source)
    if not citizenID then return { ok = false } end
    name = tostring(name or ""):sub(1, 50)
    if name == "" or type(model) ~= "string" or type(components) ~= "table" or type(props) ~= "table" then
        return { ok = false }
    end
    if Database.PlayerOutfits.GetByOutfit(name, citizenID) then
        return { ok = false, reason = "duplicate" }
    end
    local id = Database.PlayerOutfits.Add(citizenID, name, model, json.encode(components), json.encode(props))
    if not id then
        return { ok = false }
    end
    if outfitCache[citizenID] == nil then
        getOutfitsForPlayer(citizenID)
    end
    outfitCache[citizenID][#outfitCache[citizenID] + 1] = {
        id = id,
        name = name,
        model = model,
        components = components,
        props = props
    }
    return { ok = true, outfits = outfitRows(citizenID) }
end)

lib.callback.register("illenium-appearance:server:v2:deleteOutfit", function(source, id)
    local citizenID = Framework.GetPlayerID(source)
    if not citizenID or not id then return { ok = false } end
    local owned = Database.PlayerOutfits.GetByID(id)
    if not owned or owned.citizenid ~= citizenID then return { ok = false } end
    Database.PlayerOutfitCodes.DeleteByOutfitID(id)
    Database.PlayerOutfits.DeleteByID(id)
    if outfitCache[citizenID] then
        for k, v in ipairs(outfitCache[citizenID]) do
            if v.id == id then
                table.remove(outfitCache[citizenID], k)
                break
            end
        end
    end
    return { ok = true, outfits = outfitRows(citizenID) }
end)

-- Photo mode: the webhook URL never leaves the server. The client sends the
-- screenshot (latent event) and the server relays it to Discord.

local function photoWebhook()
    local webhook = Config.PhotoWebhook
    if type(webhook) == "string" and webhook:find("^https://") then
        return webhook
    end
    return nil
end

lib.callback.register("illenium-appearance:server:v2:isPhotoEnabled", function()
    return photoWebhook() ~= nil
end)

local B64_LOOKUP = {}
do
    local chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
    for i = 1, #chars do
        B64_LOOKUP[chars:sub(i, i)] = i - 1
    end
end

local function base64Decode(data)
    data = data:gsub("%s", "")
    local pad = 0
    if data:sub(-2) == "==" then
        pad = 2
    elseif data:sub(-1) == "=" then
        pad = 1
    end
    data = data:gsub("=", "A")
    local n = #data
    if n == 0 or n % 4 ~= 0 then return nil end
    local out = {}
    local idx = 1
    for i = 1, n, 4 do
        local a = B64_LOOKUP[data:sub(i, i)]
        local b = B64_LOOKUP[data:sub(i + 1, i + 1)]
        local c = B64_LOOKUP[data:sub(i + 2, i + 2)]
        local d = B64_LOOKUP[data:sub(i + 3, i + 3)]
        if not a or not b or not c or not d then return nil end
        local word = a << 18 | b << 12 | c << 6 | d
        out[idx] = string.char((word >> 16) & 255, (word >> 8) & 255, word & 255)
        idx = idx + 1
    end
    local res = table.concat(out)
    if pad > 0 then
        res = res:sub(1, #res - pad)
    end
    return res
end

local photoCooldowns = {}

RegisterNetEvent("illenium-appearance:server:v2:uploadPhoto", function(imageData)
    local src = source
    local webhook = photoWebhook()
    if not webhook then return end
    if type(imageData) ~= "string" or #imageData < 100 or #imageData > 12000000 then return end

    local now = os.time()
    if photoCooldowns[src] and now - photoCooldowns[src] < 5 then return end
    photoCooldowns[src] = now

    local ext = imageData:match("^data:image/(%w+);base64,") or "jpg"
    local b64 = imageData:match("^data:image/%w+;base64,(.+)$") or imageData
    local binary = base64Decode(b64)
    if not binary or #binary < 100 then return end

    local boundary = ("oxlyn%d%d"):format(now, src)
    local body = table.concat({
        "--", boundary, "\r\n",
        'Content-Disposition: form-data; name="files[0]"; filename="photo.', ext, '"', "\r\n",
        "Content-Type: image/", ext, "\r\n\r\n",
        binary,
        "\r\n--", boundary, "--\r\n"
    })
    PerformHttpRequest(webhook, function() end, "POST", body, {
        ["Content-Type"] = "multipart/form-data; boundary=" .. boundary
    })
end)

AddEventHandler("playerDropped", function()
    photoCooldowns[source] = nil
end)

