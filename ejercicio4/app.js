(function(){
  const form = document.getElementById('formJubilacion');
  const edadInput = document.getElementById('edad');
  const resultado = document.getElementById('resultado');
  const btnReset = document.getElementById('btnReset');

  function esNumeroValido(n){
    return Number.isFinite(n) && n >= 0 && n <= 120;
  }

  function getGeneroSeleccionado(){
    const checked = form.querySelector('input[name="genero"]:checked');
    return checked ? checked.value : null; // 'f' o 'm'
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    resultado.textContent = '';
    resultado.className = 'result';

    const edad = Number(edadInput.value);
    const genero = getGeneroSeleccionado();

    if(!esNumeroValido(edad)){
      resultado.textContent = 'Por favor, ingresa una edad válida entre 0 y 120.';
      resultado.classList.add('bad');
      edadInput.focus();
      return;
    }
    if(!genero){
      resultado.textContent = 'Seleccioná tu género para continuar.';
      resultado.classList.add('bad');
      return;
    }

    const edadMinima = genero === 'f' ? 60 : 65;
    const puede = edad >= edadMinima;

    if(puede){
      const msg = genero === 'f'
        ? `Con ${edad} años, cumplís la edad mínima (60) para jubilarte como mujer.`
        : `Con ${edad} años, cumplís la edad mínima (65) para jubilarte como hombre.`;
      resultado.textContent = msg;
      resultado.classList.add('ok');
    }else{
      const msg = genero === 'f'
        ? `Aún no alcanzás la edad mínima. Te faltan ${60 - edad} año(s) para la jubilación femenina (60).`
        : `Aún no alcanzás la edad mínima. Te faltan ${65 - edad} año(s) para la jubilación masculina (65).`;
      resultado.textContent = msg;
      resultado.classList.add('bad');
    }
  });

  btnReset.addEventListener('click', () => {
    form.reset();
    resultado.textContent = '';
    resultado.className = 'result';
    edadInput.focus();
  });
})();
