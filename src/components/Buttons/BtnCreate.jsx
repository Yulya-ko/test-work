import { Button } from "@mui/material";

function BtnCreate() {
  return (
    <Button
      sx={{
        textTransform: "none",
        width: "200px",
        height: "50px",
        padding: '12px 24px',
        fontFamily: `'Rubik', sans-serif`,
        fontWeight: 700,
        fontSize: '16px',
        color: '#4640de',
        "&:hover": {
            border: '1px solid #4640de',
            
        },
      }}
    >
            Створити профіль
      
    </Button>
  );
}

export default BtnCreate;
