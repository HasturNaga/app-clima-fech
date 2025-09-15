                                                                                                                                window.addEventListener('load', () => {
    const formulario = document.getElementById('formulario');
    formulario.addEventListener('submit', solicitarClima);
});

function solicitarClima(e) {
    e.preventDefault();
    console.log('solicitando');

    const ciudad = document.querySelector('#ciudad').value.trim();
    const pais = document.querySelector('#pais').value.trim();

    if (ciudad === '' || pais === '') {
        mostrarMensaje('Por favor, completa todos los campos');
        return;
    }

    ciudadExiste(ciudad).then(existe => {
        if (existe) {
            console.log("✅ La ciudad existe. Procediendo a consultar la API del clima...");
            consultarApiClima(pais, ciudad);
        } else {
            mostrarMensaje('La ciudad no existe en Argentina');
        }
    });

        console.log("Ciudad:", ciudad);
        console.log("País:", pais);
    }

function mostrarMensaje(mensaje) {
    const contenedor = document.querySelector('.contenedor');
    const mensajeAlerta = document.createElement('div');
    mensajeAlerta.classList.add(
        'bg-red-100', 'border', 'border-red-400',
        'text-red-700', 'px-8', 'py-8',
        'rounded', 'relative', 'w-80',
        'mx-auto', 'text-center'
    );

    mensajeAlerta.innerHTML = `
        <strong class="font-bold">Error!</strong><br>
        <span>${mensaje}</span>
    `;

    contenedor.appendChild(mensajeAlerta);

    setTimeout(() => {
        mensajeAlerta.remove();
    }, 3000)};


async function consultarApiClima(pais, ciudad) {
    const keyApi = '78f688f790a35905a0ccaf0fe4bcfc80';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad},${pais}&appid=${keyApi}&units=metric&lang=es`;

    try {
        
        spinner();

        const response = await fetch(url);

        // Manejo de errores HTTP (ej: 404, 500)
        if (!response.ok) {
            if (response.status === 404) {
                mostrarMensaje("Ciudad no encontrada en la API de clima");
                return;
            }
            throw new Error("Error en la respuesta de la API");
        }

        const datos = await response.json();
        console.log("🌍 Datos del clima:", datos);

        mostrarDatosDeLaApi(datos);

    } catch (error) {
        console.error("⚠️ Error al consultar la API:", error);
        mostrarMensaje("No se pudo conectar con la API");
        }
    }

async function ciudadExiste(ciudad) {
    const apiKey = "78f688f790a35905a0ccaf0fe4bcfc80"; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(ciudad)},AR&appid=${apiKey}`;

    try {

        const response = await fetch(url);
        return response.ok; // true si la ciudad existe, false si no
    } catch (error) {
        console.error("⚠️ Error de conexión:", error);
        return false;
        }
    }

function mostrarDatosDeLaApi(datos) {

    limpiarResultado();

    const { main: { humidity, temp, temp_max, temp_min } } = datos;

    const humedad = document.createElement('p');
    humedad.textContent = `💧 Humedad: ${humidity} %`;

    const actual = document.createElement('p');
    actual.textContent = `🌡️ Actual: ${temp.toFixed(1)} °C`;

    const maxima = document.createElement('p');
    maxima.textContent = `🔺 Máxima: ${temp_max.toFixed(1)} °C`;

    const minima = document.createElement('p');
    minima.textContent = `🔻 Mínima: ${temp_min.toFixed(1)} °C`;

    const resultadoDiv = document.createElement('div');
    resultadoDiv.appendChild(humedad);
    resultadoDiv.appendChild(actual);
    resultadoDiv.appendChild(maxima);
    resultadoDiv.appendChild(minima);

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // limpiar resultados previos
    resultado.appendChild(resultadoDiv);
    }

function spinner() {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; // limpiar contenido previo

    const divSpinner = document.createElement('div');
    divSpinner.classList.add("sk-cube-grid");
    divSpinner.innerHTML = `
        <div class="sk-cube sk-cube1"></div>
        <div class="sk-cube sk-cube2"></div>
        <div class="sk-cube sk-cube3"></div>
        <div class="sk-cube sk-cube4"></div>
        <div class="sk-cube sk-cube5"></div>
        <div class="sk-cube sk-cube6"></div>
        <div class="sk-cube sk-cube7"></div>
        <div class="sk-cube sk-cube8"></div>
        <div class="sk-cube sk-cube9"></div>
    `;
    resultado.appendChild(divSpinner);
    }

function limpiarResultado() {
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";
    }
