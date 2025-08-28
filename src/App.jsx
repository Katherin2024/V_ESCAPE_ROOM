import { useState } from "react";

export default function App() {
  const [numeroSecreto, setNumeroSecreto] = useState(
    Math.floor(Math.random() * 20) + 1
  );
  const [intento, setIntento] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [intentosRestantes, setIntentosRestantes] = useState(5);

  const verificar = () => {
    const numero = parseInt(intento);

    if (isNaN(numero)) {
      setMensaje("⚠️ Ingresa un número válido");
      return;
    }

    if (numero === numeroSecreto) {
      setMensaje("🎉 ¡Felicidades! Adivinaste el número");
    } else if (numero < numeroSecreto) {
      setMensaje("📉 Demasiado bajo...");
      setIntentosRestantes(intentosRestantes - 1);
    } else {
      setMensaje("📈 Demasiado alto...");
      setIntentosRestantes(intentosRestantes - 1);
    }

    if (intentosRestantes - 1 === 0 && numero !== numeroSecreto) {
      setMensaje(`💀 Perdiste. El número era ${numeroSecreto}`);
    }
  };

  const reiniciar = () => {
    setNumeroSecreto(Math.floor(Math.random() * 20) + 1);
    setIntento("");
    setMensaje("");
    setIntentosRestantes(5);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-sans">
      <div className="bg-white/20 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-full max-w-lg text-center border border-white/30">
        
        {/* Título */}
        <h1 className="text-5xl font-extrabold mb-6 drop-shadow-lg animate-pulse">
          🔢 Adivina el Número
        </h1>

        {/* Barra de intentos */}
        <div className="w-full bg-white/30 rounded-full h-4 mb-6 overflow-hidden">
          <div
            className="bg-yellow-400 h-4 transition-all duration-500"
            style={{ width: `${(intentosRestantes / 5) * 100}%` }}
          ></div>
        </div>
        <p className="mb-6 text-lg opacity-80">
          Estoy pensando en un número del <b>1 al 20</b>  
          <br />
          Te quedan <b>{intentosRestantes}</b> intentos
        </p>

        {/* Input */}
        <input
          type="number"
          value={intento}
          onChange={(e) => setIntento(e.target.value)}
          className="px-4 py-3 w-2/3 rounded-xl text-black mb-6 outline-none focus:ring-4 focus:ring-yellow-400 shadow-md"
          placeholder="Escribe un número..."
        />

        {/* Botones */}
        <div className="flex justify-center gap-6">
          <button
            onClick={verificar}
            disabled={intentosRestantes === 0 || mensaje.includes("🎉")}
            className="px-6 py-3 bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-xl shadow-md transition-transform transform hover:scale-110 disabled:opacity-50"
          >
            Adivinar
          </button>

          <button
            onClick={reiniciar}
            className="px-6 py-3 bg-white/30 hover:bg-white/50 text-white font-bold rounded-xl shadow-md transition-transform transform hover:scale-105"
          >
            Reiniciar
          </button>
        </div>

        {/* Mensaje */}
        <p
          className={`mt-8 text-2xl font-bold drop-shadow-lg ${
            mensaje.includes("🎉")
              ? "text-green-300 animate-bounce"
              : mensaje.includes("💀")
              ? "text-red-400 animate-pulse"
              : "text-yellow-200"
          }`}
        >
          {mensaje}
        </p>
      </div>
    </div>
  );
}
