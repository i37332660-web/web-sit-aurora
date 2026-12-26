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
    local separator = string.rep("-", 63)
    print("\n^7" .. separator)
    print(" ^1[OTHERPLANET] op-clothing: WRONG RESOURCE NAME")
    print(" ^7Expected: ^2" .. RESOURCE_NAME)
    print(" ^7Actual:   ^1" .. tostring(currentResource))
    print(" ^5Rename the resource folder back to \"" .. RESOURCE_NAME .. "\" and restart.")
    print("^7" .. separator .. "\n")
    return
end

OPC = OPC or {}
OPC.RESOURCE_NAME = RESOURCE_NAME

-- IsDuplicityVersion() is called, so IS_SERVER is a real boolean on both sides.
OPC.IS_SERVER = IsDuplicityVersion ~= nil and IsDuplicityVersion() == true
OPC.IS_CLIENT = not OPC.IS_SERVER

OPC.SHOP_TYPES = {
    clothing = "clothing",
    barber = "barber",
    tattoo = "tattoo",
}

OPC.COMPONENTS = {
    face = 0,
    mask = 1,
    hair = 2,
    torso = 3,
    pants = 4,
    bag = 5,
    shoes = 6,
    accessory = 7,
    undershirt = 8,
    armor = 9,
    decals = 10,
    jacket = 11,
}

OPC.PROPS = {
    hat = 0,
    glasses = 1,
    ears = 2,
    watch = 6,
    bracelet = 7,
}

OPC.COMPONENT_IDS = { 1, 3, 4, 5, 6, 7, 8, 9, 10, 11 }

OPC.PROP_IDS = { 0, 1, 2, 6, 7 }

OPC.HEAD_OVERLAYS = {
    blemishes = 0,
    beard = 1,
    eyebrows = 2,
    ageing = 3,
    makeup = 4,
    blush = 5,
    complexion = 6,
    sundamage = 7,
    lipstick = 8,
    moles = 9,
    chesthair = 10,
    bodyblem = 11,
}

OPC.HEAD_OVERLAY_COUNT = 12

OPC.OVERLAY_PALETTE = {
    hair = 1,
    makeup = 2,
}

OPC.FACE_FEATURES = {
    "noseWidth",
    "noseHeight",
    "noseLength",
    "noseBridge",
    "noseTip",
    "noseBridgeShift",
    "browHeight",
    "browWidth",
    "cheekboneHeight",
    "cheekboneWidth",
    "cheeksWidth",
    "eyes",
    "lips",
    "jawWidth",
    "jawHeight",
    "chinLength",
    "chinPosition",
    "chinWidth",
    "chinShape",
    "neckWidth",
}

OPC.TATTOO_ZONES = {
    "ZONE_HEAD",
    "ZONE_TORSO",
    "ZONE_LEFT_ARM",
    "ZONE_RIGHT_ARM",
    "ZONE_LEFT_LEG",
    "ZONE_RIGHT_LEG",
    "ZONE_HAIR",
}

OPC.NET = {
    SaveAppearance = "opc:server:saveAppearance",
    Purchase = "opc:server:purchase",
    SaveOutfit = "opc:server:saveOutfit",
    DeleteOutfit = "opc:server:deleteOutfit",
    SaveJobOutfit = "opc:server:saveJobOutfit",
    DeleteJobOutfit = "opc:server:deleteJobOutfit",
    UpdateJobOutfit = "opc:server:updateJobOutfit",
    UploadThumbnail = "opc:server:uploadThumbnail",
    ReloadThumbStore = "opc:server:reloadThumbStore",
    ApplyAppearance = "opc:client:applyAppearance",
    ApplyAppearanceTarget = "opc:client:applyAppearanceTarget",
    ApplyClothingTarget = "opc:client:applyClothingTarget",
    Notify = "opc:client:notify",
    ThumbReady = "opc:client:thumbReady",
    ThumbStoreReloaded = "opc:client:thumbStoreReloaded",
}

OPC.CB = {
    GetAppearance = "opc:cb:getAppearance",
    GetOutfits = "opc:cb:getOutfits",
    Purchase = "opc:cb:purchase",
    SaveOutfit = "opc:cb:saveOutfit",
    CanOpenShop = "opc:cb:canOpenShop",
    CaptureThumbnail = "opc:cb:captureThumbnail",
    GetCustomPedContext = "opc:cb:getCustomPedContext",
    CustomPedAdminPayload = "opc:cb:customPedAdminPayload",
    OpenJobLocker = "opc:cb:openJobLocker",
    LockerAdminPayload = "opc:cb:lockerAdminPayload",
    WearJobOutfit = "opc:cb:wearJobOutfit",
    SaveJobOutfit = "opc:cb:saveJobOutfit",
    DeleteJobOutfit = "opc:cb:deleteJobOutfit",
    UpdateJobOutfit = "opc:cb:updateJobOutfit",
    GetThumbCdnMap = "opc:cb:getThumbCdnMap",
    GetThumbDoneKeys = "opc:cb:getThumbDoneKeys",
}

OPC.NUI = {
    SetVisible = "opc:clothing:setVisible",
    SetData = "opc:clothing:setData",
    SetLanguage = "opc:clothing:setLanguage",
    UpdatePrice = "opc:clothing:updatePrice",
    OpenGallery = "opc:clothing:openGallery",
    CloseGallery = "opc:clothing:closeGallery",
    OpenAdmin = "opc:clothing:openAdmin",
    CloseAdmin = "opc:clothing:closeAdmin",
    SetAdminVisible = "opc:clothing:setAdminVisible",
    UpdateAdmin = "opc:clothing:updateAdmin",
    OpenShopAdmin = "opc:clothing:openShopAdmin",
    CloseShopAdmin = "opc:clothing:closeShopAdmin",
    UpdateGalleryThumb = "opc:admin:thumbUpdated",
    ClearThumbInline = "opc:admin:clearThumbInline",
    OpenLocker = "opc:clothing:openLocker",
    SetLockerVisible = "opc:clothing:setLockerVisible",
    SetLockerData = "opc:clothing:setLockerData",
    ThumbProgress = "opc:thumbs:progress",
    ThumbAdjustOpen = "opc:thumbs:adjustOpen",
}

--[[
    ╔══════════════════════════════════════════════╗
    ║                                              ║
    ║          Cleaned & Fixed by Foxy.al          ║
    ║                                              ║
    ║             Posted by Fivevault.net          ║
    ║                                              ║
    ╚══════════════════════════════════════════════╝
]]
