"use client";
import { useState } from "react";

export default function Home() {
  const [page, setPage] = useState("home");

  const [amount, setAmount] = useState("");
  const [income, setIncome] = useState(0);
  const [expense, setExpense] = useState(0);
  const [type, setType] = useState("income");
  const [list, setList] = useState<any[]>([]);

  const addTransaction = () => {
    if (!amount) return;
    const value = Number(amount);

    if (type === "income") setIncome(income + value);
    else setExpense(expense + value);

    setList([...list, { type, value }]);
    setAmount("");
  };

  const balance = income - expense;

  const renderContent = () => {
    switch (page) {
      case "notes":
        return (
          <div>
            <h2 className="text-2xl font-bold text-cyan-300 mb-4">📚 Notes Hub</h2>

            <div className="grid md:grid-cols-2 gap-4">
              {["Math", "Physics", "Chemistry", "Biology"].map((sub, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl border border-cyan-500 bg-black/40 shadow-[0_0_20px_#00ffff33] hover:shadow-[0_0_25px_#00ffffaa]"
                >
                  <h3 className="text-lg font-semibold text-white">{sub} Notes</h3>
                  <p className="text-gray-400 text-sm mt-1">
                    Complete {sub} notes for exam preparation
                  </p>
                  <button className="mt-3 px-3 py-1 bg-cyan-500 text-black rounded hover:bg-cyan-300">
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case "papers":
        return (
          <div>
            <h2 className="text-2xl font-bold text-purple-300 mb-4">📝 Past Papers</h2>

            <div className="space-y-3">
              {["2023 Math Paper", "2022 Physics Paper", "2021 Chemistry Paper"].map(
                (p, i) => (
                  <div
                    key={i}
                    className="flex justify-between p-4 rounded-xl border border-purple-500 bg-black/40 shadow-[0_0_20px_#a855f733]"
                  >
                    <span className="text-white">{p}</span>
                    <button className="text-purple-300 hover:text-white">
                      View
                    </button>
                  </div>
                )
              )}
            </div>
          </div>
        );

      case "quiz":
        return (
          <div>
            <h2 className="text-2xl font-bold text-pink-300 mb-4">🎯 Quiz Zone</h2>

            <div className="p-5 rounded-xl border border-pink-500 bg-black/40 shadow-[0_0_20px_#ec489933]">
              <p className="text-white mb-3">Q: 2 + 2 = ?</p>

              {["3", "4", "5"].map((opt) => (
                <button
                  key={opt}
                  className="block w-full mb-2 p-2 rounded bg-gray-900 text-white hover:bg-pink-500"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        );

      case "expense":
        return (
          <div>
            <h2 className="text-2xl font-bold text-green-300 mb-4">💰 Expense Tracker</h2>

            <div className="bg-black/40 border border-green-500 p-4 rounded-xl shadow-[0_0_20px_#22c55e33]">
              
              <div className="flex justify-between text-white mb-4">
                <div>Income: <span className="text-green-400">{income}</span></div>
                <div>Expense: <span className="text-red-400">{expense}</span></div>
              </div>

              <p className="text-cyan-300 mb-2">Balance: {balance}</p>

              <select
                className="w-full p-2 mb-2 bg-black text-white border border-gray-600"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>

              <input
                className="w-full p-2 mb-2 bg-black text-white border border-gray-600"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />

              <button
                onClick={addTransaction}
                className="w-full bg-green-500 text-black p-2 rounded hover:bg-green-300"
              >
                Add
              </button>

              <div className="mt-4">
                {list.map((l, i) => (
                  <div key={i} className="text-white flex justify-between border-b border-gray-700 py-1">
                    <span>{l.type}</span>
                    <span>{l.value}</span>
                  </div>
                ))}
              </div>

            </div>
          </div>
        );

      default:
        return (
          <div className="text-center mt-10">
            <h1 className="text-4xl font-bold text-cyan-300 drop-shadow-[0_0_10px_cyan]">
              Student Pro Hub 🚀
            </h1>
            <p className="text-gray-400 mt-2">
              All tools in one glowing dashboard
            </p>

            <div className="grid md:grid-cols-4 gap-4 mt-10">

              <button onClick={() => setPage("notes")} className="p-4 rounded-xl bg-black border border-cyan-500 text-cyan-300 shadow-[0_0_15px_cyan]">
                📚 Notes
              </button>

              <button onClick={() => setPage("papers")} className="p-4 rounded-xl bg-black border border-purple-500 text-purple-300 shadow-[0_0_15px_purple]">
                📝 Papers
              </button>

              <button onClick={() => setPage("quiz")} className="p-4 rounded-xl bg-black border border-pink-500 text-pink-300 shadow-[0_0_15px_pink]">
                🎯 Quiz
              </button>

              <button onClick={() => setPage("expense")} className="p-4 rounded-xl bg-black border border-green-500 text-green-300 shadow-[0_0_15px_green]">
                💰 Expense
              </button>

            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">

      {/* Navbar */}
      <nav className="flex justify-between p-4 border-b border-gray-800">
        <h1 className="text-cyan-300 font-bold">⚡ Student Pro Hub</h1>
        <div className="space-x-3 text-sm">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("notes")}>Notes</button>
          <button onClick={() => setPage("papers")}>Papers</button>
          <button onClick={() => setPage("quiz")}>Quiz</button>
          <button onClick={() => setPage("expense")}>Money</button>
        </div>
      </nav>

      {/* Content */}
      <main className="flex-grow p-6">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="text-center p-3 text-gray-500 border-t border-gray-800">
        ⚡ Made with Glow UI | Next.js + Tailwind
      </footer>

    </div>
  );
}