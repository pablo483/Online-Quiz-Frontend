import React from 'react'
import { useAuth } from '../context/authContext'

const Dashboard = () => {
    const { getUserId, getRole } = useAuth()
    const userId = getUserId && getUserId()
    const dashboardRole = getRole && getRole()
    const dashboardUrl = `http://localhost:8502/?id=${encodeURIComponent(userId)}&role=${dashboardRole}`
    console.log(dashboardUrl)
  return (
    <div>Dashboard</div>
  )
}

export default Dashboard