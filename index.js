import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://cdvybbhkkjwbqwdehkwj.supabase.co' 
const supabaseKey = 'sb_publishable_EF18xTN_tGknNqnURmElUw_J5uBmFXr' 
const supabase = createClient(supabaseUrl, supabaseKey) 

async function obtenerEstudiantes() { 
    // Cambié 'Alumnos' por 'estudiantes' para que sea consistente
    const { data, error } = await supabase 
        .from('Alumnos') 
        .select('*') 
    
    if (error) { 
        console.log('Error de consulta:', error) 
    } else { 
        console.log('Datos de la BD:', data) 
    } 
} 

obtenerEstudiantes()

const formulario = document.getElementById('estudianteForm');

// Solo intentamos agregar el event listener si el formulario existe en el HTML
if (formulario) {
    formulario.addEventListener('submit', async (e) => {
        e.preventDefault();

        const id = document.getElementById('id').value;
        const nombre = document.getElementById('nombre').value;
        const carrera = document.getElementById('carrera').value;

        const { data, error } = await supabase
            .from('Alumnos') // Asegúrate que este nombre sea igual al de arriba
            .insert([{ id: parseInt(id), Nombre: nombre, Carrera: carrera }]); // Convertimos id a número

        if (error) {
            console.error('Error al insertar:', error);
            document.getElementById('mensaje').innerText = "Error al guardar: " + error.message;
        } else {
            alert('¡Alumno guardado con éxito!');
            formulario.reset();
            obtenerEstudiantes(); // Actualiza la lista en consola
        }
    });
}