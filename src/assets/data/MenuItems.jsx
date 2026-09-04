import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import MusicNoteOutlinedIcon from "@mui/icons-material/MusicNoteOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import CollectionsBookmarkOutlinedIcon from "@mui/icons-material/CollectionsBookmarkOutlined";
export const menuItems = [
    { name: "Home", path: '/', icon: <HomeOutlinedIcon /> },
    { name: "Music", path: '/music', icon: <MusicNoteOutlinedIcon /> },
    { name: "Books", path: '/books', icon: <MenuBookOutlinedIcon /> },
    { name: "Poems", icon: <EditOutlinedIcon /> },
    { name: "Alochona patrika", icon: <MenuBookOutlinedIcon /> },
    { name: "Artists", path: '/artist', icon: <PeopleOutlineIcon /> },
    { name: "New Collections", icon: <CollectionsBookmarkOutlinedIcon /> },
];