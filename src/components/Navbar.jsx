import React, { useState } from "react";
import {
    AppBar,
    Toolbar,
    IconButton,
    Typography,
    Box,
    InputBase,
    Badge,
    Menu,
    MenuItem,
} from "@mui/material";
import Sidebar from "./Sidebar";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";

const Navbar = () => {
    const [darkMode, setDarkMode] = useState(false);
    const [profileAnchor, setProfileAnchor] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const openProfile = (e) => setProfileAnchor(e.currentTarget);
    const closeProfile = () => setProfileAnchor(null);

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                backgroundColor: darkMode ? "#111827" : "#c8def4",
                color: darkMode ? "#ffffff" : "#111827",
                borderBottom: "1px solid",
                borderColor: darkMode ? "#374151" : "#e5e7eb",
            }}
        >
            <Toolbar sx={{ gap: 2 }}>

                {/* Menu */}
                <IconButton
                    sx={{ color: "inherit" }}
                    aria-label="open sidebar"
                    onClick={() => setSidebarOpen(true)}
                >
                    <MenuIcon />
                </IconButton>

                {/* Logo */}
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 700,
                        letterSpacing: "3px",
                        mr: 2,
                    }}
                >
                    SATSANG
                </Typography>

                {/* Search */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        backgroundColor: darkMode ? "#1f2937" : "#f3f4f6",
                        borderRadius: "30px",
                        px: 2,
                        width: { xs: "150px", sm: "280px", md: "350px" },
                    }}
                >
                    <SearchIcon sx={{ color: "gray", mr: 1 }} />

                    <InputBase
                        placeholder="Search music, books, poems..."
                        sx={{ width: "100%", color: darkMode ? "#f2f5fa" : "#010101", }}
                    />
                </Box>

                <Box sx={{ flexGrow: 1 }} />

                {/* Dark / Light */}
                <IconButton
                    onClick={() => setDarkMode(!darkMode)}
                    sx={{ color: "inherit" }}
                >
                    {darkMode ? (
                        <LightModeOutlinedIcon />
                    ) : (
                        <DarkModeOutlinedIcon />
                    )}
                </IconButton>

                {/* Notification */}
                <IconButton sx={{ color: "inherit" }}>
                    <Badge badgeContent={3} color="error">
                        <NotificationsOutlinedIcon />
                    </Badge>
                </IconButton>

                {/* Profile */}
                <IconButton
                    onClick={openProfile}
                    sx={{ color: "inherit" }}
                >
                    <AccountCircleOutlinedIcon />
                </IconButton>

                {/* Profile Menu */}
                <Menu
                    anchorEl={profileAnchor}
                    open={Boolean(profileAnchor)}
                    onClose={closeProfile}
                >
                    <MenuItem onClick={closeProfile}>Profile</MenuItem>
                    <MenuItem onClick={closeProfile}>My Account</MenuItem>
                    <MenuItem onClick={closeProfile}>Logout</MenuItem>
                </Menu>

            </Toolbar>
            <Sidebar
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                darkMode={darkMode}
            />
        </AppBar>

    );
};

export default Navbar;