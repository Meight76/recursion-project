export default function mergesort(arr) {
    if (arr.length <= 1) return arr;

    const midIndex = Math.floor((arr.length - 1) / 2) || 1;
    let leftHalf = arr.slice(0, midIndex);
    let rightHalf = arr.slice(midIndex);

    leftHalf = mergesort(leftHalf);
    rightHalf = mergesort(rightHalf);

    let leftIndex = 0, rightIndex = 0, arrIndex = 0;

    while (arrIndex !== arr.length) {
        if (rightHalf[rightIndex] === undefined || (leftHalf[leftIndex] !== undefined && leftHalf[leftIndex] < rightHalf[rightIndex])) {
            arr[arrIndex++] = leftHalf[leftIndex++];
        } else {
            arr[arrIndex++] = rightHalf[rightIndex++];
        }
    }
    return arr;
};
