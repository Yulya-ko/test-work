import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: `'Rubik', 'Roboto', 'Lato', sans-serif`,

    /* Lato ExtraBold (900 замість 800) */
    h1: {
      fontFamily: `'Lato', sans-serif`,
      fontWeight: 900,
      fontSize: '48px',
      color: '#25324b'
    },
    h1a: {
      fontFamily: `'Lato', sans-serif`,
      fontWeight: 800, //+++
      fontSize: '48px',
      color: '#25324b'
    },

     h2: {
      fontFamily: `'Lato', sans-serif`,
      fontWeight: 800, //++++
      fontSize: '32px',
      color: '#25324b',
      lineHeight: 1.2
    },
     h3: {
      fontFamily: `'Lato', sans-serif`,
      fontWeight: 700,
      fontSize: '24px',
      color: '#25324b',
      lineHeight: 1.2
    },

    /* Roboto */
    subtitle0: {
      fontFamily: `'Roboto', sans-serif`,
      fontWeight: 700, // Bold
      fontSize: '16px',
       lineHeight: 1.4,
      color: '#fff'
    },
    subtitle1: {
      fontFamily: `'Roboto', sans-serif`,
      fontWeight: 600, // SemiBold
      fontSize: '16px', 
      lineHeight: 1.6,
      color: '#4640de'
    },
    subtitle2: {
      fontFamily: `'Roboto', sans-serif`,
      fontWeight: 600, // SemiBold+++
      fontSize: '24px', 
      lineHeight: 1,
      color: '#25324b'
    },
    subtitle3: {
      fontFamily: `'Roboto', sans-serif`,
      fontWeight: 500, // Medium+++
      fontSize: '14px',
      color: '#4640de'
    },
    subtitle4: {
      fontFamily: `'Roboto', sans-serif`,
      fontWeight: 400, // Medium+++
      fontSize: '14px',
      color: '#7c8493'
    },

    body1: {
      fontFamily: `'Roboto', sans-serif`,
      fontWeight: 400, // Regular
      fontSize: '14px',
      lineHeight: 1.6,
      color: '#515b6f'
    },


    /* Rubik */
    body2a: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 400, // Regular
      fontSize: '16px',
      color: '#515b6f'
    },
     body2b: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 400, // Regular+++
      fontSize: '16px',
      lineHeight: 1.6,
      color: '#25324b'
    },
    body2c: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 400, // Regular+++
      fontSize: '20px',
      lineHeight: 1.6,
      color: '#d6ddeb'
    },
      body2d: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 400, // Regular
      fontSize: '16px',
      lineHeight: 1.6,
      color: '#d6ddeb'
    },
    body2e: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 400, // Regular
      fontSize: '16px',
      lineHeight: 1.6,
      color: '#a8adb7'
    },
     body2f: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 400, // SemiBold+++
      fontSize: '16px',
      color: '#4640de'
    },
    body2g: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 400, // SemiBold+++
      fontSize: '16px',
      color: '#515b6f'
    },



    body2: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 400, // Regular+++
      fontSize: '16px',
      color: '#7c8493'
    },

    body3: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 500, // Medium+++
      fontSize: '16px',
      color: '#fff'
    },
    body4: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 600, // SemiBold+++
      fontSize: '16px',
      color: '#4640de'
    },
    body4a: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 600, // SemiBold
      fontSize: '16px',
      color: '#25324b'
    },
    body4b: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 600, // SemiBold+
      fontSize: '16px',
      color: '#515b6f'
    },
    body5: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 600, // SemiBold+++
      fontSize: '18px',
      lineHeight: 1.6,
      color: '#25324b'
    },
    
    body5a: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 600, // SemiBold+++
      fontSize: '18px',
      lineHeight: 1.6,
      color: '#fff'
    },
    body6: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 700, // Bold
      fontSize: '16px',
      color: '#fff'
    },
    body7: {
      fontFamily: `'Rubik', sans-serif`,
      fontWeight: 700, // Bold+++
      fontSize: '16px',
      color: '#4640de'
     
    },
  },
});

export default theme;
