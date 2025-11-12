import { Box, Typography } from "@mui/material";
import { icons } from "../../data/icons";

function IconsCard() {
  return (
    <Box
      sx={{
        display: "flex",
        gap: { xs: "16px", sm: "24px", md: "32px" },
        flexWrap: "wrap",
        flexDirection: { xs: 'column', sm: 'row', md: 'row'},
        justifyContent: { xs: "center", md: "center" },
        alignItems: { xs: "flex-start", md: 'center'},
        mt: "24px",
      }}>
      {icons.map((item, index) => (
        <Box
          key={index}
          sx={{
            display: "flex",
            alignItems: "center",
            gap: { xs: 1, sm: 1.5, md: 2 },
            flex: { xs: "1 1 100%", sm: "1 1 45%", md: "auto" }, 
          }}
        >
          <Box
            sx={{
              width: { xs: 36, sm: 40, md: 44 },
              height: { xs: 36, sm: 40, md: 44 },
              borderRadius: "50%",
              backgroundColor: "#f5f5f5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <img
              src={item.icon}
              alt={item.title}
              width={18}
              height={23}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              lineHeight: 1.4,
            }}
          >
            <Typography
              variant="body2g"
              sx={{ fontSize: { xs: "0.85rem", sm: "0.9rem", md: "1rem" } }}
            >
              {item.title}
            </Typography>
            <Typography
              variant="body4a"
              sx={{ fontSize: { xs: "0.75rem", sm: "0.8rem", md: "0.875rem" } }}
            >
              {item.text}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
}

export default IconsCard;
Box