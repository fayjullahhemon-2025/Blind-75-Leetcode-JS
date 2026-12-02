var maxSubArray = function (nums) {
    maxSum = -Infinity;
    currentSum = 0;
    for (i = 0; i < nums.length - 1; i++) {
        currentSum = currentSum + nums[i]
        maxSum = Math.max(currentSum,maxSum)
        if (currentSum<0){
            currentSum = 0;
        }
    }
};