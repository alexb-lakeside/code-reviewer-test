/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function(nums: number[]) {
    return nums.map(n => n*n).sort((a, b) => {return a - b});
};

/**
 * @param {number[]} arr
 * @return {void} Do not return anything, modify arr in-place instead.
 */
var duplicateZeros = function(arr: number[]) {
    let i = 0;
    while (i < arr.length) {
        if (arr[i] === 0) {
            arr.splice(++i, 0, 0);
            arr.pop();
            }
        i++;
    }
};

function twoSum(nums: number[], target: number): number[] {
    let pos = [-1, -1];
    const hash: { [key: string]: number[] } = {};
    nums.forEach((num, i) => {
        if (num in hash) {
            hash[(num).toString()].push(i);
        } else {
            hash[(num).toString()] = [i];
        }
    })
    nums.some((num, i) => {
        if ((target-num).toString() in hash) {
            if ((target-num) === num) {
                if (hash[num.toString()].length > 1) {
                    pos = hash[num.toString()];
                    return true;
                }
            } else {
                pos = [i, hash[(target - num).toString()][0]]
                return true;
            }
        }
        return false;
    })
    return pos;
};