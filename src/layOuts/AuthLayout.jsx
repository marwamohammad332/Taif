import React from 'react'
import { Outlet } from 'react-router'
import AuthNavBar from '../component/AuthNavBar'

export default function AuthLayout() {
  return (
    <>
    <Outlet />
    </>
  )
}
