import { Drawer, List, ListItem, ListItemText } from '@mui/material'

const DRAWER_WIDTH = 240;

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
        },
      }}
    >
      <List>
        <ListItem button>
          <ListItemText primary="Leads" />
        </ListItem>
      </List>
    </Drawer>
  )
}
