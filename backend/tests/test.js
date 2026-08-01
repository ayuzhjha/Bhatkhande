const basex = require("basex");

const session = new basex.Session("localhost",1984,"admin","1234");
const query = session.query(`for $doc in db:get("BhatkhandeDataset")
                              where $doc/RAAG/RAAG_NAME = "Bhairav"
                            return $doc/INFO/TITLE`);
query.execute((err, result)=>{
    if(err){
        console.error("Query Error:");
        console.error(err);
        session.close();
        return;
    }
    console.log("Total XML Documents:", result);
    query.close(() => {
        session.close();
    });
});