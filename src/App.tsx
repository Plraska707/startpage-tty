import Art from "./assets/art.jpg";
import DayAndTime from "./components/DayAndTime";

function App() {
  return (
    <>
      <div className="w-screen h-screen flex flex-row items-center justify-between px-108">
        <img src={Art} className="w-80" alt="" />
        <div className="flex flex-col items-center justify-center">
          <DayAndTime />
        </div>
      </div>
    </>
  );
}

export default App;
