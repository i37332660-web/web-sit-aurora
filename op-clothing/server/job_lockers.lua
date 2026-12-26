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

-- Job lockers (player side): locker store sync, opening a locker, wearing and managing job outfits.

OPC = OPC or {}
OPC.JobLockers = OPC.JobLockers or {}

local Lockers = OPC.JobLockers
local DB = OPC.DB
local LOCKERS_PATH = 'data/job_lockers_store.json'
local OUTFIT_NAME_MAX = 40
local cachedStore = nil

function Lockers.LoadStore()
    if cachedStore then
        return cachedStore
    end
    local store = OPC.Store.read(LOCKERS_PATH) or {}
    store.lockers = type(store.lockers) == 'table' and store.lockers or {}
    cachedStore = store
    return store
end

function Lockers.SaveStore()
    return OPC.Store.write(LOCKERS_PATH, Lockers.LoadStore())
end

function Lockers.Get(id)
    if id == nil then
        return nil
    end
    return Lockers.LoadStore().lockers[tostring(id)]
end

local function defaultManageGrade()
    local cfg = Config.JobLockers or {}
    return tonumber(cfg.DefaultManageGrade) or 3
end

local function manageGradeOf(locker)
    return tonumber(locker.manageGrade) or defaultManageGrade()
end

-- Returns job name and grade when the player is on the locker's job, otherwise nil.
local function jobFor(source, locker)
    local job, grade = Fr.GetJob(source)
    if not job or job ~= locker.job then
        return nil
    end
    return job, tonumber(grade) or 0
end

local function canWear(source, locker)
    local _, grade = jobFor(source, locker)
    return grade ~= nil and grade >= (tonumber(locker.minGrade) or 0)
end

local function canManage(source, locker)
    local _, grade = jobFor(source, locker)
    return grade ~= nil and grade >= manageGradeOf(locker)
end

local function cleanName(value)
    local name = tostring(value or 'Outfit'):gsub('^%s+', ''):gsub('%s+$', '')
    if name == '' then
        name = 'Outfit'
    end
    return name:sub(1, OUTFIT_NAME_MAX)
end

local function cleanAppearance(source, appearance)
    if type(appearance) ~= 'table' then
        return nil
    end
    local ok, validated = pcall(OPC.Appearance.Validate, appearance)
    if not ok or type(validated) ~= 'table' then
        print(('^1[op-clothing] locker appearance from %s rejected^7'):format(tostring(source)))
        return nil
    end
    return validated
end

-- Outfits of a locker the player can see, without the appearance payload.
local function sessionFor(source, lockerId)
    local locker = Lockers.Get(lockerId)
    if not locker then
        return nil
    end
    local outfits = {}
    for _, outfit in ipairs(DB.listJobOutfits(tostring(lockerId))) do
        outfits[#outfits + 1] = {
            id = outfit.id,
            name = outfit.name,
            minGrade = outfit.minGrade,
            manageMinGrade = outfit.manageMinGrade,
        }
    end
    return {
        lockerId = tostring(lockerId),
        canManage = canManage(source, locker),
        canWear = canWear(source, locker),
        outfits = outfits,
    }
end

local function syncAll(target)
    local payload = { lockers = Lockers.LoadStore().lockers }
    TriggerClientEvent('opc:client:lockers:sync', target, payload)
end

Lockers.SyncAll = function()
    syncAll(-1)
end

RegisterNetEvent('opc:server:lockers:requestSync', function()
    syncAll(source)
end)

Fr.RegisterServerCallback(OPC.CB.OpenJobLocker, function(source, lockerKey)
    local locker = Lockers.Get(lockerKey)
    if not locker or not jobFor(source, locker) then
        return nil
    end
    local _, grade = jobFor(source, locker)
    local outfits = {}
    for _, outfit in ipairs(DB.listJobOutfits(tostring(lockerKey))) do
        if grade >= outfit.minGrade then
            outfits[#outfits + 1] = {
                id = outfit.id,
                name = outfit.name,
                minGrade = outfit.minGrade,
                manageMinGrade = outfit.manageMinGrade,
            }
        end
    end

    local privateOutfits = {}
    local cfg = Config.JobLockers or {}
    if cfg.AllowPrivateOutfits ~= false then
        local owner = Fr.GetIdentifier(source)
        if owner then
            for _, outfit in ipairs(DB.listOutfits(owner)) do
                privateOutfits[#privateOutfits + 1] = { id = outfit.id, name = outfit.name }
            end
        end
    end

    return {
        lockerId = tostring(lockerKey),
        label = locker.label,
        canWear = canWear(source, locker),
        canManage = canManage(source, locker),
        manageMinGrade = manageGradeOf(locker),
        outfits = outfits,
        privateOutfits = privateOutfits,
        allowPrivateOutfits = cfg.AllowPrivateOutfits ~= false,
    }
end)

Fr.RegisterServerCallback(OPC.CB.WearJobOutfit, function(source, data)
    if type(data) ~= 'table' then
        return { success = false, message = 'invalid' }
    end
    local outfit = DB.getJobOutfit(tonumber(data.outfitId) or 0)
    if not outfit then
        return { success = false, message = 'not_found' }
    end
    local locker = Lockers.Get(outfit.lockerId)
    local _, grade = jobFor(source, locker or {})
    if not locker or not canWear(source, locker) or outfit.minGrade > (grade or 0) then
        return { success = false, message = 'no_access' }
    end
    return { success = true, appearance = outfit.appearance }
end)

Fr.RegisterServerCallback(OPC.CB.SaveJobOutfit, function(source, data)
    if type(data) ~= 'table' then
        return { success = false, message = 'invalid' }
    end
    local locker = Lockers.Get(data.lockerId)
    if not locker or not canManage(source, locker) then
        return { success = false, message = 'no_access' }
    end
    local appearance = cleanAppearance(source, data.appearance)
    if not appearance then
        return { success = false, message = 'invalid' }
    end
    local job = jobFor(source, locker)
    DB.insertJobOutfit(
        tostring(data.lockerId),
        cleanName(data.name),
        tonumber(data.minGrade) or 0,
        tonumber(data.manageMinGrade) or manageGradeOf(locker),
        appearance,
        Fr.GetIdentifier(source) or job)
    return { success = true, session = sessionFor(source, data.lockerId) }
end)

Fr.RegisterServerCallback(OPC.CB.DeleteJobOutfit, function(source, data)
    if type(data) ~= 'table' then
        return { success = false, message = 'invalid' }
    end
    local outfit = DB.getJobOutfit(tonumber(data.outfitId or data.id) or 0)
    if not outfit then
        return { success = false, message = 'not_found' }
    end
    local locker = Lockers.Get(outfit.lockerId)
    if not locker or not canManage(source, locker) then
        return { success = false, message = 'no_access' }
    end
    DB.deleteJobOutfit(outfit.id)
    return { success = true, session = sessionFor(source, outfit.lockerId) }
end)

Fr.RegisterServerCallback(OPC.CB.UpdateJobOutfit, function(source, data)
    if type(data) ~= 'table' then
        return { success = false, message = 'invalid' }
    end
    local outfit = DB.getJobOutfit(tonumber(data.outfitId or data.id) or 0)
    if not outfit then
        return { success = false, message = 'not_found' }
    end
    local locker = Lockers.Get(outfit.lockerId)
    if not locker or not canManage(source, locker) then
        return { success = false, message = 'no_access' }
    end

    local appearance = outfit.appearance
    if data.appearance ~= nil then
        appearance = cleanAppearance(source, data.appearance)
        if not appearance then
            return { success = false, message = 'invalid' }
        end
    end

    DB.updateJobOutfit(
        outfit.id,
        data.name ~= nil and cleanName(data.name) or outfit.name,
        tonumber(data.minGrade) or outfit.minGrade,
        tonumber(data.manageMinGrade) or outfit.manageMinGrade,
        appearance)
    return { success = true, session = sessionFor(source, outfit.lockerId) }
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
