import { Box, Typography } from "@mui/material";
import { services } from "../../data/services";

function Services() {
  return (
    <Box
      sx={{
        maxWidth: { xs: "70%", md: "1284px" },
        px: { xs: "16px", sm: "24px", md: "78px" },
        mt: { xs: "40px", sm: "56px", md: "72px" },
        width: "100%",
        mb: { xs: "40px", md: "82px" },
        mx: "auto",
      }}
    >
      {/* Заголовок */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: { xs: "4px", md: "8px" },
          mb: { xs: "16px", md: "24px" },
          textAlign: { xs: "center", md: "left" },
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "20px", sm: "24px", md: "32px" },
            fontFamily: `'Lato', sans-serif`,
            fontWeight: 800,
            color: "#25324b",
            lineHeight: 1.2,
          }}
        >
          Сервіс
        </Typography>
        <Typography
          variant="body2a"
          sx={{
            fontFamily: `'Rubik', sans-serif`,
            fontWeight: 400,
            color: "#515b6f",
            fontSize: { xs: "13px", sm: "14px", md: "16px" },
            mt: "8px",
          }}
        >
          Найкращі умови для вашого комфорту
        </Typography>
      </Box>

      {/* Сервіси */}
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: { xs: "center", md: "space-between" },
          width: { xs: "70%", sm: "70%", md: "100%" }, // зменшений контейнер на мобілках і планшетах
          mx: "auto", // центрируем контейнер
          gap: { xs: 2, sm: 3, md: 0 },
        }}
      >
        {services.map((service, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: "8px", sm: "12px" },
              flex: { xs: "1 1 45%", sm: "1 1 40%", md: "1 1 auto" },
              mb: { xs: 2, md: 0 },
            }}
          >
            {/* Іконка */}
            <Box
              sx={{
                width: { xs: 40, sm: 48 },
                height: { xs: 40, sm: 48 },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                overflow: "hidden",
              }}
            >
              <Box
                component="img"
                src={service.image}
                alt={service.text}
                sx={{
                  width: { xs: "90%", md: "100%" },
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            </Box>

            {/* Текст */}
            <Typography
              sx={{
                fontFamily: `'Lato', sans-serif`,
                fontWeight: 800,
                color: "#25324b",
                lineHeight: 1.2,
                fontSize: { xs: "14px", sm: "16px", md: "18px" },
                whiteSpace: "nowrap",
              }}
            >
              {service.text}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default Services;
