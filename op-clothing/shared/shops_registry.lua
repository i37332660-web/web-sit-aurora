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

OPC = OPC or {}
OPC.ShopsRegistry = OPC.ShopsRegistry or {}
local Registry = OPC.ShopsRegistry

-- OPC.RESOURCE_NAME is set by the constants file.

-- Returns tonumber(value), or fallback when value is not numeric.
local function numberOr(value, fallback)
    local number = tonumber(value)
    if number == nil then
        return fallback
    end
    return number
end

local function shallowCopy(source)
    if type(source) ~= "table" then
        return source
    end
    local copy = {}
    for key, value in pairs(source) do
        copy[key] = value
    end
    return copy
end

-- Shallow copy of base (or {}) with the entries of overrides applied on top.
local function mergeTable(base, overrides)
    local result = shallowCopy(base or {})
    if type(overrides) == "table" then
        for key, value in pairs(overrides) do
            result[key] = value
        end
    end
    return result
end

local function targetInteractionRadius()
    local target = Config.Target
    local radius = target and target.InteractionRadius
    if radius then
        return radius
    end
    return 2.0
end

-- Converts a vector4 or a {x, y, z, w|heading, radius} table to a plain table.
-- The radius is kept only when it is a positive number.
function Registry.Vec4ToTable(value)
    if not value then
        return nil
    end

    if type(value) == "vector4" then
        return {
            x = value.x + 0.0,
            y = value.y + 0.0,
            z = value.z + 0.0,
            w = value.w + 0.0,
        }
    end

    if type(value) == "table" then
        local result = {
            x = numberOr(value.x, 0.0),
            y = numberOr(value.y, 0.0),
            z = numberOr(value.z, 0.0),
            w = numberOr(value.w, numberOr(value.heading, 0.0)),
        }
        local radius = tonumber(value.radius)
        if radius and radius > 0 then
            result.radius = radius + 0.0
        end
        return result
    end

    return nil
end

function Registry.TableToVec4(value)
    if type(value) ~= "table" then
        return nil
    end
    return vector4(
        numberOr(value.x, 0.0),
        numberOr(value.y, 0.0),
        numberOr(value.z, 0.0),
        numberOr(value.w, numberOr(value.heading, 0.0))
    )
end

function Registry.LogoUrl(url, cacheBust)
    if not url or url == "" then
        return nil
    end
    if url:find("^https?://") or url:find("^nui://") or url:find("^data:") then
        return url
    end

    cacheBust = cacheBust or 0
    local fileName = url:gsub("^.+[\\/]", "")
    return string.format("nui://%s/web/logos/%s?t=%s", OPC.RESOURCE_NAME, fileName, cacheBust)
end

function Registry.BlipCoordsToTable(value)
    local result = Registry.Vec4ToTable(value)
    if result then
        result.radius = nil
    end
    return result
end

function Registry.FittingRoomToTable(value, radius)
    local result = Registry.Vec4ToTable(value)
    if not result then
        return nil
    end
    if radius and radius > 0 then
        result.radius = radius + 0.0
    end
    return result
end

-- The second argument is accepted for compatibility and ignored.
function Registry.InteractionCoordsToTable(value)
    return Registry.BlipCoordsToTable(value)
end

-- Returns the fitting room coords and radius (default 3.0), or nil when no usable coords exist.
function Registry.FittingRoomMeta(value)
    if type(value) ~= "table" then
        return nil
    end
    local coords = Registry.TableToVec4(value)
    if not coords then
        return nil, nil
    end
    local radius = tonumber(value.radius)
    if not radius or radius <= 0 then
        radius = 3.0
    end
    return coords, radius
end

function Registry.ResolveShop(id, raw, template)
    if type(raw) ~= "table" then
        return nil
    end
    template = template or {}

    local coords = Registry.TableToVec4(raw.coords) or Registry.TableToVec4(template.coords)
    if not coords then
        return nil
    end

    local coordsRadius
    if type(raw.coords) == "table" then
        coordsRadius = tonumber(raw.coords.radius)
    end

    local fittingMeta, fittingMetaRadius = Registry.FittingRoomMeta(raw.fittingRoom)
    local fittingRoom
    local fittingRoomRadius
    if not fittingMeta then
        fittingRoom = coords
        fittingRoomRadius = coordsRadius or targetInteractionRadius()
    else
        fittingRoom = fittingMeta
        fittingRoomRadius = fittingMetaRadius
        if coordsRadius and type(raw.fittingRoom) == "table" and not tonumber(raw.fittingRoom.radius) then
            fittingRoomRadius = coordsRadius
        end
    end

    local allowedCategories = raw.allowedCategories or template.allowedCategories or "all"
    if type(allowedCategories) == "table" and next(allowedCategories) == nil then
        allowedCategories = "all"
    end

    return {
        id = id,
        template = raw.template,
        builtin = raw.builtin == true,
        type = raw.type or template.type or "clothing",
        label = raw.label or template.label or id,
        logo = raw.logo or template.logo,
        coords = coords,
        fittingRoom = fittingRoom,
        fittingRoomRadius = fittingRoomRadius,
        blip = mergeTable(template.blip, raw.blip),
        allowedCategories = allowedCategories,
        allowedComponents = raw.allowedComponents or template.allowedComponents,
        allowedTattoos = raw.allowedTattoos or template.allowedTattoos,
        pricing = raw.pricing or template.pricing,
        restrictions = raw.restrictions or template.restrictions,
    }
end

-- Starts from Config.ShopTemplates[name] (or {}), applies raw except id and builtin,
-- and sets id to name and builtin to whether the template exists.
function Registry.ResolveTemplate(name, raw)
    local templates = Config.ShopTemplates or {}
    local template = templates[name]
    if not template and not raw then
        return nil
    end

    local result = shallowCopy(template or {})
    if type(raw) == "table" then
        for key, value in pairs(raw) do
            if key ~= "id" and key ~= "builtin" then
                result[key] = value
            end
        end
    end
    result.id = name
    result.builtin = template ~= nil
    return result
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
