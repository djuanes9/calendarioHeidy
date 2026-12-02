import { useEffect, useMemo, useState } from "react";
import "./styles.css";
import "./calendario.css";
import { NOTAS } from "./notas";

const STORAGE_KEY = "calendario-heidy-diciembre-2026-leidas";

function getReadDays() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function isDayUnlocked(day) {
  const now = new Date();
  // Las notas se habilitan el día que corresponde y permanecen abiertas después.
  // En diciembre de 2026, el día 1 se abre el 1, el 2 el 2, etc.
  if (now.getFullYear() > 2026) return true;
  if (now.getFullYear() < 2026) return false;
  if (now.getMonth() > 11) return true;
  if (now.getMonth() < 11) return false;
  return now.getDate() >= day;
}

export default function App() {
  const [notaAbierta, setNotaAbierta] = useState(null);
  const [diasLeidos, setDiasLeidos] = useState(getReadDays);

  const dias = useMemo(() => Array.from({ length: 31 }, (_, i) => i + 1), []);
  const leidas = diasLeidos.length;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(diasLeidos));
  }, [diasLeidos]);

  function abrirNota(dia) {
    if (!isDayUnlocked(dia)) return;
    setNotaAbierta(NOTAS[dia - 1]);
    setDiasLeidos((actuales) =>
      actuales.includes(dia) ? actuales : [...actuales, dia]
    );
  }

  function cambiarNota(direccion) {
    if (!notaAbierta) return;
    const siguiente = notaAbierta.dia + direccion;
    if (siguiente < 1 || siguiente > 31 || !isDayUnlocked(siguiente)) return;
    setNotaAbierta(NOTAS[siguiente - 1]);
    setDiasLeidos((actuales) =>
      actuales.includes(siguiente) ? actuales : [...actuales, siguiente]
    );
  }


  return (
    <main className="wrap calendario-wrap">
      <section className="calendario-panel">
        <div className="cabecera-calendario">
          <div className="adorno">🍉</div>
          <p className="sobrelinea">Espero que te guste</p>
          <h1>Para Heidy 🤍</h1>
          <p className="intro">
            Así como a veces te dejo notitas en el trabajo y las guardas en el estuche de tu celular,
            pense en hacerte esto para que lo vayas abriendo cada día y sepas que cada día te quiero más.
          </p>
          <div className="progreso">
            <span>{leidas} de 31 notas abiertas</span>
            <div className="barra-progreso">
              <span style={{ width: `${(leidas / 31) * 100}%` }} />
            </div>
          </div>
        </div>

        <div className="calendario-grid" aria-label="Calendario de diciembre">
          {dias.map((dia) => {
            const desbloqueado = isDayUnlocked(dia);
            const leido = diasLeidos.includes(dia);
            return (
              <button
                key={dia}
                type="button"
                className={`dia-card ${desbloqueado ? "desbloqueado" : "bloqueado"} ${leido ? "leido" : ""}`}
                onClick={() => abrirNota(dia)}
                disabled={!desbloqueado}
                aria-label={`Día ${dia}${desbloqueado ? ", abrir nota" : ", todavía cerrado"}`}
              >
                <span className="papel-lazo" aria-hidden="true" />
                <span className="dia-numero">{String(dia).padStart(2, "0")}</span>
                <span className="dia-estado">
                  {leido ? "Leída" : desbloqueado ? "Abrir notita" : "Pronto"}
                </span>
              </button>
            );
          })}
        </div>

        <p className="pie-calendario">
          Te quiero.                   Att: Juan.
        </p>
      </section>

      {notaAbierta && (
        <div className="nota-overlay" role="dialog" aria-modal="true" aria-labelledby="nota-titulo" onMouseDown={(e) => {
          if (e.target === e.currentTarget) setNotaAbierta(null);
        }}>
          <article className="nota-modal">
            <button className="cerrar-nota" onClick={() => setNotaAbierta(null)} aria-label="Cerrar nota">×</button>
            <div className="nota-sello">♡</div>
            <p className="nota-fecha">DICIEMBRE · DÍA {String(notaAbierta.dia).padStart(2, "0")}</p>
            <h2 id="nota-titulo">{notaAbierta.titulo}</h2>
            <p className="nota-mensaje">{notaAbierta.mensaje}</p>
            <p className="firma">Con cariño, siempre 🤍</p>
            <div className="nota-navegacion">
              <button className="pill" onClick={() => cambiarNota(-1)} disabled={notaAbierta.dia === 1 || !isDayUnlocked(notaAbierta.dia - 1)}>← Anterior</button>
              <button className="btn principal" onClick={() => cambiarNota(1)} disabled={notaAbierta.dia === 31 || !isDayUnlocked(notaAbierta.dia + 1)}>Siguiente →</button>
            </div>
          </article>
        </div>
      )}
    </main>
  );
}
