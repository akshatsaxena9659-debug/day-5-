import Card from "../components/molecule/card"
import CardData from "../sampleData/cardData"

const WoodsPage=()=>{
    return(
        <div className="container woods-page" style={{ padding: "40px 0" }}>
            <div className="section-heading">
                <div>
                    <span className="section-label">Lumber Yard</span>
                    <h2>Species Catalog</h2>
                </div>
                <p>
                    Browse our full selection of imported and domestic woods, graded for the highest standard of structural and decorative projects.
                </p>
            </div>
            
            <div className="cards-grid">
                {CardData.map((item, index) => (
                    <Card key={`${item.id}-${index}`} item={item} />
                ))}
            </div>
        </div>
    )
}
export default WoodsPage