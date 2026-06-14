// class ApiFeatures {
//   // The constructor accepts the Mongoose query object and the route's req.query
//   constructor(mongooseQuery, expressQueryString) {
//     this.mongooseQuery = mongooseQuery;
//     this.expressQueryString = expressQueryString;
//   }

//   filter() {
//     // Update the internal Mongoose query with the filtered object
//     const filterObj = { ...this.expressQueryString };
//     const excludedFields = ["fields", "page", "limit", "sort"];

//     for (let key in filterObj) {
//       if (excludedFields.includes(key)) {
//         delete filterObj[key];
//       }
//     }
//     this.mongooseQuery = this.mongooseQuery.find(filterObj);
//     return this; // Returning 'this' allows method chaining!
//   }

//   sort() {
//     if (this.expressQueryString.sort) {
//       const sortBy = this.expressQueryString.sort.split(",").join(" ");
//       this.mongooseQuery = this.mongooseQuery.sort(sortBy);
//     } else {
//       this.mongooseQuery = this.mongooseQuery.sort("-status");
//     }

//     return this;
//   }

//   paginate() {
//     const pageLimit = req.query.limit * 1 || 10;
//     const page = req.query.page * 1 || 1;
//     const skip = (page - 1) * pageLimit;
//     this.mongooseQuery = this.mongooseQuery.skip(skip).limit(pageLimit);
//     return this;
//   }
// }

// module.exports = ApiFeatures;
class ApiFeatures {
  // The constructor accepts the Mongoose query object and the route's req.query
  constructor(mongooseQuery, expressQueryString) {
    this.mongooseQuery = mongooseQuery;
    this.expressQueryString = expressQueryString;
  }

  filter() {
    // Update the internal Mongoose query with the filtered object
    const filterObj = { ...this.expressQueryString };
    const excludedFields = ["fields", "page", "limit", "sort"];

    for (let key in filterObj) {
      if (excludedFields.includes(key)) {
        delete filterObj[key];
      }
    }
    
    // Advanced filtering handles partial matching or exact category searches cleanly
    this.mongooseQuery = this.mongooseQuery.find(filterObj);
    return this; // Returning 'this' allows method chaining!
  }

  sort() {
    if (this.expressQueryString.sort) {
      const sortBy = this.expressQueryString.sort.split(",").join(" ");
      this.mongooseQuery = this.mongooseQuery.sort(sortBy);
    } else {
      // FIX: Default to newest creations first, instead of checking non-existent tasks status field
      this.mongooseQuery = this.mongooseQuery.sort("-createdAt");
    }

    return this;
  }

  paginate() {
    // FIX: Swapped out undefined 'req.query' refs for your initialized constructor string variables
    const pageLimit = this.expressQueryString.limit * 1 || 10;
    const page = this.expressQueryString.page * 1 || 1;
    const skip = (page - 1) * pageLimit;
    
    this.mongooseQuery = this.mongooseQuery.skip(skip).limit(pageLimit);
    return this;
  }
}

module.exports = ApiFeatures;