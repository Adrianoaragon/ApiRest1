async function cargarSkinsVCT() {
    const contenedor = document.getElementById('skin-container');
    const contador = document.getElementById('counter');

    try {
        const respuesta = await fetch('https://valorant-api.com/v1/weapons/skins');
        const dataJson = await respuesta.json();
        
        // FILTRO: Solo skins que incluyan "VCT" en su nombre y tengan imagen
        const vctSkins = dataJson.data.filter(skin => 
            skin.displayName.toUpperCase().includes('VCT') && 
            skin.displayIcon !== null
        );

        // Mostrar todas las skins de la VTC disponibles, sin sus variantes
        const primeras100 = vctSkins.slice(0, 142);

        contenedor.innerHTML = "";
        contador.innerText = `Mostrando ${primeras100.length} artículos exclusivos de VCT`;

        primeras100.forEach(skin => {
            const card = document.createElement('div');
            card.className = 'skin-card';

            // Determinar si es cuchillo o classic para poner una etiqueta extra
            const esCuchillo = skin.displayName.toLowerCase().includes('melee') || 
                               skin.displayName.toLowerCase().includes('misericórdia') ||
                               skin.displayName.toLowerCase().includes('knife');
            
            const tipoText = esCuchillo ? "MELEE TIER" : "CLASSIC TIER";

            card.innerHTML = `
                <img src="${skin.displayIcon}" loading="lazy">
                <div class="skin-info">
                    <span style="color: #888; font-size: 10px; font-weight: bold;">${tipoText}</span>
                    <h3>${skin.displayName}</h3>
                </div>
            `;

            contenedor.appendChild(card);
        });

    } catch (error) {
        console.error("Error cargando VCT:", error);
        contador.innerText = "Error al conectar con el servidor de Riot Games.";
    }
}

cargarSkinsVCT();