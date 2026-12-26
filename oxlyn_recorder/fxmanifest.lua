

fx_version 'cerulean'
game 'gta5'
lua54 'yes'

name 'oxlyn_recorder'
description 'Oxlyn Recorder — clothing thumbnail studio for Oxlyn Appearance (Appearance System V1)'
author 'Oxlyn'
version '1.0.2'

shared_scripts {
    'Customize.lua',
}

client_scripts {
    'client/client.lua',
}

server_scripts {
    'server/config_bridge.lua',
    'server/server.js',
}

ui_page 'resources/build/index.html'

files {
    'resources/build/index.html',
    'resources/build/**/*',
    'shots/**/*',
}

dependencies {
    'screenshot-basic',
    'yarn'
}

-- Escrow edition: configuration, the convar bridge and docs stay editable.
-- The capture engine (client/client.lua, server/server.js) and the compiled
-- UI (resources/build) are protected.
escrow_ignore {
    'fxmanifest.lua',
    'Customize.lua',
    'server/config_bridge.lua',
    'package.json',
    '*.md',
    '*.txt',
}

dependency '/assetpacks'

