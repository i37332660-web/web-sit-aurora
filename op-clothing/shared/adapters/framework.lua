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
OPC.Framework = OPC.Framework or {}
local Framework = OPC.Framework

function Framework.Get()
    local config = Config and Config.Framework
    if config then
        return config
    end
    return nil
end

if OPC.IS_CLIENT then
    function Framework.GetPlayer()
        if Fr and Fr.GetPlayerData then
            local data = Fr.GetPlayerData()
            if data then
                return data
            end
        end
        return nil
    end

    -- PRESERVED: a framework that reports not loaded (false) is treated as loaded. Only a truthy
    -- result is returned, so every other outcome falls through to true.
    function Framework.IsLoaded()
        if Fr and Fr.IsLoaded then
            local loaded = Fr.IsLoaded()
            if loaded then
                return loaded
            end
        end
        return true
    end

    function Framework.IsDead()
        if Fr and Fr.IsDead then
            local dead = Fr.IsDead()
            if dead then
                return dead
            end
        end
        return IsEntityDead(PlayerPedId())
    end

    function Framework.GetJob()
        if Fr and Fr.GetJob then
            return Fr.GetJob()
        end
        return nil, 0
    end

    function Framework.GetGang()
        if Fr and Fr.GetGang then
            return Fr.GetGang()
        end
        return nil, 0
    end

    -- PRESERVED: only the first extra argument is forwarded to Fr.TriggerCallback.
    function Framework.TriggerCallback(name, callback, ...)
        if Fr and Fr.TriggerCallback then
            return Fr.TriggerCallback(name, callback, (...))
        end
        if callback then
            callback(nil)
        end
    end

    -- PRESERVED: when the provider is ox_lib but lib.notify is missing, the message is dropped silently.
    function Framework.Notify(_, message, notifyType)
        local provider = (Config and Config.Notify and Config.Notify.Provider) or "ox_lib"
        local duration = (Config and Config.Notify and Config.Notify.Duration) or 5
        local ms = duration * 1000
        local kind = notifyType or "inform"

        if provider == "ox_lib" then
            if lib and lib.notify then
                lib.notify({
                    description = message,
                    type = kind,
                    duration = ms,
                })
            end
        elseif sendNotify then
            sendNotify(message, kind, ms / 1000)
        else
            print("[notify] " .. tostring(message))
        end
    end
end

if OPC.IS_SERVER then
    function Framework.GetPlayer(source)
        if Fr and Fr.GetPlayerObject then
            local player = Fr.GetPlayerObject(source)
            if player then
                return player
            end
        end
        return nil
    end

    function Framework.GetIdentifier(source)
        if Fr and Fr.GetIdentifier then
            local identifier = Fr.GetIdentifier(source)
            if identifier then
                return identifier
            end
        end
        return nil
    end

    function Framework.GetPlayerName(source)
        if Fr and Fr.GetPlayerName then
            local name = Fr.GetPlayerName(source)
            if name then
                return name
            end
        end
        return GetPlayerName(source)
    end

    function Framework.GetGender(source)
        if Fr and Fr.GetGender then
            local gender = Fr.GetGender(source)
            if gender then
                return gender
            end
        end
        return "male"
    end

    function Framework.GetJob(source)
        if Fr and Fr.GetJob then
            return Fr.GetJob(source)
        end
        return nil, 0
    end

    function Framework.GetGang(source)
        if Fr and Fr.GetGang then
            return Fr.GetGang(source)
        end
        return nil, 0
    end

    function Framework.GetGroup(source)
        if Fr and Fr.GetGroup then
            local group = Fr.GetGroup(source)
            if group then
                return group
            end
        end
        return nil
    end

    function Framework.HasMoney(source, account, amount)
        if Fr and Fr.HasMoney then
            return Fr.HasMoney(source, account, amount)
        end
        return false
    end

    function Framework.RemoveMoney(source, account, amount)
        if Fr and Fr.RemoveMoney then
            return Fr.RemoveMoney(source, account, amount)
        end
        return false
    end

    function Framework.AddMoney(source, account, amount)
        if Fr and Fr.AddMoney then
            return Fr.AddMoney(source, account, amount)
        end
        return false
    end

    function Framework.RegisterServerCallback(name, handler)
        if Fr and Fr.RegisterServerCallback then
            return Fr.RegisterServerCallback(name, handler)
        end
    end

    function Framework.Notify(target, message, notifyType)
        if not target or target <= 0 then
            return
        end
        TriggerClientEvent(OPC.NET.Notify, target, {
            text = tostring(message or ""),
            ntype = notifyType or "inform",
        })
    end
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
