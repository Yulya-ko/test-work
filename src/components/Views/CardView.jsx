import { Box, Avatar, Typography, Rating } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import image1 from "../../assets/view-img/img1.png";
import image2 from "../../assets/view-img/img2.png";

function CardView() {
  const views = [
    {
      image: image1,
      name: "Ben Yardley",
      cities: "Київ - Кишинів",
      date: "1 May 2023",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    },
    {
      image: image2,
      name: "Craig Martin",
      cities: "Львів - Париж",
      date: "1 May 2023",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    },
  ];

  const totalPages = 9; // кількість крапок
  const activePage = 1; // перша активна

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: { xs: 4, md: 6 },
        mx: "auto",
        width: { xs: '90%', md: "100%"},
        px: { xs: 2, sm: 3, md: 0 },
      }}
    >
      {/* Рядок карток */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "center", md: "flex-start" },
          gap: { xs: 3, md: 4 },
          width: "100%",
          maxWidth: { md: "738px" },
          minWidth: 0,
        }}
      >
        {views.map((view, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              flexDirection: "column",
              width: { xs: "100%", md: "353px" },
              height: { xs: "auto", md: "411px" },
              backgroundColor: "#fff",
              boxShadow: "0 4px 16px 0 rgba(37, 50, 75, 0.15)",
              borderRadius: 2,
              padding: { xs: "20px 15px", md: "30px 20px" },
              boxSizing: "border-box",
            }}
          >
            {/* Верхній блок з аватаром */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2.5 }}>
              <Avatar src={view.image} alt={view.name} sx={{ width: 72, height: 72 }} />
              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <Typography
                  sx={{
                    fontFamily: `'Roboto', sans-serif`,
                    fontWeight: 600,
                    fontSize: "20px",
                    lineHeight: 1.2,
                    color: "#25324b",
                  }}
                >
                  {view.name}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: `'Roboto', sans-serif`,
                    fontWeight: 500,
                    fontSize: "14px",
                    color: "#4640de",
                    mt: 0.5,
                  }}
                >
                  {view.cities}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: `'Roboto', sans-serif`,
                    fontWeight: 400,
                    fontSize: "14px",
                    color: "#7c8493",
                    mt: 0.5,
                  }}
                >
                  {view.date}
                </Typography>
              </Box>
            </Box>

            {/* Опис */}
            <Typography
              sx={{
                mt: 2.5,
                flex: 1,
                mb: 3,
                fontFamily: `'Rubik', sans-serif`,
                fontWeight: 400,
                lineHeight: 1.6,
                fontSize: "14px",
                color: "#25324b",
              }}
            >
              {view.description}
            </Typography>

            {/* Рейтинг */}
            <Rating
              name={`rating-${index}`}
              value={5}
              readOnly
              max={5}
              precision={1}
              icon={<StarIcon sx={{ width: 20, height: 19, color: "#4640DE" }} />}
              emptyIcon={<StarIcon sx={{ width: 15, height: 14, color: "#E0E0E0" }} />}
              sx={{ mt: "auto" }}
            />
          </Box>
        ))}
      </Box>

      {/* Пагінація під картками */}
      <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 4 }}>
        {Array.from({ length: totalPages }).map((_, index) => (
          <Box
            key={index}
            sx={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: index + 1 === activePage ? "#4640DE" : "#E0E0E0",
              cursor: "pointer",
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

export default CardView;
