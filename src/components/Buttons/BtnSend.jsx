import { Button, Typography } from "@mui/material";

function BtnSend() {
  return (
    <Button
      variant="contained"
      sx={{
        backgroundColor: "#4640de",
        color: "#fff",
        textTransform: "none",
        borderRadius: 0, 
        width: "133px",
        height: "50px",
        px: 3,
        "&:hover": {
          backgroundColor: "#1565c0",
        },
      }}
    >
        <Typography
        sx={{
          fontFamily: `'Rubik', sans-serif`,
        fontWeight: 700,
        fontSize: '16px',
       lineHeight: 1.6,
      color: '#fff'
        }} 
      >
        Надіслати
      </Typography>
      
    </Button>
  );
}

export default BtnSend;
