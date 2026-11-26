import { RouterProvider } from 'react-router-dom';
import { router } from './app/router';
import { ThemeProvider } from './shared/context/ThemeContext';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
