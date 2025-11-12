import { Button } from "@mui/material";

function BtnEnter() {
  return (
    <Button
      variant="contained" 
      sx={{
        backgroundColor: "#4640de",
        color: "#fff",
        textTransform: "none",
        borderRadius: 0, 
        width: "102px",
        height: "50px",
         fontFamily: `'Rubik', sans-serif`,
        fontWeight: 700, 
        fontSize: '16px',
        px: 3,
        "&:hover": {
          backgroundColor: "#1565c0",
        },
      }}
    >
        Увійти
      
    </Button>
  );
}

export default BtnEnter;
