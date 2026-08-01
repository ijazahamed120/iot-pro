/**
 * @typedef {Object} Seller
 * @property {string} id
 * @property {string} name
 * @property {string} owner
 * @property {number} distance      Distance from vendor in km
 * @property {string} travelTime
 * @property {number} price         Current price per kg (INR)
 * @property {'Premium'|'Grade A'|'Grade B'} quality
 * @property {number} qualityScore  0–100
 * @property {number} stock         Available stock in tons
 * @property {string} location
 * @property {number} rating
 * @property {number} reviews
 * @property {boolean} verified
 * @property {number} storageHealth 0–100
 * @property {{x:number,y:number}} mapPos Relative map coordinates (percent)
 */

/**
 * @typedef {Object} Product
 * @property {string} id
 * @property {string} name
 * @property {string} seller
 * @property {'Premium'|'Grade A'|'Grade B'} quality
 * @property {number} price
 * @property {number} distance
 * @property {number} quantity Tons available
 * @property {number} warehouseHealth
 * @property {boolean} verified
 */

/**
 * @typedef {Object} Order
 * @property {string} id
 * @property {string} seller
 * @property {string} product
 * @property {number} quantity Tons
 * @property {number} price    Per kg
 * @property {number} total    INR
 * @property {'Confirmed'|'In Transit'|'Awaiting Pickup'|'Completed'} status
 * @property {string} pickupDate
 * @property {'Paid'|'Advance Paid'|'Pending'} paymentStatus
 */

export {};
