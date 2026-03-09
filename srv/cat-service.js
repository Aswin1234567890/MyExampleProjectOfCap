const cds = require('@sap/cds')
const { SELECT, INSERT } = cds.ql

module.exports = cds.service.impl(function() {

    const { Books, Movie, Review } = this.entities;  // ✅ moved inside

    const changeUrgencyDueToSubject = (data) => {
        if(data) {
            const books = Array.isArray(data) ? data : [data];
            books.forEach((book) => {
                if(book.title?.toLowerCase().includes("eurotrip")) {
                    book.urgency = "High"
                }
            });
        }//d1f2a3b4-0001-0000-0000-000000000001
    }

    this.on('totalStock', async () => {
        const result = await SELECT.one.from('Books').columns('sum(stock) as total')
        return result.total;
    });

    this.after('READ', Books, changeUrgencyDueToSubject);

    this.on('stockValue', 'Books', async ({params: [id]}) => {
        const result = await SELECT
            .one
            .columns(['stock * price as stockValue'])
            .from(Books)
            .where`ID = ${id}`
        return result.stockValue;
    });

    this.on('averageRating', async (req) => {
        const { ID } = req.data;
        console.log(ID);
        if(!ID) {
            return req.error(400, "No id is defined");
        }
        const result = await SELECT.from(Review)
            .columns('avg(rating) as ratingValuess')
            .where({ movie_ID: ID })
        return result[0]?.ratingValuess ?? 0;
    });

    this.on('getCount', async (req) => {
        const { ID } = req.data;
        console.log(ID);
        const result = await SELECT.from(Review)
            .columns('count(*) as totalCount')
            .where({ movie_ID: ID })
        return result[0].totalCount;
    });

    this.on('getTopReview', 'Movie', async (req) => {
        const { ID } = req.params[0];
        console.log(ID);
        if(!ID) {
            return req.error(400, "There is no ID defined");
        }
        const result = await SELECT.from(Review)
            .where({ movie_ID: ID })
            .orderBy('rating desc')
        return result[0];
    });

    this.on('addReview',async(req)=>{
        const{movie_ID,rating,comment,SeatNumber}=req.data;

        console.log(movie_ID);  
        console.log(rating);

        if(!movie_ID){
           return req.error(400,"There is no Movie ID to proceed")
        }

        if(rating>5){
           return req.error(400,"Ratings should be less than 5")
        }

    const result= await INSERT.into(Review).entries({
            movie_ID,
            rating,
            comment,
            SeatNumber
       })
       return result;
    }
    )
});