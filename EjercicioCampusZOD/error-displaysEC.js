// Mostrar errores en la UI
// funciones auciliares para la UI

// Limpiar todos los mensajes de error y los estilos de los campos
export function limpiarErrores(){
    const errorSpans = document.querySelectorAll('.error-text')
    
    errorSpans.forEach(span => span.textContent = '');

    const inputs = document.querySelectorAll('.form-group input');
    
    inputs.forEach(input => 
        input.classList.remove('error', 'success'))
}
// mostrar los mensajes de validacion de ZOD en los campor correspondientes

/* export function mostrarErrores(issues){
    issues.forEach (issue => {
        const inputId = issue.path[0] // issue.path nos devuelve el nombre del campo con error
        const input = document.getElementById(inputId);

        if (input){
            input.classList.add('error')
            input.classList.remove('success')
        } 
*/
export function mostrarErrores(issues) {
    issues.forEach(issue => {
        const inputId = issue.path[0];
        const input = document.getElementById(inputId);
        
        if (input) {
            const errorSpan = input.nextElementSibling;
            if (errorSpan && errorSpan.classList.contains('error-text')) {
                errorSpan.textContent = issue.message;
                input.classList.add('error');
                input.classList.remove('success');
            }
        }
    });
}
