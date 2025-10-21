import Teoria from "./components/Teoria";

function App() {
  // zona de logica (javascript)
  return (
    // aca tambien se  puede agregar logica en js
    <>
    {/* zona de html */}
      <header className="py-3 text-center">
        <h1 className="display-4">Primera app con react</h1>
      </header>
      <main className="container">
        <Teoria></Teoria>
      </main>
    </>
  );
}

export default App;
