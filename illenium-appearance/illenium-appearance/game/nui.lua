

local client = client

RegisterNUICallback("appearance_get_locales", function(_, cb)
    cb(Locales[GetConvar("illenium-appearance:locale", "en")].UI)
end)

RegisterNUICallback("appearance_get_settings", function(_, cb)
    cb({ appearanceSettings = client.getAppearanceSettings() })
end)

RegisterNUICallback("appearance_get_data", function(_, cb)
    Wait(250)
    local appearanceData = client.getAppearance()
    if appearanceData.tattoos then
        client.setPedTattoos(cache.ped, appearanceData.tattoos)
    end
    cb({ config = client.getConfig(), appearanceData = appearanceData })
end)

RegisterNUICallback("appearance_set_camera", function(camera, cb)
    cb(1)
    client.setCamera(camera)
end)

RegisterNUICallback("appearance_turn_around", function(_, cb)
    cb(1)
    client.pedTurn(cache.ped, 180.0)
end)

RegisterNUICallback("appearance_rotate_camera", function(direction, cb)
    cb(1)
    client.rotateCamera(direction)
end)

RegisterNUICallback("appearance_change_model", function(model, cb)
    local playerPed = client.setPlayerModel(model)

    SetEntityHeading(cache.ped, client.getHeading())
    SetEntityInvincible(playerPed, true)
    TaskStandStill(playerPed, -1)

    cb({
        appearanceSettings = client.getAppearanceSettings(),
        appearanceData = client.getPedAppearance(playerPed)
    })
end)

RegisterNUICallback("appearance_change_component", function(component, cb)
    client.setPedComponent(cache.ped, component)
    cb(client.getComponentSettings(cache.ped, component.component_id))
end)

RegisterNUICallback("appearance_change_prop", function(prop, cb)
    client.setPedProp(cache.ped, prop)
    cb(client.getPropSettings(cache.ped, prop.prop_id))
end)

RegisterNUICallback("appearance_change_head_blend", function(headBlend, cb)
    cb(1)
    client.setPedHeadBlend(cache.ped, headBlend)
end)

RegisterNUICallback("appearance_change_face_feature", function(faceFeatures, cb)
    cb(1)
    client.setPedFaceFeatures(cache.ped, faceFeatures)
end)

RegisterNUICallback("appearance_change_head_overlay", function(headOverlays, cb)
    cb(1)
    client.setPedHeadOverlays(cache.ped, headOverlays)
end)

RegisterNUICallback("appearance_change_hair", function(hair, cb)
    client.setPedHair(cache.ped, hair)
    cb(client.getHairSettings(cache.ped))
end)

RegisterNUICallback("appearance_change_eye_color", function(eyeColor, cb)
    cb(1)
    client.setPedEyeColor(cache.ped, eyeColor)
end)

RegisterNUICallback("appearance_apply_tattoo", function(data, cb)
    local paid = not data.tattoo or not Config.ChargePerTattoo or lib.callback.await("illenium-appearance:server:payForTattoo", false, data.tattoo)
    if paid then
        client.addPedTattoo(cache.ped, data.updatedTattoos or data)
    end
    cb(paid)
end)

RegisterNUICallback("appearance_preview_tattoo", function(previewTattoo, cb)
    cb(1)
    if previewTattoo.tattoo then
        client.setPreviewTattoo(cache.ped, previewTattoo.data, previewTattoo.tattoo)
    else
        -- clear preview: re-apply only what is actually applied
        client.setPedTattoos(cache.ped, previewTattoo.data or {})
    end
end)

RegisterNUICallback("appearance_delete_tattoo", function(data, cb)
    cb(1)
    client.removePedTattoo(cache.ped, data)
end)

RegisterNUICallback("appearance_wear_clothes", function(dataWearClothes, cb)
    cb(1)
    client.wearClothes(dataWearClothes.data, dataWearClothes.key)
end)

RegisterNUICallback("appearance_remove_clothes", function(clothes, cb)
    cb(1)
    client.removeClothes(clothes)
end)

RegisterNUICallback("appearance_save", function(appearance, cb)
    cb(1)
    client.wearClothes(appearance, "head")
    client.wearClothes(appearance, "body")
    client.wearClothes(appearance, "bottom")
    client.exitPlayerCustomization(appearance)
end)

RegisterNUICallback("appearance_exit", function(_, cb)
    cb(1)
    client.exitPlayerCustomization()
end)

RegisterNUICallback("rotate_left", function(_, cb)
    cb(1)
    client.pedTurn(cache.ped, 10.0)
end)

RegisterNUICallback("rotate_right", function(_, cb)
    cb(1)
    client.pedTurn(cache.ped, -10.0)
end)

-- Mouse drag rotation - rotate by delta amount
RegisterNUICallback("appearance_rotate_ped", function(delta, cb)
    cb(1)
    client.pedTurn(cache.ped, delta)
end)

RegisterNUICallback("get_theme_configuration", function(_, cb)
    cb(Config.Theme)
end)

-- ============================================================================
-- REDLINE v2 callbacks
-- ============================================================================

RegisterNUICallback("appearance_set_heading", function(data, cb)
    cb(1)
    local delta = tonumber(data and data.delta)
    if delta and delta == delta then
        client.setHeadingDelta(math.max(-90.0, math.min(90.0, delta)))
    end
end)

RegisterNUICallback("appearance_camera_orbit", function(data, cb)
    cb(1)
    local delta = tonumber(data and data.delta)
    if delta and delta == delta then
        client.cameraOrbit(math.max(-90.0, math.min(90.0, delta)))
    end
end)

RegisterNUICallback("appearance_camera_adjust", function(data, cb)
    cb(1)
    if data and data.reset then
        client.cameraAdjust(0, 0, true)
        return
    end
    local zoom = tonumber(data and data.zoom) or 0
    local height = tonumber(data and data.height) or 0
    if zoom ~= zoom then zoom = 0 end
    if height ~= height then height = 0 end
    client.cameraAdjust(
        math.max(-0.5, math.min(0.5, zoom)),
        math.max(-0.25, math.min(0.25, height))
    )
end)

RegisterNUICallback("appearance_turntable", function(data, cb)
    cb(1)
    client.setTurntable(data and data.enabled)
end)

RegisterNUICallback("appearance_set_light", function(data, cb)
    cb(1)
    client.setLightPreset(data and data.preset or "default")
end)

RegisterNUICallback("appearance_set_pose", function(data, cb)
    cb(1)
    local id = data and data.id
    client.setPose(id ~= "none" and id or nil)
end)

RegisterNUICallback("appearance_preview_original", function(data, cb)
    client.previewOriginal(data and data.enabled, data and data.current)
    cb(1)
end)

RegisterNUICallback("appearance_apply_full", function(appearance, cb)
    client.applyAppearanceFull(appearance)
    cb({ appearanceSettings = client.getAppearanceSettings() })
end)

-- --- outfit wardrobe (relays to the server) ---------------------------------

RegisterNUICallback("appearance_get_outfits", function(_, cb)
    local outfits = lib.callback.await("illenium-appearance:server:getOutfits", false) or {}
    local rows = {}
    for i = 1, #outfits do
        rows[#rows + 1] = { id = outfits[i].id, name = outfits[i].name, model = outfits[i].model }
    end
    cb({ outfits = rows })
end)

RegisterNUICallback("appearance_apply_outfit", function(data, cb)
    local outfits = lib.callback.await("illenium-appearance:server:getOutfits", false) or {}
    local outfit
    for i = 1, #outfits do
        if outfits[i].id == data.id then
            outfit = outfits[i]
            break
        end
    end
    if not outfit then
        cb({})
        return
    end
    local components = outfit.components
    local props = outfit.props
    if type(components) == "string" then components = json.decode(components) end
    if type(props) == "string" then props = json.decode(props) end
    client.setPedComponents(cache.ped, components)
    client.setPedProps(cache.ped, props)
    cb({
        appearanceData = client.getPedAppearance(cache.ped),
        appearanceSettings = client.getAppearanceSettings()
    })
end)

RegisterNUICallback("appearance_save_outfit", function(data, cb)
    local name = tostring(data and data.name or ""):gsub("^%s+", ""):gsub("%s+$", ""):sub(1, 50)
    if name == "" then
        cb({ ok = false })
        return
    end
    local appearance = client.getPedAppearance(cache.ped)
    local result = lib.callback.await("illenium-appearance:server:v2:saveOutfit", false, name, appearance.model, appearance.components, appearance.props)
    cb(result or { ok = false })
end)

RegisterNUICallback("appearance_delete_outfit", function(data, cb)
    local result = lib.callback.await("illenium-appearance:server:v2:deleteOutfit", false, data and data.id)
    cb(result or { ok = false })
end)

RegisterNUICallback("appearance_generate_outfit_code", function(data, cb)
    local code = lib.callback.await("illenium-appearance:server:generateOutfitCode", false, data and data.id)
    cb({ code = code })
end)

RegisterNUICallback("appearance_import_outfit_code", function(data, cb)
    local name = tostring(data and data.name or ""):sub(1, 50)
    local code = tostring(data and data.code or ""):sub(1, 50)
    if name == "" or code == "" then
        cb({ ok = false })
        return
    end
    local ok = lib.callback.await("illenium-appearance:server:importOutfitCode", false, name, code)
    if not ok then
        cb({ ok = false })
        return
    end
    local outfits = lib.callback.await("illenium-appearance:server:getOutfits", false) or {}
    local rows = {}
    for i = 1, #outfits do
        rows[#rows + 1] = { id = outfits[i].id, name = outfits[i].name, model = outfits[i].model }
    end
    cb({ ok = true, outfits = rows })
end)

