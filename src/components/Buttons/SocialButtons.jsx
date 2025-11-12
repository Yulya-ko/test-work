import { Button, Stack } from "@mui/material";
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';

export default function SocialButtons() {
  const buttonStyle = {
    border: "1px solid #4640DE",
    color: "#4640DE",
    textTransform: "none",
    fontFamily: `'Rubik', sans-serif`,
    fontWeight: 600,
    fontSize: '16px',
    borderRadius: '0px',
    "&:hover": {
      backgroundColor: "#f0f0ff",
      borderColor: "#4640DE",
    },
  };

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }} 
      spacing={2}
      sx={{ width: "100%" }}
    >
      <Button
        variant="outlined"
        sx={{ ...buttonStyle, width: { xs: "100%", sm: "auto" }, px: 2, py: 1.5 }}
        startIcon={<TwitterIcon />}
        href="https://twitter.com/stripe"
        target="_blank"
      >
        twitter.com/stripe
      </Button>

      <Button
        variant="outlined"
        sx={{ ...buttonStyle, width: { xs: "100%", sm: "auto" }, px: 2, py: 1.5 }}
        startIcon={<FacebookIcon />}
        href="https://facebook.com/StripeHQ"
        target="_blank"
      >
        facebook.com/StripeHQ
      </Button>
    </Stack>
  );
}
