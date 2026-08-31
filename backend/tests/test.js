const basex = require("basex");

const session = new basex.Session("localhost",1984,"admin","1234");

//test query

const query = session.query(`
    db:get("BhatkhandeDataset")[1]
`);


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