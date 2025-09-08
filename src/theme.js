import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    // shadows: ["none"],
    shadows: Array(25).fill('none'), // чтобы точно не было ошибок
    palette: {
        primary: {
            main: '#4361ee',
        },
    },
    typography: {
        button: {
            textTransform: 'none',
            fontWeight: 400,
        },
    },
});
