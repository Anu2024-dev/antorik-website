import React from "react";
import {
    Drawer,
    Box,
    Typography,
    IconButton,
    Divider,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import { useNavigate } from "react-router-dom";
import { menuItems } from "../assets/data/MenuItems";
const Sidebar = ({ open, onClose, darkMode }) => {
    const navigate = useNavigate();

    return (
        <Drawer
            anchor="left"
            open={open}
            onClose={onClose}
            sx={{
                "& .MuiDrawer-paper": {
                    width: 270,
                    backgroundColor: darkMode ? "#111827" : "#c8def4",
                    color: darkMode ? "#fff" : "#111827",
                },
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    p: 2,
                }}
            >
                <Typography fontWeight={700} letterSpacing={3}>
                    SATSANG
                </Typography>

                <IconButton onClick={onClose} sx={{ color: "inherit" }}>
                    <CloseIcon />
                </IconButton>
            </Box>

            <Divider />

            {/* Menu */}
            <List>
                {menuItems.map((item) => (
                    <ListItemButton
                        key={item.name}
                        onClick={() => {
                            navigate(item.path)
                            onClose();
                        }}
                        sx={{
                            mx: 1,
                            my: 0.5,
                            borderRadius: 2,
                        }}
                    >
                        <ListItemIcon sx={{ color: "inherit", minWidth: 42 }}>
                            {item.icon}
                        </ListItemIcon>

                        <ListItemText primary={item.name} />
                    </ListItemButton>
                ))}
            </List>

            <Box sx={{ flexGrow: 1 }} />

            <Divider />

            {/* Settings */}
            <List>
                <ListItemButton sx={{ mx: 1, borderRadius: 2 }}>
                    <ListItemIcon sx={{ color: "inherit", minWidth: 42 }}>
                        <SettingsOutlinedIcon />
                    </ListItemIcon>

                    <ListItemText primary="Settings" />
                </ListItemButton>
            </List>
        </Drawer>
    );
};

export default Sidebar;