let draggedTask = null;

       
        const tasks = document.querySelectorAll('.task');
        const columns = document.querySelectorAll('.column');
        
        tasks.forEach(task => {
            task.addEventListener('dragstart', function(e) {
                draggedTask = this;
                this.classList.add('dragging');
                e.dataTransfer.setData('text/plain', this.textContent);
            });
            
            task.addEventListener('dragend', function() {
                this.classList.remove('dragging');
                draggedTask = null;
                columns.forEach(col => col.classList.remove('drag-over'));
            });
        });
        
        columns.forEach(column => {
            column.addEventListener('dragover', function(e) {
                e.preventDefault();
            });
            
            column.addEventListener('dragenter', function(e) {
                e.preventDefault();
                this.classList.add('drag-over');
            });
            
            column.addEventListener('dragleave', function() {
                this.classList.remove('drag-over');
            });
            
            column.addEventListener('drop', function(e) {
                e.preventDefault();
                this.classList.remove('drag-over');
                
                if (draggedTask && draggedTask.parentNode !== this) {
                    this.appendChild(draggedTask);
                }
            });
        });

    
        function validarTelefono(telefono) {
            const regex = /^(\(\d{3}\)\s?|\d{3}-)\d{3}-\d{4}$/;
            return regex.test(telefono);
        }

        function validarTelefonoUI() {
            const telefono = document.getElementById('telefonoInput').value;
            const resultado = validarTelefono(telefono);
            const resultDiv = document.getElementById('telefonoResult');
            resultDiv.innerHTML = resultado ? 
                '✅ Teléfono válido' : 
                '❌ Teléfono inválido. Formato: 123-456-7890 o (123) 456-7890';
        }

       
        function validarURL(url) {
            const regex = /^https?:\/\/(www\.)?[\w\-]+\.[a-z]{2,}(\.[a-z]{2,})?[/#?]?.*$/i;
            return regex.test(url);
        }

        function validarURLUI() {
            const url = document.getElementById('urlInput').value;
            const resultado = validarURL(url);
            const resultDiv = document.getElementById('urlResult');
            resultDiv.innerHTML = resultado ? 
                '✅ URL válida' : 
                '❌ URL inválida. Debe empezar con http:// o https://';
        }

        // Validar Contraseña
        function validarPassword(password) {
            const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
            return regex.test(password);
        }

        function validarPasswordUI() {
            const password = document.getElementById('passwordInput').value;
            const resultado = validarPassword(password);
            const resultDiv = document.getElementById('passwordResult');
            resultDiv.innerHTML = resultado ? 
                '✅ Contraseña segura' : 
                '❌ Contraseña débil. Mínimo 8 caracteres, 1 mayúscula y 1 número';
        }

     
        function mostrarFechaHora() {
            const ahora = new Date();
            const resultDiv = document.getElementById('fechaHoraResult');
            resultDiv.innerHTML = `
                <strong>Fecha actual:</strong> ${ahora.toLocaleDateString()}<br>
                <strong>Hora actual:</strong> ${ahora.toLocaleTimeString()}
            `;
        }

       
        function diasParaNavidad() {
            const hoy = new Date();
            const añoActual = hoy.getFullYear();
            const navidad = new Date(añoActual, 11, 25);
            
            if (hoy > navidad) {
                navidad.setFullYear(añoActual + 1);
            }
            
            const diferenciaMs = navidad - hoy;
            const diasRestantes = Math.ceil(diferenciaMs / (1000 * 60 * 60 * 24));
            
            return diasRestantes;
        }

        function calcularNavidad() {
            const dias = diasParaNavidad();
            const resultDiv = document.getElementById('navidadResult');
            resultDiv.innerHTML = ` Faltan <strong>${dias}</strong> días para Navidad `;
        }

     
        function calcularFechaFutura() {
            const dias = parseInt(document.getElementById('diasInput').value) || 0;
            const fecha = new Date();
            fecha.setDate(fecha.getDate() + dias);
            
            const resultDiv = document.getElementById('fechaFuturaResult');
            resultDiv.innerHTML = `En <strong>${dias}</strong> días será: <strong>${fecha.toLocaleDateString()}</strong>`;
        }

       
     
        mostrarFechaHora();

        calcularNavidad();