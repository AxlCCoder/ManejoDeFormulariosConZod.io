import { schema } from './schemaCampusEjercicio.js';
import { limpiarErrores, mostrarErrores} from './error-displaysEC.js';

document.addEventListener('DOMContentLoaded', () => {
 /* Variables para seleccionar elementos del DOM */ 
    const form = document.getElementById('registroForm');
    const mensajeExito = document.getElementById('mensajeExito');

// Manejar el envio del formulario
form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Previene el envio del formulario por defecto
    limpiarErrores(); // linpia los errores previos al enviar el formulario


 // Recolectamos datos del formulario

    const formData = new FormData(form);
    const datosFormulario = {
        nombreCompleto: formData.get('nombre'),
        email: formData.get('email'),
        password: formData.get('password')
    }

// Valido datos con ZOD
const resultadoValidacion = schema.safeParse(datosFormulario);

// Verifico el resultado de la validacion

if (!resultadoValidacion.success){
    // si la validacion falla, entonces se muestran los errores
    console.error('Errores de validacion:', resultadoValidacion.error.issues);
    mostrarErrores(resultadoValidacion.error.issues);
    return; // detengo el envio del formulario
}

// si la validacion es exitosa, los datos estan en resultadoValidacion.data
const datosValidos = resultadoValidacion.data;
console.log('Validación exitosa:', datosValidos);

    // Marcamos todos los campos como exitosos en la UI
    
    document.querySelectorAll('.form-group input').forEach(input => {
        if(input.type !== 'checkbox') {
            input.classList.add('success');
        }
    });

    try {
        // llamada a la API

    const response = await fetch ('https://reqres.in/api/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'reqres-free-v1'
            },
            body: JSON.stringify(datosValidos),
        });

        if (!response.ok){
            throw new Error ('Error al enviar los datos del formulario');
        } 
        
        const data = await response.json();
        console.log('Respuesta de la API:', data);

        // mostrar mensaje de exito en la UI
        mensajeExito.textContent = 'Usuario registrado exitodamente con ID:' + data.id;
        mensajeExito.style.display = 'block';

        //limpiamos el formulario y las clases de validacion
        form.reset();
        limpiarErrores();

        } catch (error){
        console.error('Error al enviar el formulario:', error);
        // Mostrar mensaje de error en la UI
        mensajeExito.textContent = 'Error al registrar el usuario. Por favor, intentar mas tarde';
        mensajeExito.style.color = 'red';
        mensajeExito.style.display = 'block';
        }
    })
})

