export function arraySorting(data) {
    const arr = data.split(',').map(Number);
    arr.sort((a, b) => a - b);
    return arr.join(',');
}

export function arrayFiltering(data) {
    return data.filter((item) => item <= 100);
}

export function arrayPushing(array1, array2) {
    const result = [];
    for (let i = 0; i < array1.length; i++) {
        result.push(array1[i]);
        result.push(array2[i]);
    }
    return result;
}
