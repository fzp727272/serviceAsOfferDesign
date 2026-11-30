-- 取本脚本所在目录，作为所有窗格的初始工作目录
set scriptPath to (path to me) as text
set AppleScript's text item delimiters to ":"
set pathItems to text items of scriptPath
set dirText to (items 1 thru -2 of pathItems) as text
set AppleScript's text item delimiters to ""
set scriptDir to POSIX path of (dirText & ":")

tell application "Ghostty"
    activate

    -- 普通窗格配置：只设工作目录
    set cfg to new surface configuration
    set initial working directory of cfg to scriptDir
    set initial input of cfg to "cd " & quoted form of scriptDir & return

    -- 第一列窗格配置：工作目录 + 自动启动 copilot
    set cfgCopilot to new surface configuration
    set initial working directory of cfgCopilot to scriptDir
    set initial input of cfgCopilot to "cd " & quoted form of scriptDir & " && copilot" & return

    set win to new window with configuration cfgCopilot
    set root to terminal 1 of selected tab of win

    -- 横向切成4列（第1列用 copilot 配置，其余用普通配置）
    set c2 to split root direction right with configuration cfg
    set c3 to split c2 direction right with configuration cfg
    set c4 to split c3 direction right with configuration cfg

    -- 每列再增加1个窗格，共8个窗格；只有第一个窗格运行 copilot
    set p2 to split root direction down with configuration cfg

    -- 其余3列各增加1个窗格，保持普通 shell
    repeat with col in {c2, c3, c4}
        set r2 to split col direction down with configuration cfg
    end repeat
end tell
