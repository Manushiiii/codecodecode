const regionesData = {
    "Maule": ["Talca", "Curicó", "Linares"],
    "Metropolitana": ["Santiago", "Maipú", "Las Condes"],
    "Biobío": ["Concepción", "Chillán"]
};

function calcularEnvio(region, ciudad) {
    if (ciudad === "Talca") return 3500; // Local
    if (region === "Maule") return 5500; // Provincial
    if (region === "Metropolitana") return 7800; // Regional Cercana
    return 12500; // Otros
}