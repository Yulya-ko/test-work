import { Box, Typography, Breadcrumbs, Link } from "@mui/material";
import truckIcon from "../../assets/truck.png";
import icon1 from "../../assets/main-icons/Icon.svg";
import icon2 from "../../assets/main-icons/call.svg";
import IconsCard from "./IconsCard";

export default function Main() {
  return (
    <Box
      sx={{
        backgroundColor: "#f8f8fd",
        height: { xs: "auto", md: "328px" },
        pt: { xs: 2, sm: 3, md: "40px" },
        pb: { xs: 4, md: 0 },
      }}
    >
      <Box
        sx={{
          maxWidth: { xs: "90%", md: "1284px" },
          width: '100%',
          px: { xs: 2, sm: 4, md: "78px" },
          mx: "auto",
        }}
      >
        <Breadcrumbs
          aria-label="breadcrumb"
          sx={{ 
            mb: { xs: 2, sm: 3 }, 
            fontFamily: `'Rubik', sans-serif`,
            fontWeight: 400, 
            color: '#7c8493',
            fontSize: { xs: "14px", sm: "14px", md: "16px" } }}
        >
          <Link underline="hover" color="inherit" href="/main">
            Головна
          </Link>
          <Link underline="hover" color="inherit" href="/profile">
            Профіль перевізника
          </Link>
          <Typography color="#25324b">Stripe</Typography>
        </Breadcrumbs>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "center", sm: "flex-start" },
            justifyContent: { xs: "center", sm: "flex-start" },
            gap: { xs: 2, sm: 3, md: "33px" },
            mt: { xs: 2, sm: 3, md: "59px" },
            textAlign: { xs: "center", sm: "left" },
          }}
        >
          <Box
            sx={{
              width: { xs: 90, sm: 130, md: 171 },
              height: { xs: 90, sm: 130, md: 171 },
              backgroundImage: `url(${truckIcon})`,
              backgroundRepeat: "no-repeat",
              backgroundSize: "cover",
              borderRadius: "50%",
              flexShrink: 0,
            }}
          />

          <Box sx={{ width: "100%" }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "center", sm: "center" },
                gap: { xs: 1, sm: 2, md: "12px" },
              }}
            >
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: "26px", sm: "32px", md: "48px" },
                  fontFamily: `'Lato', sans-serif`,
                  color: '#25324b',
                  fontWeight: 800,
                }}
              >
                Stripe
              </Typography>
              <Box
                sx={{
                  border: "1px solid #4640DE",
                  width: { xs: "100px", sm: "110px" },
                  height: "34px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  px: 2,
                  mt: { xs: 1, sm: 0 },
                  fontFamily: `'Rubik', sans-serif`,
                  fontWeight: 400, 
                  fontSize: '16px',
                  color: '#4640de'
                }}
              >
                43 Поїздок
              </Box>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: { xs: 1, sm: 3, md: "33px" },
                mt: "12px",
                alignItems: { xs: "center", sm: "flex-start" },
                flexWrap: "wrap",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <img src={icon1} alt="Website" width={24} height={24} />
                <Typography
                  sx={{
                    wordBreak: "break-all",
                    fontSize: { xs: "14px", sm: "14px", md: "16px" },
                    fontFamily: `'Rubik', sans-serif`,
                    fontWeight: 600, 
                    color: '#4640de'
                  }}
                >
                  https://stripe.com
                </Typography>
              </Box>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <img src={icon2} alt="Phone" width={24} height={24} />
                <Typography
                  sx={{ 
                    fontSize: { xs: "14px", sm: "14px", md: "16px" },
                    fontFamily: `'Rubik', sans-serif`,
                    fontWeight: 600, 
                    color: '#4640de'
                }}>
                  +38 (073) 555 55 55
                </Typography>
              </Box>
            </Box>

            <IconsCard />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
