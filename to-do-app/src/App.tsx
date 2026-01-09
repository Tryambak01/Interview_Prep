import { Check, X } from "lucide-react";
import { useState } from "react";

type Task = {
  id: number;
  taskInput: string;
};

function App() {
  const [list, setList] = useState<Task[]>([]);
  const [taskInput, setTaskInput] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);

  const addToList = () => {
    if (!taskInput.trim()) return;
    setList((prevList) => [...prevList, { id: Date.now(), taskInput }]);
    setTaskInput("");
    setIsTyping(false);
  };

  const removeFromList = (id: number) => {
    setList((prevList) => prevList.filter((item) => item.id !== id));
  };

  return (
    <>
      <div className="h-screen bg-yellow-400 flex flex-col justify-center items-center gap-18">
        <h1 className="text-6xl">To Do List</h1>
        <div className="">
          {list.length === 0 ? (
            isTyping ? (
              <div className="flex flex-row justify-center items-center gap-2">
                <input
                  className="bg-transparent border border-b border-black/50 min-w-2xl w-full"
                  value={taskInput}
                  onChange={(e) => {
                    setTaskInput(e.target.value);
                  }}
                />
                <div className="flex flex-row gap-2">
                  <Check className="text-4xl text-black" onClick={addToList} />
                  <X
                    className="text-4xl text-black"
                    onClick={() => {
                      setTaskInput("");
                      setIsTyping(false);
                    }}
                  />
                </div>
              </div>
            ) : (
              <button className="text-4xl" onClick={() => setIsTyping(true)}>
                +
              </button>
            )
          ) : (
            <div className="flex flex-col gap-2 justify-center items-center">
              <div>
                {list.map((item) => (
                  <div className="flex flex-col gap-2">
                    <li
                      key={item.id}
                      className="flex flex-row items-center gap-2"
                    >
                      <h3>{item.taskInput}</h3>
                      <button
                        className="text-4xl"
                        onClick={() => {
                          removeFromList(item.id);
                        }}
                      >
                        -
                      </button>
                    </li>
                  </div>
                ))}
              </div>
              <div>
                {isTyping ? (
                  <div className="flex flex-row justify-center items-center gap-2">
                    <input
                      className="bg-transparent border border-b border-black/50 min-w-2xl w-full"
                      value={taskInput}
                      onChange={(e) => {
                        setTaskInput(e.target.value);
                      }}
                    />
                    <div className="flex flex-row gap-2">
                      <Check
                        className="text-4xl text-black"
                        onClick={addToList}
                      />
                      <X
                        className="text-4xl text-black"
                        onClick={() => {
                          setTaskInput("");
                          setIsTyping(false);
                        }}
                      />
                    </div>
                  </div>
                ) : (
                  <button
                    className="text-4xl"
                    onClick={() => setIsTyping(true)}
                  >
                    +
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
