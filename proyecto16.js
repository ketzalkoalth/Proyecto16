document.addEventListener('DOMContentLoaded', () => {
    // 1. Obtener referencias del DOM
    const customDropdown = document.getElementById('customDropdown');
    const dropdownHeader = document.getElementById('dropdownHeader');
    // Ya no necesitamos 'dropdownIcon' aquí para manipular su texto
    const selectedText = document.getElementById('selectedText');
    const dropdownItems = document.querySelectorAll('.dropdown-item');

    // Estado inicial
    const placeholderText = 'Select an Item';
    let isSelected = false; // Bandera para rastrear si se ha seleccionado un elemento

    // 2. Función para alternar el estado (Abrir/Cerrar) del menú
    function toggleDropdown() {
        // Al agregar/quitar la clase 'open', CSS se encarga de mostrar la lista y rotar la flecha.
        customDropdown.classList.toggle('open');
    }

    // 3. Manejar el evento de clic en el encabezado
    dropdownHeader.addEventListener('click', toggleDropdown);

    // 4. Manejar el evento de clic en los elementos de la lista
    dropdownItems.forEach(item => {
        item.addEventListener('click', () => {
            // A. Desmarcar cualquier elemento previamente seleccionado en la lista
            dropdownItems.forEach(i => {
                i.classList.remove('selected');
            });

            // B. Marcar el elemento actual como seleccionado
            item.classList.add('selected');

            // C. Actualizar el texto en el encabezado
            selectedText.textContent = item.textContent;
            
            // Quitar la clase de marcador de posición si estaba presente
            selectedText.classList.remove('placeholder-text');

            // D. Establecer el estado seleccionado
            isSelected = true;

            // E. Cerrar el menú desplegable
            toggleDropdown(); 
        });
    });

    // 5. Función para cerrar el desplegable cuando se hace clic fuera de él
    document.addEventListener('click', (event) => {
        // Verificar si el clic fue fuera del componente principal
        if (!customDropdown.contains(event.target)) {
            // Solo cerrar si está abierto
            if (customDropdown.classList.contains('open')) {
                customDropdown.classList.remove('open');
                // CSS se encarga de que la flecha vuelva a su posición 'abajo'
            }
        }
    });

    // 6. Aplicar el estado inicial (Placeholder)
    if (!isSelected) {
        selectedText.textContent = placeholderText;
        selectedText.classList.add('placeholder-text');
    }
});