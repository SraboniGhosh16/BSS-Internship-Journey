// Functionality Built into JS
const customers = ['Max', 'Jane', 'Mike', 'Will'];
const activeCustomers = ['Max', 'Will'];

const inactiveCustomersInvalid = customers - activeCustomers;    // does not work
console.log(inactiveCustomersInvalid);    // NaN

// Popular JS Libraries: Lodash, jQuery, Axios

// Using JS Lodash Library
const inactiveCustomers = _.difference(customers, activeCustomers);
console.log(inactiveCustomers);