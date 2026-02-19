import { AppBar, Toolbar, Typography, Drawer, List, ListItem, ListItemText } from "@mui/material";
import { useNavigate } from "react-router-dom";

const drawerWidth = 200;

export default function Layout({ children }) {
  const navigate = useNavigate();

  return (
    <div style={{ display: "flex" }}>
      <AppBar position="fixed" sx={{ zIndex: 1201 }}>
        <Toolbar>
          <Typography variant="h6">
            Personalized Learning System
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{ width: drawerWidth }}
      >
        <Toolbar />
        <List>
          <ListItem button onClick={() => navigate("/dashboard")}>
            <ListItemText primary="Dashboard" />
          </ListItem>
          <ListItem button onClick={() => navigate("/quiz")}>
            <ListItemText primary="Attempt Quiz" />
          </ListItem>
        </List>
      </Drawer>

      <main style={{ marginLeft: drawerWidth, padding: 20, width: "100%" }}>
        <Toolbar />
        {children}
      </main>
    </div>
  );
}
