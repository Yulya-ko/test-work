import { Box, Stack } from "@mui/material";

function ImageStack({ images }) {
  return (
    <Stack spacing={1.5}>
      {images.map((src, index) => (
        <Box
          key={index}
          component="img"
          src={src}
          alt={`Картинка ${index + 1}`}
          sx={{
            width: { xs: "100%", sm: "100%", md: "752px" }, 
            height: "auto", 
            objectFit: "cover", 
          }}
        />
      ))}
    </Stack>
  );
}

export default ImageStack;
