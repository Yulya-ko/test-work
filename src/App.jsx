import { ThemeProvider } from "@mui/material/styles";
import theme from "./theme";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Carriers from "./components/Carriers/Carriers";
import OurDrivers from "./components/OurDrivers/OurDrivers";
import Services from "./components/Services/Services";
import Views from "./components/Views/Views";
import Main from "./components/Main/Main";
import './App.css'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Header />

      <Main />
      <Carriers />
      <OurDrivers />
      <Services />
      <Views />

      <Footer />
    </ThemeProvider>
  );
}

export default App;
