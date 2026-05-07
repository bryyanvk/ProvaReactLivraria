import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function Welcome() {
  return (
    <main className="flex items-center bg-mauve-100  ">
      <div className="flex justify-around  "> 
            {/* lado esqierdo */} 
          <div className="flex-1 flex flex-col text-white min-h-0 w-50 bg-blue-950 block-screen">
            <h1 className="text-2xl p-3 font-bold ">StudyHub</h1>
               <div className="p-6 font-semibold text-sm ">
               <p className="bg-blue-600 w-32 text-blue-300 rounded-sm ">Painel</p>
                <p className="mt-2">Matérias</p>
                <p className="mt-2">Tarefas</p>
                <p className="mt-2">Desempenho</p>
               </div>
          </div>
           {/* topo lado direito */} 
           <div className="flex flex-col"> 
            <div className="flex justify-between p-7 mt-5 mx-8 bg-white h-20  w-430 rounded-2xl">
              <div className=""> 
                <h1 className="">Painel do Aluno </h1>
                <p className="text-gray-400"> Acompanhe suas tarefas,materias e progresso da semama</p>
              </div>
                <button className="bg-blue-600 text-white rounded-lg w-27 h-8">Nova tarefa </button>
            </div>

               {/* meio */} 
               <div className="flex justify-between p-7 mx-2 ">
                 <div className="rounded-l-lg border-l-5 w-80 h-30 p-2  border-l-blue-500">  tarefas </div>
                    <h1 className="">12  </h1>
                    <p className="text-blue-500">4 para hoje</p>
                 <div className=" rounded-l-lg border-l-5 w-80 h-30 p-2 border-l-green-500">Concluidas</div>
                    <h1 className="">8</h1>
                    <p className="text-green-500"> bom desempenho</p>
                 <div className=" rounded-l-lg border-l-5 w-80 h-30 p-2 border-l-red-500"> Pendentes</div>
                    <h1 className=" ">4</h1>
                    <p className="text-red-500">atençao necessaria</p>
               </div>

          {/* final */} 
              <div className="flex justify-between p-7">
               <div className=" bg-white w-3/4">Atividades recentes
                  <div className="mx">
                    revisar conteudo
                  </div>
                  <div className="">
                    Entregar exercicio de Tailwind
                  </div>
                  <div className="">
                    estudar componentes
                  </div>
                  <div className="">
                    montsar pagina responsiva
                  </div>  
               </div>
                <div className="bg-blue-950 text-white w-1/4">Progresso semanal</div>
              </div>
           </div> 
      </div>

    </main>
  );
}
