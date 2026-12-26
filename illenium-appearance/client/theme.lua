

-- REDLINE theme studio (client side) + photo mode upload.
-- The theme itself lives server-side (appearance_ui_themes table); this file
-- relays NUI <-> server and manages NUI focus when the studio is opened
-- outside of a customization session.

local themeEditorOpen = false

RegisterNetEvent("illenium-appearance:client:themeUpdated", function(theme)
    if type(theme) ~= "table" then return end
    SendNuiMessage(json.encode({
        type = "appearance_theme_update",
        payload = theme
    }))
end)

RegisterNetEvent("illenium-appearance:client:openThemeEditor", function()
    themeEditorOpen = true
    SetNuiFocus(true, true)
    SetNuiFocusKeepInput(false)
    SendNuiMessage(json.encode({
        type = "appearance_open_theme_editor",
        payload = {}
    }))
end)

RegisterNUICallback("theme_close_editor", function(_, cb)
    cb(1)
    themeEditorOpen = false
    if not client.isCustomizing() then
        SetNuiFocus(false, false)
    end
end)

RegisterNUICallback("theme_get_all", function(_, cb)
    local result = lib.callback.await("illenium-appearance:server:v2:getThemes", false)
    cb(result or {})
end)

RegisterNUICallback("theme_save", function(data, cb)
    local result = lib.callback.await("illenium-appearance:server:v2:saveTheme", false, data and data.theme)
    cb(result or { ok = false })
end)

RegisterNUICallback("theme_apply_active", function(data, cb)
    local result = lib.callback.await("illenium-appearance:server:v2:applyTheme", false, data and data.id)
    cb(result or { ok = false })
end)

RegisterNUICallback("theme_delete", function(data, cb)
    local result = lib.callback.await("illenium-appearance:server:v2:deleteTheme", false, data and data.id)
    cb(result or { ok = false })
end)

AddEventHandler("onResourceStop", function(resource)
    if resource == GetCurrentResourceName() and themeEditorOpen then
        SetNuiFocus(false, false)
    end
end)

-- --- photo mode -------------------------------------------------------------

RegisterNUICallback("appearance_take_photo", function(_, cb)
    local enabled = lib.callback.await("illenium-appearance:server:v2:isPhotoEnabled", false)
    if not enabled then
        -- no webhook configured: the UI still flashes; nothing is uploaded
        cb({ ok = true, uploaded = false })
        return
    end

    if GetResourceState("screenshot-basic") ~= "started" then
        cb({ ok = false, reason = "screenshot-basic not running" })
        return
    end

    local done = false
    local ok, err = pcall(function()
        exports["screenshot-basic"]:requestScreenshot({ encoding = "jpg", quality = 0.9 }, function(data)
            if done then return end
            done = true
            if type(data) == "string" and #data > 100 then
                -- webhook stays server-side; ship the image up at ~2 MB/s
                TriggerLatentServerEvent("illenium-appearance:server:v2:uploadPhoto", 2000000, data)
                cb({ ok = true, uploaded = true })
            else
                cb({ ok = false, reason = "empty screenshot" })
            end
        end)
    end)

    if not ok then
        cb({ ok = false, reason = tostring(err) })
        return
    end

    -- screenshot-basic never calling back would leave the NUI hanging
    SetTimeout(10000, function()
        if not done then
            done = true
            cb({ ok = false, reason = "timeout" })
        end
    end)
end)

