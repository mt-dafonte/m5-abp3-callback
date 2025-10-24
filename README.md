# Módulo 5 - Programación Avanzada en Javascript

María Teresa de la Fuente - 2025

## Actividad M5-ABP3 - Javascript Asíncrono

### Ruta de repositorio:

https://github.com/mt-dafonte/m5-abp3-callback


---


## Descripción

Este proyecto contiene dos ejercicios prácticos sobre **funciones callback en JavaScript**. Se utilizan para mostrar mensajes en pantalla y realizar operaciones matemáticas usando callbacks.

El proyecto también incluye un formulario interactivo para calcular la diferencia y la potencia de dos números ingresados por el usuario.

## Funcionalidades
- Control del orden de ejecución usando callbacks.
- Mensajes que se muestran con retraso mediante setTimeout.
- Entrada de cualquier par de números, con cálculo dinámico de resultados.

---

## Ejercicio 1: Función Callback de saludo

- **Objetivo:** Aprender a usar callbacks para ejecutar código después de otra función.
- **Función principal:** `saludar(callback)`
  - Muestra primero `"Buenos días"` en consola y en pantalla.
  - Llama a la función callback después de un tiempo (`setTimeout`).
- **Función callback:** `ofrecerCafe()`
  - Muestra `"¿Quieres un café?"` en consola y en pantalla con animación.

**Flujo de ejecución:**

1. Se llama a `saludar(ofrecerCafe)`.
2. `saludar` muestra el mensaje de buenos días.
3. Después de 2 segundos, se ejecuta `ofrecerCafe` mostrando el mensaje del café.

**Funcionalidad adicional**
- Se utilizan animaciones con Animate.css para los mensajes del saludo.


---

## Ejercicio 2: Función Callback con operaciones matemáticas

- **Objetivo:** Aprender a pasar datos a funciones callback.
- **Función principal:** `operaciones(a, b, minora, potencias)`
  - `a` y `b` son números.
  - Calcula la diferencia: `diferencia = a - b`
  - Calcula la potencia: `elevado = a ^ b`
  - Llama a `minora(a, b, diferencia)` y `potencias(a, b, elevado)`.

**Ejemplo de uso:**

```javascript
operaciones(5, 3,
  function(a, b, diferencia) {
    console.log(`La diferencia entre ${a} y ${b} es: ${diferencia}`);
  },
  function(a, b, elevado) {
    console.log(`Elevando ${a} a potencia ${b} se obtiene: ${elevado}`);
  }
);
```

**Resultado esperado:**
- La diferencia entre 5 y 3 es: 2
- Elevando 5 a potencia 3 se obtiene: 125

El código está diseñado para adaptarse si se cambian los valores de a y b.

**Funcionalidad adicional**

- Formulario interactivo: Permite al usuario ingresar dos números y mostrar la diferencia y la potencia en pantalla.

- Los resultados se muestran tanto en consola como en el navegador.


## Tecnologías usadas

- **HTML5**
- **CSS3** (incluyendo media queries para adaptabilidad)
- **JavaScript** (ES6)
- **Bootstrap 5**
- **Animate.css**

## Cómo usar el proyecto

1. Abrir index.html en un navegador.

2. Ver en carrusel el saludo y la pregunta del café animados.

3. Cambiar de imagen en carrusel

4. Ir al formulario de la calculadora, ingresar dos números y presionar "Calcular".

5. Observar los resultados de la diferencia y la potencia en pantalla y consola.

## Estructura de archivos
```
/assets
    /css
        style.css
    /js
        script.js
    /img
        camarera-sonriente.jpg
        calculadora-negra.jpg
index.html
README.md
```

