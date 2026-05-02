function Image(props){
    return(
        
        <div className="card__container">
            <img src={props.url} className="card__size" alt="images"></img>
            <h1>{props.name}</h1>
            <p>{props.desc}</p>

        </div>
       
        
    )
}
export default Image