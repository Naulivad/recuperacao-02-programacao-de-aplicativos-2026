let idi = 2

let visitas = [
    {
        id: 1,
        empresa: "Cerâmica Vale Azul",
        cidade: "Tijucas",
        area: "Produção",
        turma: "DS 2026",
        responsavel: "Ana Ribeiro",
        data: "2026-12-15",
        horario: "08:30",
        vagas: 20,
        observacoes: "Usar calçado fechado."
    },
    {
        id: 2,
        empresa: "Centro Logístico Horizonte",
        cidade: "Itajaí",
        area: "Logística",
        turma: "LOG 2026",
        responsavel: "Marcos Lima",
        data: "2026-12-17",
        horario: "13:45",
        vagas: 16,
        observacoes: ""
    }
];


  function cadastrarLocal(){

    var empresa = document.getElementById("empresa").value;
    var cidade = document.getElementById("cidade").value;
    var area = document.getElementById("area").value;
    var turma = document.getElementById("turma").value;
    var responsavel = document.getElementById("responsavel").value;
    var data = document.getElementById("data").value;
    var horario = document.getElementById("horario").value;
    var vagas = document.getElementById("vagas").value;
    var observacoes = document.getElementById("observacoes").value;
    
    if(vagas<0){
        alert("VAGA NEGATIVA????")
        return
    }

    if(empresa === "" || cidade === "" || area === "" || data === "" || turma === "" || responsavel === "" || horario === "" || vagas === ""){
        alert("EI BOBÃO, COLOCA TODOS OS DADOS AI")
        return
    }
  
    var novoObjeto = {
        id: idi,
        empresa: empresa,
        area: area,
        cidade: cidade,
        responsavel: responsavel,
        data: data,
        turma: turma,
        observacoes: observacoes,
          
    }
  
    visitas.push(novoObjeto)
  
    mostrarVisitas();
  
    document.getElementById("empresa").value = ""
    document.getElementById("cidade").value = ""
    document.getElementById("area").value = ""
    document.getElementById("data").value = ""
    document.getElementById("turma").value = ""
    document.getElementById("responsavel").value = ""
    document.getElementById("horario").value = ""
    document.getElementById("vagas").value = ""
    document.getElementById("observacoes").value = ""
  };
  
  
  function deletar(empresa) {
    var querDeletar = confirm("DESEJA MESMO APAGAR A VISITA " + empresa);
    if (querDeletar === false) {
        return;
    }
  
    visitas = visitas.filter((item) => item.empresa !== empresa);
    mostrarVisitas();
  }
  
  
  function mostrarVisitas() {
    const listaVisitasHtml = document.getElementById("lista-visitas");
  
    listaVisitasHtml.innerHTML = "";
    for (var visita of visitas.reverse()) {
        const dataFormatada = visita.data.split("-").reverse().join("/");
  
        listaVisitasHtml.innerHTML += `
            <li>
                <h3>${visita.empresa}</h3>
                <span class="categoria">${visita.cidade}</span>
                <span class="categoria">${visita.area}</span>
                <p class="detalhes">${visita.horario} - ${dataFormatada}</p>
                <p>${visita.observacoes}</p>
                <h3 class="vagas">vagas ${visita.vagas}</h3>
                <p class="turno">${visita.turma}</p>
                <p class="turno">${visita.responsavel}</p>
                <button type="button" onclick="deletar('${visita.empresa}')">Deletar</button>
            </li>
        `;
    }
  }
  mostrarVisitas()