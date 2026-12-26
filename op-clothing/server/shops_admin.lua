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

-- Shop admin events. Every change is checked against OPC.IsAdmin before it is applied.

OPC = OPC or {}

local Shops = OPC.Shops

local BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
local LOGO_MAX_BYTES = 2 * 1024 * 1024

local function decodeBase64(data)
    local lookup = {}
    for i = 1, #BASE64 do
        lookup[BASE64:sub(i, i)] = i - 1
    end
    local clean = data:gsub('[^%w%+/=]', '')
    local out = {}
    local buffer, bits = 0, 0
    for i = 1, #clean do
        local ch = clean:sub(i, i)
        if ch == '=' then
            break
        end
        local value = lookup[ch]
        if value == nil then
            return nil
        end
        buffer = buffer * 64 + value
        bits = bits + 6
        if bits >= 8 then
            bits = bits - 8
            local byte = math.floor(buffer / (2 ^ bits)) % 256
            out[#out + 1] = string.char(byte)
            buffer = buffer % (2 ^ bits)
        end
    end
    return table.concat(out)
end

local function isAdmin(source)
    return OPC.IsAdmin(source) == true
end

local function isSafeId(id)
    return type(id) == 'string' and id ~= '' and id:match('^[%w_%-]+$') ~= nil
end

RegisterNetEvent('opc:server:shops:request', function()
    if not isAdmin(source) then
        return
    end
    TriggerClientEvent('opc:client:admin:open', source, 'shops')
end)

RegisterNetEvent('opc:server:shops:saveShop', function(data)
    if not isAdmin(source) or type(data) ~= 'table' then
        return
    end
    local id = tostring(data.id or '')
    if not isSafeId(id) or type(data.coords) ~= 'table' then
        return
    end

    local store = Shops.LoadStore()
    local raw = {}
    for key, value in pairs(data) do
        if key ~= 'id' and key ~= 'builtin' then
            raw[key] = value
        end
    end
    store.shops[id] = raw
    Shops.SaveStore()
    Shops.Broadcast()
end)

RegisterNetEvent('opc:server:shops:deleteShop', function(id)
    if not isAdmin(source) then
        return
    end
    id = tostring(id or '')
    if not isSafeId(id) then
        return
    end
    local store = Shops.LoadStore()
    if store.shops[id] == nil then
        return
    end
    store.shops[id] = nil
    Shops.SaveStore()
    Shops.Broadcast()
end)

RegisterNetEvent('opc:server:shops:saveTemplate', function(data)
    if not isAdmin(source) or type(data) ~= 'table' then
        return
    end
    local name = tostring(data.id or '')
    if not isSafeId(name) then
        return
    end
    local store = Shops.LoadStore()
    local template = {}
    for key, value in pairs(data) do
        if key ~= 'id' and key ~= 'builtin' then
            template[key] = value
        end
    end
    store.templates[name] = template
    Shops.SaveStore()
    Shops.Broadcast()
end)

RegisterNetEvent('opc:server:shops:deleteTemplate', function(id)
    if not isAdmin(source) then
        return
    end
    id = tostring(id or '')
    if not isSafeId(id) then
        return
    end
    local store = Shops.LoadStore()
    store.templates[id] = nil
    Shops.SaveStore()
    Shops.Broadcast()
end)

-- Accepts a PNG data URL or raw base64. Writes web/logos/<id>.png and points the shop at it.
RegisterNetEvent('opc:server:shops:uploadLogo', function(id, image)
    if not isAdmin(source) then
        return
    end
    id = tostring(id or '')
    if not isSafeId(id) or type(image) ~= 'string' then
        return
    end

    local payload = image:match('^data:image/png;base64,(.+)$') or image
    if #payload > LOGO_MAX_BYTES * 4 / 3 + 4 then
        print(('^1[op-clothing] logo for %s is too large^7'):format(id))
        return
    end

    local bytes = decodeBase64(payload)
    if not bytes or #bytes == 0 or bytes:sub(1, 8) ~= '\137PNG\r\n\26\n' then
        print(('^1[op-clothing] logo for %s is not a PNG^7'):format(id))
        return
    end

    local fileName = id .. '.png'
    if not SaveResourceFile(OPC.RESOURCE_NAME, 'web/logos/' .. fileName, bytes, -1) then
        print(('^1[op-clothing] could not write web/logos/%s^7'):format(fileName))
        return
    end

    local store = Shops.LoadStore()
    local raw = store.shops[id]
    if raw then
        raw.logo = fileName
        Shops.SaveStore()
    end
    Shops.BumpLogo()
    Shops.Broadcast()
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
