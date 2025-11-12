import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  useTheme,
  useMediaQuery,
  Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import BtnEnter from "../Buttons/BtnEnter";
import BtnCreate from "../Buttons/BtnCreate";
import logo from "../../assets/logo.png";

const navLinks = [
  { label: "Головна" },
  { label: "Перевізникам" },
  { label: "Про нас" },
  { label: "Профіль перевізника", active: true },
];

export default function Header() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: "#fff", boxShadow: "none" }}>
        <Toolbar
          sx={{    
            width: '100%',
            maxWidth: { xs: "90%", md: "1284px" },
            px: { xs: 1, md: 6 }, 
            mx: "auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            minHeight: "78px",
          }}
        >
          <img src={logo} alt="Logo" width={167} height={47} />

          {isMobile ? (
            <IconButton
              onClick={toggleDrawer(true)}
              aria-label="menu"
              sx={{
                color: "#4640DE",
                ml: 1, 
              }}
            >
              <MenuIcon />
            </IconButton>
          ) : (
            <Box sx={{ display: "flex", gap: 3, alignItems: "center", position: "relative" }}>
              {navLinks.map((link, index) => (
                <Button
                  key={index}
                  sx={{
                    color: link.active ? "#4640DE" : "#515b6f",
                    textTransform: "none",
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    fontFamily: `'Rubik', sans-serif`,
                    fontWeight: 600,
                    fontSize: '16px',
                    "&:hover": { color: "#1976d2" },
                    ...(link.active && {
                      "&::after": {
                        content: '""',
                        position: "absolute",
                        bottom: -8,
                        left: 0,
                        width: "100%",
                        height: "4px",
                        backgroundColor: "#4640DE",
                      },
                    }),
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>
          )}

          {!isMobile && (
            <Box sx={{ display: "flex", gap: 2 }}>
              <BtnCreate />
              <BtnEnter />
            </Box>
          )}
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box
          sx={{ width: 250 }}
          role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
        >
          <List>
            {navLinks.map((link, index) => (
              <ListItemButton key={index}>
                <ListItemText
                  primary={link.label}
                  sx={{
                    color: link.active ? "#4640DE" : "#000",
                    "& .MuiListItemText-primary": { fontWeight: link.active ? "bold" : "normal" },
                  }}
                />
              </ListItemButton>
            ))}
          </List>
          <Divider />
          <Box sx={{ display: "flex", flexDirection: "column", p: 2, gap: 1 }}>
            <BtnCreate />
            <BtnEnter />
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
