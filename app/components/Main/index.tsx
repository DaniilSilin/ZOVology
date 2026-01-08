import { Link } from "react-router";
import React from 'react'

export interface Props {

}

export default function Main() {
  return (
    <div>
      <div>Пройти тест</div>
      <Link to='/settings'>
        Настройки
      </Link>
      <div>Выход</div>
    </div>
  )
}