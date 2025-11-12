import { Box, Typography } from "@mui/material";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import flag from "../../assets/flag.png";
import flag2 from "../../assets/flag2.png";
import flag3 from "../../assets/flag3.png";
import flag4 from "../../assets/flag4.png";
import flag5 from "../../assets/flag5.png";

function Countries() {
  const countries = [
    { name: "Франція", flag: flag },
    { name: "Італія", flag: flag2 },
    { name: "Німеччина", flag: flag3 },
    { name: "Нідерланди", flag: flag4 },
    { name: "Іспанія", flag: flag5 },
  ];

  return (
    <Box sx={{ width: "100%", maxWidth: 400, mx: "auto" }}>
      {/* Заголовок */}
      <Typography
        sx={{
          mb: { xs: "24px", sm: "32px" },
          fontSize: { xs: "20px", sm: "24px", md: "32px" },
          fontFamily: `'Lato', sans-serif`,
          fontWeight: 800,
          color: '#25324b',
          lineHeight: 1.2,
          textAlign: { xs: "center", sm: "start" }
        }}
      >
        Обслуговуємо країни
      </Typography>

      {/* Список країн */}
      {countries.map((country, index) => (
        <Box
          key={index}
          sx={{
            display: 'flex',
            alignItems: 'center',
            mb: { xs: '12px', sm: '14px' },
            gap: { xs: '10px', sm: '15px' }
          }}
        >
          <img
            src={country.flag}
            alt={country.name}
            width={43}
            height={32}
            style={{ flexShrink: 0 }}
          />
          <Typography
            sx={{
              fontFamily: `'Rubik', sans-serif`,
              fontWeight: 400,
              fontSize: { xs: '14px', sm: '16px' },
              lineHeight: 1.6,
              color: '#25324b'
            }}
          >
            {country.name}
          </Typography>
        </Box>
      ))}

      {/* Кнопка "Усі країни" */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          mt: { xs: '16px', sm: '24px' },
          cursor: 'pointer',
          justifyContent: { xs: "center", sm: "flex-start" },
          gap: 0.5
        }}
      >
        <Typography
          sx={{
            fontFamily: `'Rubik', sans-serif`,
            fontWeight: 600,
            fontSize: { xs: '14px', sm: '16px' },
            color: '#4640DE'
          }}
        >
          Усі країни
        </Typography>
        <KeyboardArrowDownIcon sx={{ color: '#4640DE' }} />
      </Box>
    </Box>
  );
}

export default Countries;
