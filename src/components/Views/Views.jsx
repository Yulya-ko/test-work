import { Box, Typography } from "@mui/material";
import BtnView from "../Buttons/BtnView";
import CardView from "./CardView";

function Views() {
  return (
    <Box
      sx={{
        backgroundColor: "#f8f8fd",
        pt: { xs: '40px', md: '72px'},
        pb: '42px'
      }}
    >
    <Box
      sx={{
        maxWidth: { xs: "90%", md: "1284px" },
        width: '100%',
        px: { xs: "16px", sm: "24px", md: "78px" },
        mt: { xs: "40px", sm: "56px", md: "72px" },
        mx: "auto",
        mb: { xs: "32px", md: "45px" },
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "flex-start", md: "flex-start" },
        gap: { xs: "24px", md: "32px" },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          maxWidth: { xs: "100%", md: "422px" },
        }}
      >
        <Typography
          variant="h1a"
          sx={{
            mb: { xs: "16px", md: "22px" },
            fontSize: { xs: "24px", sm: "32px", md: "48px" },
            fontFamily: `'Lato', sans-serif`,
            fontWeight: 800, 
            color: '#25324b',
            whiteSpace: { xs: "normal", md: "nowrap" },
          }}
        >
          Що <Box component="span" sx={{ color: "#26a4ff" }}>кажуть люди?</Box>
        </Typography>

        <Typography
          variant="body2b"
          sx={{
            mb: { xs: "24px", md: "42px" },
            fontSize: { xs: "14px", sm: "15px", md: "16px" },
            width: "100%",
            fontFamily: `'Rubik', sans-serif`,
            fontWeight: 400, 
            lineHeight: 1.6,
            color: '#25324b'
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </Typography>

        <BtnView />
      </Box>

      <Box
        sx={{
          width: "100%",
        }}
      >
        <CardView />
      </Box>
    </Box>
    </Box>
  );
}

export default Views;
