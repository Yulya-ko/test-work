import { Box, Typography } from "@mui/material";
import SocialButtons from "../Buttons/SocialButtons";
import ImageStack from "./ImageStack";
import image1 from "../../assets/car1.png";
import image2 from "../../assets/car2.jpg";
import image3 from "../../assets/car3.jpg";
import Countries from "./Countries";
import Calendar from "./Calendar";

function Carriers() {
  const images = [image1, image2, image3];

  return (
    <Box
      sx={{
        maxWidth: { xs: "90%", md: "1284px" },
        width: '100%',
        px: { xs: "16px", sm: "32px", md: "78px" }, 
        mt: { xs: "32px", md: "72px" },
        mx: "auto",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        alignItems: { xs: "stretch", md: "flex-start" },
        gap: { xs: "24px", md: "40px" },
      }}
    >
      <Box sx={{ flex: { xs: "1 1 100%", md: "1 1 65%" } }}>
        <Typography sx={{ 
          mb: { xs: "12px", md: "16px" },
          fontSize: { xs: "20px", sm: "24px", md: "32px" },
          fontFamily: `'Lato', sans-serif`,
          fontWeight: 800,
          color: '#25324b',
          lineHeight: 1.2 }}>
          Опис перевізника
        </Typography>
        <Typography sx={{ 
          mb: { xs: "24px", md: "32px" },
          fontFamily: `'Rubik', sans-serif`,
          fontWeight: 400,
          fontSize: '16px',
          color: '#515b6f' }}>
          Stripe is a software platform for starting and running internet
          businesses. Millions of businesses rely on Stripe’s software tools to
          accept payments, expand globally, and manage their businesses online.
          Stripe has been at the forefront of expanding internet commerce,
          powering new business models, and supporting the latest platforms,
          from marketplaces to mobile commerce sites. We believe that growing
          the GDP of the internet is a problem rooted in code and design, not
          finance. Stripe is built for developers, makers, and creators. We work
          on solving the hard technical problems necessary to build global
          economic infrastructure—from designing highly reliable systems to
          developing advanced machine learning algorithms to prevent fraud.
        </Typography>

        <Typography sx={{ 
          mb: { xs: "12px", md: "16px" },
          fontSize: { xs: "20px", sm: "24px", md: "32px" },
          fontFamily: `'Lato', sans-serif`,
          fontWeight: 800,
          color: '#25324b',
          lineHeight: 1.2 
         }}>
          Ми у соц. мережах
        </Typography>
        <SocialButtons />
        <Box sx={{ mt: { xs: "16px", md: "24px" } }}>
          <ImageStack images={images} />
        </Box>
      </Box>

      <Box
        sx={{
          flex: { xs: "1 1 100%", md: "1 1 30%" },
          display: "flex",
          flexDirection: "column",
          gap: { xs: "16px", md: "24px" },
        }}
      >
        <Countries />

        <Box
          sx={{
            height: "1px",
            backgroundColor: "#d6ddeb",
            my: { xs: "12px", md: "16px" },
            width: "100%",
          }}
        />

        <Calendar />
      </Box>
    </Box>
  );
}

export default Carriers;
