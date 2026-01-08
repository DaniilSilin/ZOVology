import React from 'react'

export interface Props {
  screenSizeItem: any
}

export default function SelectScreenSize({ screenSizeItem }:Props) {
  return (
    <option value={screenSizeItem.name}>
      {screenSizeItem.name}
    </option>
  )
}