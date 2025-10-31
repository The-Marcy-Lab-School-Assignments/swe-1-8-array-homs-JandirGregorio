const filterVipUsers = (users, vipUserIdsSet) => {

  return users.filter(user => vipUserIdsSet.has(user.id));
};

const multiplicativeAverage = (nums) => {
  const numsProduct = nums.reduce((product, currentNum) => product * currentNum, 1);

  return numsProduct / nums.length;
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
