var maxProduct = function(nums) {
    let ans = nums[0];
    let maxProd = nums[0];
    let minProd = nums[0];

    for (let i = 1; i < nums.length; i++) {
        const curr = nums[i];

        if (curr < 0) {
            [maxProd, minProd] = [minProd, maxProd];
        }

        maxProd = Math.max(curr, maxProd * curr);
        minProd = Math.min(curr, minProd * curr);
        ans = Math.max(ans, maxProd);
    }

    return ans;
};