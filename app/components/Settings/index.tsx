import React from 'react'
import { Link } from 'react-router'

import ScreenModePage from './SelectScreenMode'
import SelectScreenSize from './SelectScreenSize'

export interface Props {

}

declare global {
  interface Window {
    electronAPI: {
      setWindowMode: (mode: 'fullscreen' | 'borderless' | 'windowed') => void;
      setResolution: (w: number, h: number) => void;
    }
  }
}

const screenModeList = [
  {
    id: 1,
    name: 'Полноэкранный',
    mode: 'fullscreen'
  },
  {
    id: 2,
    name: 'В окне без рамки',
    mode: 'borderless'
  },
  {
    id: 3,
    name: 'В окне с рамкой',
    mode: 'windowed'
  },    
]

const screenSizeList = [
  {
    id: 1,
    w: 1920,
    h: 1080,
    name: '1920x1080'
  },
  {
    id: 2,
    w: 1600,
    h: 900,
    name: '1600x900'
  },
  {
    id: 3,
    w: 1366,
    h: 768,
    name: '1366x768'
  },    
  {
    id: 3,
    w: 1280,
    h: 720,
    name: '1280x720'
  }
]

export default function Settings() {
  const [screenMode, setScreenMode] = React.useState('fullscreen')
  const [resolution, setResolution] = React.useState('1280x720')

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedMode = event.target.value as 'fullscreen' | 'borderless' | 'windowed';
    
    if (window.electronAPI) {
      window.electronAPI.setWindowMode(selectedMode);
    } else {
      console.warn("Electron API не найден");
    }
  };

  const handleSelectResolution = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedScreenSize = event.target.value as string;
    const findScreenSizeToWidthAndHeight = screenSizeList.find(item => item.name === selectedScreenSize)
    
    if (window.electronAPI && findScreenSizeToWidthAndHeight) {
      window.electronAPI.setResolution(findScreenSizeToWidthAndHeight.w, findScreenSizeToWidthAndHeight.h);
    } else {
      console.warn("Electron API не найден");
    }
  };

  return (
    <div>
      <div style={{ display: 'flex' }}>
        <div>     
          <div>Разрешение экрана</div>
          <select onChange={handleSelectResolution} defaultValue="1280x720">
            {screenSizeList.map((screenSizeItem) => (
              <SelectScreenSize screenSizeItem={screenSizeItem} />
            ))}
          </select>
        </div>
        <div>     
          <div>Режим отображения</div>
          <select onChange={handleSelectChange} defaultValue="fullscreen">
            {screenModeList.map((screenModeItem) => (
              <ScreenModePage screenModeItem={screenModeItem} setScreenMode={setScreenMode} screenMode={screenMode} />
            ))}
          </select>
        </div>
      </div>
      <div>
        <Link to='/'>
            Выйти
        </Link>
      </div>
    </div>
  )
}