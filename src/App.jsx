import "./App.css";

import { LanguageProvider } from "./componnets/LanguageContext";
import Header from "./componnets/Header";
import Body from "./componnets/Body";

function App() {
  return (
    <>
      <LanguageProvider>
        <Header />
        <Body />
      </LanguageProvider>
    </>
  );
}

export default App;
