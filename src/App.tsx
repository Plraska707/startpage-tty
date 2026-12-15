import Art from "./assets/art.jpg";
import DayAndTime from "./components/DayAndTime";

function App() {
  return (
    <>
      <div className="w-screen h-screen flex flex-row items-center justify-between px-108">
        <img src={Art} className="w-80 border-foreground border-2" alt="" />
        <div className="flex flex-col h-full items-center gap-8 justify-center">
          <DayAndTime />
          <div className="flex flex-row items-center justify-between gap-16">
            <div className="flex flex-col">
              <div className="text-xl text-fg-red font-bold">Programming</div>
              <div className="text-xl text-muted">Claude</div>
              <div className="text-xl text-muted">StackOverflow</div>
              <div className="text-xl text-muted">Slack</div>
            </div>
            <div className="flex flex-col">
              <div className="text-xl text-fg-red font-bold">Programming</div>
              <div className="text-xl text-muted">Claude</div>
              <div className="text-xl text-muted">StackOverflow</div>
              <div className="text-xl text-muted">Slack</div>
            </div>
            <div className="flex flex-col">
              <div className="text-xl text-fg-red font-bold">Programming</div>
              <div className="text-xl text-muted">Claude</div>
              <div className="text-xl text-muted">StackOverflow</div>
              <div className="text-xl text-muted">Slack</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
