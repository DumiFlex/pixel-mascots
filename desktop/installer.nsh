; The app takes its lines out of the settings of Claude, Codex and OpenCode before it goes. Not while it is only replaced by a
; newer one: then they stay.
!macro customUnInstall
  ${ifNot} ${isUpdated}
    ExecWait '"$INSTDIR\${APP_EXECUTABLE_FILENAME}" --forget-tools'
  ${endIf}
!macroend
