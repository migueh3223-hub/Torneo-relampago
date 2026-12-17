function tipoResultado(golesLocal, golesVisitante) {
  if (golesLocal > golesVisitante) {
    return "local";
  } else if (golesVisitante > golesLocal) {
    return "visitante";
  } else {
    return "empate";
  }
}

function describirPartido(partido) {
  const marcador = `${partido.local} ${partido.golesLocal} - ${partido.golesVisitante} ${partido.visitante}`;
  const tipo = tipoResultado(partido.golesLocal, partido.golesVisitante);

  if (tipo === "local") {
    return `${marcador} → ganó ${partido.local}`;
  } else if (tipo === "visitante") {
    return `${marcador} → ganó ${partido.visitante}`;
  } else {
    return `${marcador} → empate`;
  }
}

function validarPartido(partido) {
  if (partido.local === partido.visitante) {
    throw new Error(`Un equipo no puede jugar contra sí mismo (${partido.local})`);
  }

  if (!Number.isInteger(partido.golesLocal) || !Number.isInteger(partido.golesVisitante)) {
    throw new Error("Los goles deben ser números enteros");
  }

  if (partido.golesLocal < 0 || partido.golesVisitante < 0) {
    throw new Error("Los goles no pueden ser negativos");
  }

  return true;
}

function barraDeGoles(goles) {
  let barra = "";
  for (let i = 0; i < goles; i++) {
    barra += "●";
  }
  return barra;
}

module.exports = { tipoResultado, describirPartido, validarPartido, barraDeGoles };