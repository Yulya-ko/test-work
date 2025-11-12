import { Box, Typography, Avatar, Stack } from "@mui/material";
import { drivers } from "../../data/drivers";
import icon1 from "../../assets/linkedin.svg";
import icon2 from "../../assets/instagram.svg";

function OurDrivers() {
  return (
    <Box
      sx={{
        maxWidth: { xs: "70%", md: "1284px" },
        width: '100%',
        px: { xs: "16px", sm: "24px", md: "78px" },
        mt: { xs: "40px", sm: "56px", md: "72px" },
        mx: "auto",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          mb: { xs: "24px", md: "11px" },
          gap: { xs: "8px", sm: 0 },
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "20px", sm: "24px", md: "32px" },
            fontFamily: `'Lato', sans-serif`,
            fontWeight: 800,
            color: '#25324b',
            lineHeight: 1.2
          }}
        >
          Наші водії
        </Typography>
        <Typography
          variant="body4"
          sx={{
            fontSize: { xs: "14px", sm: "16px" },
            fontFamily: `'Rubik', sans-serif`,
            fontWeight: 600, 
            color: '#4640de'
          }}
        >
          Усі країни (7)
        </Typography>
      </Box>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 2, sm: 2 }}
        useFlexGap
        flexWrap={{xs: "wrap", md: 'nowrap'}}
        justifyContent={{ xs: "center", sm: "center", md: "flex-start" }}
        alignItems="center"
      >
        {drivers.map((driver, index) => (
          <Box
            key={index}
            sx={{
              width: { xs: "100%", sm: "45%", md: 225 },
              maxHeight: 243,
              p: { xs: "16px", sm: "20px", md: "24px" },
              border: "1px solid #d6ddeb",
              borderRadius: "4px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              transition: "0.3s",
              "&:hover": {
                transform: { md: "translateY(-4px)" },
              },
            }}
          >
            <Avatar
              src={driver.image}
              alt={driver.name}
              sx={{ width: 80, height: 80, mb: "16px" }}
            />
            <Typography
              variant="body5"
              mb="4px"
              sx={{
                fontSize: { xs: "14px", sm: "16px", md: "18px" },
                fontFamily: `'Rubik', sans-serif`,
                fontWeight: 600,
                lineHeight: 1.6,
                color: '#25324b'
              }}
            >
              {driver.name}
            </Typography>
            <Typography
              variant="body2"
              mb="20px"
              sx={{
                fontSize: { xs: "13px", sm: "16px", md: "16px" },
                fontFamily: `'Rubik', sans-serif`,
                fontWeight: 400, 
                color: '#7c8493',
                px: { xs: 2, sm: 0 },
              }}
            >
              {driver.description}
            </Typography>

            <Stack direction="row" spacing="21px" justifyContent="center">
              <img src={icon2} alt="Instagram" width={24} height={24} />
              <img src={icon1} alt="Linkedin" width={24} height={24} />
            </Stack>
          </Box>
        ))}
      </Stack>

      <Box
        sx={{
          height: "1px",
          backgroundColor: "#d6ddeb",
          mt: { xs: "40px", md: "72px" },
          mx: "auto",
        }}
      />
    </Box>
  );
}

export default OurDrivers;
