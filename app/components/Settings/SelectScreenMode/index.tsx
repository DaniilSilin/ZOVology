import React from 'react'

export interface Props {
  screenModeItem: any
  screenMode: string
  setScreenMode: (value: string) => void
}

export default function ScreenModePage({ screenModeItem, setScreenMode, screenMode }: Props) { 
  // const handleSetMode = (mode: 'fullscreen' | 'borderless' | 'windowed') => {
  //   if (window.electronAPI) {
  //     window.electronAPI.setWindowMode(mode);
  //   } else {
  //     console.warn("Electron API не найден. Эта функция работает только в приложении.");
  //   }
  // };


  return (
    <option value={screenModeItem.mode}>
      {screenModeItem.name}
    </option>
  )
}