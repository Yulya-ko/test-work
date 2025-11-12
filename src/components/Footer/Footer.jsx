import { Box, InputBase, Typography, Stack } from "@mui/material";
import logo from "../../assets/logo2.png";
import BtnSend from "../Buttons/BtnSend";
import phoneIcon from "../../assets/footer-icon/call.svg";
import emailIcon from "../../assets/footer-icon/sms.svg";
import facebookIcon from "../../assets/footer-icon/facebook.svg";
import instagramIcon from "../../assets/footer-icon/instagram.svg";
import dribbbleIcon from "../../assets/footer-icon/dribbble.svg";
import linkedinIcon from "../../assets/footer-icon/linkedIn.svg";
import twitterIcon from "../../assets/footer-icon/twitter.svg";

function Footer() {
  const socialIcons = [facebookIcon, instagramIcon, dribbbleIcon, linkedinIcon, twitterIcon];

  return (
     <Box
      sx={{
        backgroundColor: "#000",
        pt: '64px',
        pb: '44px'
      }}>
      <Box
        sx={{
            maxWidth: { xs: "90%", md: "1284px" },
            width: '100%',
          px: { xs: 2, sm: 4, md: "78px" },
          mx: "auto",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          gap: { xs: 4, md: "40px" },
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, flex: { xs: 'none', md: "1 1 300px"} }}>
          <img src={logo} alt="Logo" width={168} height={29} />
          <Typography sx={{ 
            width: { xs: "100%", sm: 320 },
            fontFamily: `'Rubik', sans-serif`,
            fontWeight: 400, 
            fontSize: '20px',
            lineHeight: 1.6,
            color: '#d6ddeb' 
          }}>
            Платформа пошуку перевізників та бронювання поїздок
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: { xs: 4, md: "50px" },
            flex: "2 1 600px",
            flexWrap: "wrap",
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 150 }}>
            <Typography sx={{
              fontFamily: `'Rubik', sans-serif`,
              fontWeight: 600,
              fontSize: '18px',
              lineHeight: 1.6,
              color: '#fff'
            }}>Клієнтам</Typography>
            {["Головна", "Про нас", "Ціни", "Маршрути", "Політика приватності"].map((item, i) => (
              <Typography key={i} sx={{
                fontFamily: `'Rubik', sans-serif`,
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: 1.6,
                color: '#d6ddeb'
              }}>{item}</Typography>
            ))}
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 150 }}>
            <Typography sx={{
              fontFamily: `'Rubik', sans-serif`,
              fontWeight: 600,
              fontSize: '18px',
              lineHeight: 1.6,
              color: '#fff'
            }}>Перевізникам</Typography>
            {["Help Docs", "Особистий кабінет", "Оновлення", "Контакти"].map((item, i) => (
              <Typography key={i} sx={{
                fontFamily: `'Rubik', sans-serif`,
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: 1.6,
                color: '#d6ddeb'
              }}>{item}</Typography>
            ))}
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 250, flex: "1 1 250px" }}>
            <Typography sx={{
              fontFamily: `'Rubik', sans-serif`,
              fontWeight: 600,
              fontSize: '18px',
              lineHeight: 1.6,
              color: '#fff'
            }}>Зворотній зв’язок</Typography>
            <Typography sx={{ 
              width: { xs: "100%", sm: 330 },
              fontFamily: `'Rubik', sans-serif`,
              fontWeight: 400,
              fontSize: '16px',
              lineHeight: 1.6,
              color: '#d6ddeb'
            }}>
              Маєш пропозиції щодо покращення сервісу — пиши нам!
            </Typography>

            <Box sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 1,
              width: "100%",
            }}>
              <InputBase
                placeholder="Email Address"
                sx={{
                  flex: 1,
                  fontFamily: `'Rubik', sans-serif`,
                  fontWeight: 400,
                  fontSize: "16px",
                  color: "#202430",
                  backgroundColor: "#fff",
                  px: 2,
                  py: 1.25,
                  height: "50px",
                  width: "100%",
                }}
              />
              <BtnSend sx={{ width: { xs: "100%", sm: "auto" } }} />
            </Box>

            <Stack direction="row" alignItems="center" spacing={1.5}>
              <img src={phoneIcon} alt="phone" width={20} height={20} />
              <Typography sx={{
                fontFamily: `'Rubik', sans-serif`,
                fontWeight: 400,
                fontSize: '16px',
                color: '#d6ddeb'
              }}>+38 (073) 555 55 55</Typography>
            </Stack>
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <img src={emailIcon} alt="email" width={20} height={20} />
              <Typography sx={{
                fontFamily: `'Rubik', sans-serif`,
                fontWeight: 400,
                fontSize: '16px',
                color: '#d6ddeb'
              }}>gmail@gmail.com</Typography>
            </Stack>
          </Box>
        </Box>
      </Box>

      <Box sx={{ borderTop: "2px solid #fff", opacity: 0.1, my: 4, width: "100%" }} />

      <Box sx={{
        maxWidth: "1284px",
        px: { xs: 2, sm: 4, md: "78px" },
        mx: "auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 2,
      }}>
        <Typography sx={{
          fontFamily: `'Rubik', sans-serif`,
          fontWeight: 400, 
          fontSize: '16px',
          color: '#fff'
        }}>2024 @ Sprinters. All rights reserved.</Typography>

        <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
          {socialIcons.map((icon, index) => (
            <Box key={index} sx={{
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              "&:hover": { background: "rgba(38, 164, 255,0.2)" },
            }}>
              <img src={icon} alt={`social-${index}`} width={16} height={16} />
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default Footer;
