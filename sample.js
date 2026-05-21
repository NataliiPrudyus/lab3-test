export const sliceArray = (arr, start, end) => arr.slice(start, end)

export const splice = (arr, start, deleteCount, ...items) => 
    arr.splice(start, deleteCount, ...items)

export const forEach = (arr, callback) => arr.forEach(callback)