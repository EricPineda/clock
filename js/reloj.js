(function () {

    var actualizarHora = function () {
        var fecha = new Date(),
            horas = fecha.getHours(),
            ampm,
            minutos = fecha.getMinutes(),
            segundos = fecha.getSeconds(),
            diaSemana = fecha.getDay(),
            dia = fecha.getDate(),
            mes = fecha.getMonth(),
            year = fecha.getFullYear();

        var pHoras = document.getElementById('horas'),
            pAMPM = document.getElementById('ampm'),
            pMinutos = document.getElementById('minutos'),
            pSegundos = document.getElementById('segundos'),
            pDiaSemana = document.getElementById('diaSemana'),
            pDia = document.getElementById('dia'),
            pMes = document.getElementById('mes'),
            pYear = document.getElementById('year');
    
        var semana = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        pDiaSemana.textContent = semana[diaSemana];

        pDia.textContent = dia;

        var meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
        pMes.textContent = meses[mes];

        pYear.textContent = year;

        if (horas >= 12) {
            horas = horas - 12;
            ampm = 'PM';
        } else {
            ampm = 'AM'
        }

        if (horas == 0) {
            horas = 12;
        }

        pHoras.textContent = horas;
        pAMPM.textContent = ampm;

        if (minutos < 10) {
            minutos = "0" + minutos;
        }

        if (segundos < 10) {
            segundos = "0" + segundos;
        }

        pMinutos.textContent = minutos;
        pSegundos.textContent = segundos;

        let fechaLog = horas+":"+minutos+":"+segundos+" "+ampm+" ==> ";
        //Controlando animaciones del reloj.
        //Para minutos.
        if (minutos !== ultimoMinuto) { //Si el minuto cambió, de dispara la animación.
            ultimoMinuto = minutos;
            animacionCambioMinutos();
        }

        if(ultimaHora===-1){
            console.log(fechaLog + "asignación de hora: " + horas);
            ultimaHora=horas;
        }else if(ultimaHora!== horas){
            ultimaHora=horas;
            console.log(fechaLog + "cambió a hora: " + horas);
            //Si el día ha cambiado
            if(diaActual!==dia){
                console.log(fechaLog + "cambió a día: " + dia);
                diaActual=dia;
                animacionCambioDias();
            }
            animacionCambioHoras();
        }

        

    };

    let fecha = new Date()
    let ultimoMinuto = -1;
    let ultimaHora = -1;
    let diaActual = fecha.getDate();
    actualizarHora();
    var intervalo = setInterval(actualizarHora,1000);
    //var intervalo = setInterval(actualizarHora, 1000 - (Date.now() % 1000));

    function animacionCambioMinutos() {
        var pMinutos = document.getElementById('minutos'),
            pHoras = document.getElementById('horas');
        pMinutos.classList.remove('minutos-animacion');
        pHoras.classList.remove('minutos-animacion');
        // fuerza un "reflow" para poder reiniciar la animación, solo es necesario hacerlo a un elemento para que funcione en todos.
        void pMinutos.offsetWidth;
        pMinutos.classList.add('minutos-animacion');
        pHoras.classList.add('minutos-animacion');
    }

    function animacionCambioHoras() {
        var cajaReloj = document.getElementById('caja-reloj');
        cajaReloj.classList.remove('intermitente');
        // fuerza un "reflow" para poder reiniciar la animación, solo es necesario hacerlo a un elemento para que funcione en todos.
        void cajaReloj.offsetWidth;
        cajaReloj.classList.add('intermitente');
    }

    function animacionCambioDias() {
        var cajaFecha = document.getElementById('caja-fecha');
        cajaFecha.classList.remove('intermitente');
        // fuerza un "reflow" para poder reiniciar la animación, solo es necesario hacerlo a un elemento para que funcione en todos.
        void cajaFecha.offsetWidth;
        cajaFecha.classList.add('intermitente');
    }

}())
