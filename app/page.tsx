"use client";
import { useState } from "react";

export default function Home() {
  const [display, setDisplay] = useState("");
  const operadores = ["+", "-", "*", "/", "%"];

  function ultimoCaractereEhOperador(texto: string) {
    const t = texto.trim();
    return t.length > 0 && operadores.includes(t[t.length - 1]);
  }

  function handleNumero(valor: number) {
    setDisplay((anterior) => anterior + valor);
  }

  function handleOperacao(simbolo: string) {
    setDisplay((anterior) => {
      if (anterior === "") return anterior;
      if (ultimoCaractereEhOperador(anterior)) {
        return anterior.trim().slice(0, -1) + " " + simbolo + " ";
      }
      return anterior + " " + simbolo + " ";
    });
  }

  function handleRaiz() {
    setDisplay((anterior) => anterior + "√(");
  }

  function fecharParenteses() {
    setDisplay((anterior) => anterior + ")");
  }

  function calcular() {
    if (!display.trim()) return;
    try {
      const expressao = display
        .replace(/\^/g, "**")
        .replace(/√\(/g, "Math.sqrt(");

      const resultado = Function(`"use strict"; return (${expressao})`)();

      if (typeof resultado !== "number" || !isFinite(resultado)) {
        throw new Error("Resultado inválido");
      }

      setDisplay(String(resultado));
    } catch {
      setDisplay("Erro");
    }
  }

  function limpar() {
    setDisplay("");
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex w-full max-w-3xl flex-col items-center justify-between py-32 px-16 sm:items-start">
        <h1 className="text-4xl font-bold mb-4">Calculadora</h1>
        <div className="calculator-box bg-zinc-900 rounded-lg w-full h-full">
          <div className="flex flex-row items-center justify-between p-4 gap-2">
            <input
              type="text"
              className="w-full h-12 p-2 bg-black rounded-lg text-white"
              disabled
              placeholder="Digite um cálculo"
              value={display}
            />
            <button
              className="w-1/4 h-10 bg-blue-500 text-white rounded-lg cursor-pointer"
              onClick={calcular}
            >
              Calcular
            </button>
            <button
              className="w-1/4 h-10 bg-blue-500 text-white rounded-lg cursor-pointer"
              onClick={limpar}
            >
              Limpar
            </button>
          </div>
          <div className="calculator-box-inner w-full flex flex-wrap gap-2 items-center justify-center p-4">
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleNumero(1)}>1</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleNumero(2)}>2</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleNumero(3)}>3</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleNumero(4)}>4</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleNumero(5)}>5</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleNumero(6)}>6</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleNumero(7)}>7</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleNumero(8)}>8</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleNumero(9)}>9</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleOperacao("+")}>+</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleNumero(0)}>0</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleOperacao("-")}>-</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleOperacao("*")}>*</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleOperacao("/")}>/</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleOperacao("%")}>%</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={() => handleOperacao("^")}>^</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={handleRaiz}>√</button>
            <button className="w-1/4 h-10 bg-zinc-600 rounded-lg cursor-pointer" onClick={fecharParenteses}>)</button>
          </div>
        </div>
      </main>
    </div>
  );
}