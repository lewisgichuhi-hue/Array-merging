require('datejs'); 


function combineUsers(...args) {
    const combinedObject = {
        users: []
    };
    args.forEach(individualArray => {
        combinedObject.users = [...combinedObject.users, ...individualArray];
    });
    combinedObject.merge_date = Date.today().toString("M/d/yyyy");

// Returning the final object.
    return combinedObject;
}
module.exports = combineUsers;