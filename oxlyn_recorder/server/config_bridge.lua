

-- Bridges Customize fields the server.js needs at event time.
-- JS reads via GetConvar('oxlyn_recorder_<key>', '<default>').
SetConvar('oxlyn_recorder_ace_restricted', Customize.AceRestricted and 'true' or 'false')
SetConvar('oxlyn_recorder_command',        Customize.Command or 'shotmaker')

