namespace org.qmacro;

aspect cuid{
  key ID:UUID;
}

entity Books :cuid {
  title: String;
  authors : Association to Authors;
  stock:Integer;
  price:Integer
}

entity Authors :cuid{
  name:String;
  books : Association to many Books
          on books.authors = $self;
}

entity Orders: cuid{//1
  comment:String;
  Items:Composition of many {
    key pos:Integer;
    quantity:Integer;
    book:Association to Books;
  }
  }

  entity Movie:cuid{
    title:String;
    duration:Decimal;
    releaseDate : Date;
    review:Association to many Review on review.movie=$self;
  }

  entity Review:cuid{
    movie:Association to Movie;//
    rating:Integer;
    comment:String;
    SeatNumber:Integer;
    createdAt : Timestamp;
  }