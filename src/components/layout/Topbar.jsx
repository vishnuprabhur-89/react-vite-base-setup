import { AppBar, Toolbar, Typography, Button } from '@mui/material'
import { logout } from '../../utils/auth'
import { useNavigate } from 'react-router-dom'

export default function Topbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography sx={{ flexGrow: 1 }}>Real Estate CRM</Typography>
        <Button color="inherit" onClick={handleLogout}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  )
}
