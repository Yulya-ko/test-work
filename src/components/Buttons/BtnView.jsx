import { Button, Typography } from "@mui/material";

function BtnView() {
  return (
    <Button
      variant="contained" 
      sx={{
        backgroundColor: "#4640DE",
        textTransform: "none", 
        borderRadius: "6px",
        width: "200px",
        height: "51px",
        px: 3,
        "&:hover": { backgroundColor: "#1565c0" },
      }}
    >
      <Typography
        sx={{
          fontFamily: `'Roboto', sans-serif`,
      fontWeight: 700,
      fontSize: '16px',
       lineHeight: 1.4,
      color: '#fff'
        }} 
      >
        Залишити відгук
      </Typography>
    </Button>
  );
}

export default BtnView;
