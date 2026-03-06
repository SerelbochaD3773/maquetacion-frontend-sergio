import TercerComponente from "./TercerComponente"

function PrimerComponente() {
return (
    <div className="primer-componente">
        
        <div className="div-primer-componente">
          <TercerComponente />
          <TercerComponente />
          <TercerComponente /> 
        </div>
       <h2 className="h2-primer-componente">COMPONENTE UNO</h2>
    </div>
  )
}
  
export default PrimerComponente