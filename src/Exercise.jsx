function ToDo(){
    function callFun(){
        alert("function called ")
    }
    return(
        <div>
        <h1>Anil sidhu ToDos</h1>
        <img src="" alt=""
        class="photo" 
        />
        <ul>
            <li>Invent new traffic lights</li>
            <li>rehearse the movie scene</li>
            <li>Improve the spectrum technology</li>
        </ul>
        <button onClick={callFun}> Click Me</button>
        </div>
    )
}
export default ToDo;