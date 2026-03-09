using org from '../db/schema';

extend org.qmacro.Books with{
  virtual urgency:String;
}
service CatalogService {

  // entity Books as select from org.qmacro.Books where stock>=5;
  entity Books as projection on org.qmacro.Books actions{
    function stockValue() returns Integer;
  };

  entity Authors as projection on org.qmacro.Authors;
  entity Orders as projection on org.qmacro.Orders;
  function totalStock() returns Integer;

  entity Movie as projection on org.qmacro.Movie actions{
    function getTopReview() returns array of Review;
  };    

  entity Review as projection on org.qmacro.Review ;

  function averageRating(ID: UUID) returns Integer;

  function getCount(ID:UUID) returns Integer;

  action addReview(
  movie_ID:UUID,
  rating:Integer,
  comment:String,
  SeatNumber:Integer
  ) returns array of Review;
}
