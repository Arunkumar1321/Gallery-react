import Image from "./Image"
import gallery from "./Gallerydata" /*Gallery data are imported */
function Gallery(){
    
    return(
        <div className="card"> {/* Parent Element */}
        {
        gallery.map(function(data){
            return(
                <div className="card__child" key={data.url} >
                <Image url={data.url} name={data.name} desc={data.desc}></Image>    {/* Child Element */}
                </div>

            )
        })
        }
        </div>

    )
}
export default Gallery