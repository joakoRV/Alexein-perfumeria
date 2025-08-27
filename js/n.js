const botonesCategorias = document.querySelectorAll('.boton-categoria');
            const productos = document.querySelectorAll('.producto');
            const carrito = [];
            let numeritoCarrito = document.getElementById('numerito');
    
            botonesCategorias.forEach(boton => {
                boton.addEventListener('click', () => {
                    const categoria = boton.id;
                    botonesCategorias.forEach(b => b.classList.remove('active'));
                    boton.classList.add('active');
    
                    productos.forEach(producto => {
                        if (categoria === 'todos' || producto.getAttribute('data-category') === categoria) {
                            producto.style.display = 'block';
                        } else {
                            producto.style.display = 'none';
                        }
                    });
                });
            });
    
            document.querySelectorAll('.agregar-carrito').forEach(boton => {
                boton.addEventListener('click', () => {
                    carrito.push(boton.parentElement.querySelector('h3').textContent);
                    numeritoCarrito.textContent = carrito.length;
                });
            });