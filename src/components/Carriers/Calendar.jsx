import { Box, Typography, Paper, Button, IconButton } from "@mui/material";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import dayjs from "dayjs";
import "dayjs/locale/en";

export default function Calendar() {
  const startDate = dayjs("2021-10-26");
  const endDate = dayjs("2021-12-05");
  const activeMonth = dayjs("2021-11-01");

  const highlightedDates = [
    dayjs("2021-11-02"),
    dayjs("2021-11-04"),
    dayjs("2021-11-20"),
    dayjs("2021-11-24"),
  ];

  const allDays = [];
  let day = startDate;
  while (day.isBefore(endDate) || day.isSame(endDate, "day")) {
    allDays.push(day);
    day = day.add(1, "day");
  }

  const weeks = [];
  let week = [];
  allDays.forEach((d) => {
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
    week.push(d);
  });
  if (week.length) weeks.push(week);

  const isHighlighted = (date) =>
    highlightedDates.some((d) => d.isSame(date, "day"));

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <Box
      sx={{
        width: { xs: "90%", md: "100%"},
        maxWidth: 400,
        mx: "auto",
        mt: 3,
        px: 2,
        fontFamily: "Rubik, sans-serif",
      }}
    >
      <Typography
        sx={{
          mb: 3,
          fontSize: { xs: "20px", sm: "24px" },
          fontFamily: `'Lato', sans-serif`,
          fontWeight: 800,
          color: "#25324b",
          lineHeight: 1.2,
          textAlign: "start",
        }}
      >
        Календар поїздок
      </Typography>

      <Paper
        sx={{
          p: { xs: 2, sm: 3 },
          boxShadow: "0 4px 4px rgba(0,0,0,0.25)",
          border: "1px solid #d6ddeb",
        }}
      >
        <Button
          sx={{
            textTransform: "none",
            fontFamily: `'Rubik', sans-serif`,
            fontWeight: 700,
            fontSize: { xs: "14px", sm: "16px" },
            color: "#4640DE",
            border: "1px solid #4640DE",
            padding: { xs: "10px 12px", sm: "12px 16px" },
            width: "100%",
            height: { xs: "44px", sm: "50px" },
            mb: 3,
            "&:hover": { backgroundColor: "#fff" },
          }}
        >
          + Купити квиток
        </Button>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography
            sx={{
              fontFamily: `'Rubik', sans-serif`,
              fontWeight: 700,
              fontSize: { xs: "14px", sm: "16px" },
              color: "#25324b",
              textTransform: "uppercase",
            }}
          >
            November 2021
          </Typography>

          <Box sx={{ display: "flex", gap: 1 }}>
            <IconButton size="small" sx={{ color: "#bbefeeff" }}>
              <ArrowBackIosNewIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" sx={{ color: "#bbefeeff" }}>
              <ArrowForwardIosIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 1,
          }}
        >
          {weekdays.map((d) => (
            <Box
              key={d}
              sx={{
                width: "14%",
                textAlign: "center",
                fontFamily: `'Rubik', sans-serif`,
                fontWeight: 400,
                fontSize: { xs: "12px", sm: "14px" },
                color: "#7c8493",
              }}
            >
              {d}
            </Box>
          ))}
        </Box>

        {weeks.map((week, i) => (
          <Box
            key={i}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mb: 0.5,
            }}
          >
            {week.map((d) => {
              const inActiveMonth = d.month() === activeMonth.month();
              const highlight = isHighlighted(d);
              return (
                <Box
                  key={d.toString()}
                  sx={{
                    width: "14%",
                    aspectRatio: "1/1",
                    lineHeight: "36px",
                    textAlign: "center",
                    borderRadius: "50%",
                    bgcolor: highlight ? "#4640DE" : "transparent",
                    color: inActiveMonth
                      ? highlight
                        ? "#fff"
                        : "#000"
                      : "rgba(0,0,0,0.3)",
                    fontWeight: 500,
                    fontSize: { xs: "12px", sm: "14px" },
                  }}
                >
                  {d.date()}
                </Box>
              );
            })}
          </Box>
        ))}
      </Paper>
    </Box>
  );
}
