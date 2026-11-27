import { useEffect, useState } from 'react'

// Terça (2) a sábado (6), 9h às 18h, no horário de São Paulo. Não considera feriados.
function calcular() {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date())
      .map((x) => [x.type, x.value]),
  )
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday)
  const hora = Number(p.hour)
  return dia >= 2 && dia <= 6 && hora >= 9 && hora < 18
}

export default function useAberto() {
  const [aberto, setAberto] = useState(calcular)
  useEffect(() => {
    const id = setInterval(() => setAberto(calcular()), 60_000)
    return () => clearInterval(id)
  }, [])
  return aberto
}
